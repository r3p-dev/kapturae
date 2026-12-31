import { browser } from '$app/environment'
import { localizePath, t } from '$lib/i18n'
import { UploadRejected, importPhoto, type UploadProblem } from '$lib/capture/upload'
import type StickerPrepComponent from '$lib/components/organisms/sticker_prep.svelte'
import {
  ADJUSTMENTS,
  FILTER_KEYS,
  History,
  ITEM_SIZE,
  SWATCHES,
  ZOOM,
  blankEdit,
  clamp,
  type Adjustment,
  type Edit,
  type Font,
  type Item,
  type SlotEdit,
  type Tool,
} from '$lib/editor/editor.svelte'
import { recolor } from '$lib/frames/recolor'
import { frameQuery } from '$lib/frames/requested'
import type { Frame } from '$lib/session/session'
import { addPhoto, photoFor, shots, useShots } from '$lib/session/shots.svelte'

type Draft<T> = T extends unknown ? Omit<T, 'id'> : never

export interface Brush {
  color: string
  size: number
  isEraser: boolean
}
export interface Move {
  from: number
  target: number
}
export interface TextDraft {
  text: string
  font: Font
  color: string
}

export const REPLACE_MODES = ['camera', 'upload'] as const

export type ReplaceMode = (typeof REPLACE_MODES)[number]

export const ZOOM_BUTTON_STEP = 10

const RECOLOR_DELAY = 60

export class EditState {
  frame: Frame
  total: number
  query: string
  done: string
  history: History<Edit>

  tool = $state<Tool | null>('color')
  slot = $state<number | null>(null)
  item = $state<number | null>(null)
  move = $state<Move | null>(null)
  shouldApplyAll = $state<boolean>(false)
  brush = $state<Brush>({ color: SWATCHES.white, size: 8, isEraser: false })
  draft = $state<TextDraft>({ text: '', font: 'bold', color: SWATCHES.white })
  src = $state<string>('')
  replace = $state<ReplaceMode | null>(null)
  isSheetOpen = $state<boolean>(false)
  isReplacing = $state<boolean>(false)
  replaceProblem = $state<UploadProblem | null>(null)
  hasUploadFailed = $state<boolean>(false)
  stickerFiles = $state<File[]>([])
  StickerPrep = $state<typeof StickerPrepComponent | null>(null)

  edit = $derived.by(() => this.history.value)
  shown = $derived.by(() => ({ ...this.frame, src: this.src }))
  photos = $derived(this.edit.order.map((shot) => shots.photos[shot]))
  current = $derived.by(() => {
    if (this.slot === null) {
      return undefined
    }
    return this.edit.slots[this.slot]
  })
  look = $derived.by(() => {
    if (this.current) {
      return this.current
    }
    const first = this.edit.slots[0]
    const allMatch = this.edit.slots.every(
      (slotEdit) => slotEdit.filter === first.filter && slotEdit.intensity === first.intensity,
    )
    if (allMatch) {
      return first
    }
    return undefined
  })
  hasPhoto = $derived(this.slot !== null && Boolean(this.photos[this.slot]))
  preview = $derived((this.slot !== null && this.photos[this.slot]) || this.photos.find(Boolean))
  isMissingPhotos = $derived(this.photos.some((photo) => !photo))
  slotPhoto = $derived.by(() => {
    if (this.slot === null) {
      return undefined
    }
    return photoFor(this.photos[this.slot])
  })
  isReplacingSlot = $derived(this.slot !== null && this.replace !== null && !this.tool)
  selected = $derived(this.edit.items.find((entry) => entry.id === this.item))
  text = $derived.by(() => {
    if (this.selected?.kind === 'text') {
      return this.selected
    }
    return undefined
  })
  sticker = $derived.by(() => {
    if (this.selected?.kind === 'sticker') {
      return this.selected
    }
    return undefined
  })

  hint = $derived.by(() => {
    if (this.move) {
      return t('session_edit_hint_move')
    }

    if (this.isMissingPhotos) {
      return t('session_edit_hint_missing')
    }

    if (this.tool === 'brush') {
      return this.brush.isEraser ? t('session_edit_hint_eraser') : t('session_edit_hint_brush')
    }

    if (this.selected) {
      return t('session_edit_hint_item')
    }

    return null
  })

  constructor(frame: Frame) {
    this.frame = frame
    this.total = frame.slots.length
    this.query = frameQuery(frame)
    this.done = localizePath(`/session/done?${this.query}`)
    this.src = frame.src

    if (browser) {
      useShots(frame.size, frame.id)
    }

    this.history = new History<Edit>(shots.edit ?? blankEdit(this.total))

    $effect(() => {
      shots.edit = $state.snapshot(this.history.value)
    })

    const empty = this.history.value.order.findIndex((shot) => !shots.photos[shot])
    if (empty === -1) {
      this.slot = null
    } else {
      this.slot = empty
    }

    $effect(() => {
      const color = this.edit.color
      if (!color) {
        this.src = frame.src
        return
      }

      let isLive = true
      const timer = setTimeout(() => {
        recolor(frame, color)
          .then((url) => isLive && (this.src = url))
          .catch(() => {})
      }, RECOLOR_DELAY)

      return () => {
        isLive = false
        clearTimeout(timer)
      }
    })
  }

  commit() {
    this.history.commit()
  }

  shootHref(index: number) {
    return localizePath(`/session/shoot?${this.query}&retake=${this.edit.order[index]}`)
  }

  place(target: number, url: string) {
    const from = this.edit.order.findIndex((shot) => shots.photos[shot] === url)
    if (from === target) {
      return
    }

    if (from === -1) {
      shots.photos[this.edit.order[target]] = url
      Object.assign(this.edit.slots[target], { zoom: ZOOM.min, x: 0, y: 0 })
    } else {
      const { order, slots } = this.edit
      ;[order[from], order[target]] = [order[target], order[from]]
      ;[slots[from], slots[target]] = [slots[target], slots[from]]
    }

    this.commit()
  }

  async replaceWith(files: File[]) {
    const target = this.slot
    const [file] = files
    if (target === null || !file || this.isReplacing) {
      return
    }

    this.isReplacing = true
    this.replaceProblem = null
    try {
      const url = await importPhoto(file)
      this.place(target, addPhoto({ url, source: 'upload', name: file.name, burst: [] }))
      this.isSheetOpen = false
    } catch (error) {
      if (error instanceof UploadRejected) {
        this.replaceProblem = error.problem
      } else {
        this.replaceProblem = 'unreadable'
      }
    } finally {
      this.isReplacing = false
    }
  }

  openReplace(mode: ReplaceMode) {
    this.replace = mode
    this.replaceProblem = null
    this.tool = null
  }

  openSheet() {
    this.replaceProblem = null
    this.isSheetOpen = true
  }

  pickTool(next: Tool | null) {
    this.replace = null
    if (next === this.tool) {
      this.tool = null
    } else {
      this.tool = next
    }
    if (this.selected && this.selected.kind !== this.tool) {
      this.item = null
    }
  }

  setAdjustment(key: Adjustment, value: number) {
    if (!this.current) {
      return
    }

    for (const target of this.shouldApplyAll ? this.edit.slots : [this.current]) {
      target[key] = value
    }
  }

  setLook<K extends (typeof FILTER_KEYS)[number]>(key: K, value: SlotEdit[K]) {
    for (const target of this.shouldApplyAll || !this.current ? this.edit.slots : [this.current]) {
      target[key] = value
    }
  }

  setApplyAll(isOn: boolean) {
    this.shouldApplyAll = isOn
    const { current } = this
    if (!isOn || !current) {
      return
    }

    let keys: readonly (keyof SlotEdit)[] = ADJUSTMENTS
    if (this.tool === 'filter') {
      keys = FILTER_KEYS
    }
    for (const target of this.edit.slots) {
      for (const key of keys) {
        Object.assign(target, { [key]: current[key] })
      }
    }
    this.commit()
  }

  zoomBy(step: number) {
    if (!this.current) {
      return
    }

    this.current.zoom = clamp(this.current.zoom + step, ZOOM.min, ZOOM.max)
    this.commit()
  }

  addItem(next: Draft<Item>) {
    const id = Math.max(0, ...this.edit.items.map((entry) => entry.id)) + 1
    /** Preserves the discriminated union variant of `next` when attaching the new `id`. */
    this.edit.items.push({ ...next, id } as Item)
    this.item = id
    this.commit()
  }

  removeItem() {
    this.edit.items = this.edit.items.filter((entry) => entry.id !== this.item)
    this.item = null
    this.commit()
  }

  addText() {
    const value = this.draft.text.trim() || t('session_edit_text_placeholder')
    this.addItem({
      kind: 'text',
      text: value,
      font: this.draft.font,
      color: this.draft.color,
      x: 50,
      y: 50,
      size: ITEM_SIZE.text.initial,
    })
    this.draft.text = ''
  }

  addSticker(stickerSource: string) {
    this.addItem({
      kind: 'sticker',
      sticker: stickerSource,
      x: 50,
      y: 50,
      size: ITEM_SIZE.sticker.initial,
    })
  }

  async importStickers(files: File[]) {
    this.hasUploadFailed = false
    if (!files.length) {
      return
    }

    try {
      const module = await import('$lib/components/organisms/sticker_prep.svelte')
      this.StickerPrep = module.default
      this.stickerFiles = files
    } catch {
      this.hasUploadFailed = true
    }
  }

  keepSticker(url: string) {
    shots.uploads.push(url)
    this.addSticker(url)
  }

  setTextStyle(style: Partial<Pick<EditState['draft'], 'font' | 'color'>>) {
    Object.assign(this.draft, style)
    if (this.text) {
      Object.assign(this.text, style)
    }
  }

  keydown(event: KeyboardEvent) {
    const isInput =
      event.target instanceof Element && Boolean(event.target.closest('input, textarea'))
    if (event.key === 'Escape' && !isInput) {
      if (this.move) {
        this.move = null
      } else if (this.item !== null || this.slot !== null) {
        this.item = null
        this.slot = null
      } else {
        return
      }

      event.preventDefault()
      return
    }

    if (!(event.ctrlKey || event.metaKey)) {
      return
    }

    const key = event.key.toLowerCase()
    if (key !== 'z' && key !== 'y') {
      return
    }

    if (isInput) {
      return
    }

    event.preventDefault()
    if (key === 'y' || event.shiftKey) {
      this.history.redo()
    } else {
      this.history.undo()
    }
  }
}
