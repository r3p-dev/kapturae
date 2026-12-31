import { untrack } from 'svelte'
import { localizePath, t } from '$lib/i18n'
import { browser } from '$app/environment'
import { goto } from '$app/navigation'
import { asset } from '$app/paths'
import { BurstRecorder } from '$lib/capture/burst'
import { Camera, TIMERS, type CapturePhase, type Timer } from '$lib/capture/camera.svelte'
import { UploadRejected, importPhoto, type UploadProblem } from '$lib/capture/upload'
import { frameQuery } from '$lib/frames/requested'
import { SIZES, type Frame, type SizeSpec } from '$lib/session/session'
import {
  addPhoto,
  firstEmptyShot,
  shots,
  slotOfShot,
  useShots,
  type PhotoSource,
} from '$lib/session/shots.svelte'
import { revoke } from '$lib/storage/blobs'

export interface Upload {
  id: number
  name: string
  status: 'loading' | 'placed' | 'kept' | 'error'
  url?: string
  slot?: number
  problem?: UploadProblem
}

const TICK_MS = 1000
const FLASH_MS = 700
const FLASH_LEAD_MS = 300

export class ShootState {
  frame: Frame
  spec: SizeSpec
  total: number
  next: string
  back: string
  retake: number | null
  camera = new Camera()
  burst = new BurstRecorder()

  video = $state<HTMLVideoElement | null>(null)
  timer = $state<Timer>(TIMERS[0])
  phase = $state<CapturePhase>(null)
  isMuted = $state<boolean>(false)
  isFlashOn = $state<boolean>(false)
  isLit = $state<boolean>(false)
  source = $state<PhotoSource>('camera')
  uploads = $state<Upload[]>([])
  isImporting = $state<boolean>(false)
  hasRetaken = $state<boolean>(false)

  #sound: HTMLAudioElement | undefined
  #isAlive = true
  #uploadSequence = 0

  taken = $derived(shots.photos.filter(Boolean).length)
  target = $derived.by(() => this.retake ?? firstEmptyShot(this.total) ?? this.total)
  targetSlot = $derived.by(() => {
    if (this.target < this.total) {
      return slotOfShot(this.target)
    }
    return this.total
  })
  isComplete = $derived.by(() => {
    if (this.retake === null) {
      return this.taken >= this.total
    }
    return this.hasRetaken
  })
  remaining = $derived.by(() => {
    if (this.isComplete) {
      return 0
    }
    if (this.retake === null) {
      return this.total - this.taken
    }
    return 1
  })
  current = $derived.by(() => Math.min(this.targetSlot + 1, this.total))
  isBusy = $derived(this.phase !== null)
  isReady = $derived(
    this.source === 'camera' &&
      this.camera.status === 'live' &&
      !this.isBusy &&
      !this.isComplete &&
      !this.isImporting,
  )
  lastShot = $derived.by(() =>
    Array.from({ length: this.total }, (_, index) => this.shotAt(index))
      .filter((shot) => shots.photos[shot])
      .at(-1),
  )
  hint = $derived.by(() => {
    if (this.isComplete) {
      return t('session_shoot_hint_done')
    }
    if (this.isBusy) {
      return t('session_shoot_hint_busy')
    }
    return t('session_shoot_hint_idle')
  })
  hud = $derived.by(() =>
    [
      t('session_shoot_shot_hud', { n: this.current, total: this.total }),
      this.camera.isMirrored && t('session_shoot_mirror'),
    ]
      .filter(Boolean)
      .join(' · '),
  )

  constructor(frame: Frame, search: URLSearchParams) {
    this.frame = frame
    this.spec = SIZES[frame.size]
    this.total = frame.slots.length

    const query = frameQuery(frame)
    const redo = Number(search.get('retake') ?? NaN)
    if (Number.isInteger(redo) && redo >= 0 && redo < this.total) {
      this.retake = redo
    } else {
      this.retake = null
    }
    this.next = localizePath(`/session/edit?${query}`)
    if (this.retake === null) {
      this.back = localizePath(`/session/frame?${query}`)
    } else {
      this.back = this.next
    }

    if (browser) {
      useShots(frame.size, frame.id)
    }

    $effect(() => {
      const mode = this.source
      untrack(() => (mode === 'camera' ? this.camera.start() : this.camera.stop()))
    })
  }

  mount() {
    this.#sound = new Audio(asset('/audio/shutter.mp3'))

    return () => {
      this.#isAlive = false
      this.burst.cancel()
      this.camera.stop()
    }
  }

  shotAt(index: number) {
    return shots.edit?.order[index] ?? index
  }

  cycleTimer() {
    this.timer = TIMERS[(TIMERS.indexOf(this.timer) + 1) % TIMERS.length]
  }

  async shoot() {
    if (!this.isReady) {
      return
    }

    const didSnap = await this.#snap()
    if (!didSnap || !this.isComplete) {
      this.phase = null
      return
    }

    goto(this.next, { replaceState: true })
  }

  async upload(files: File[]) {
    if (!files.length || this.isImporting || this.isBusy) {
      return
    }
    this.isImporting = true

    for (const file of files) {
      this.uploads.push({ id: ++this.#uploadSequence, name: file.name, status: 'loading' })
      const entry = this.uploads[this.uploads.length - 1]

      try {
        const url = await importPhoto(file)
        if (!this.#isAlive) {
          return revoke(url)
        }

        addPhoto({ url, source: 'upload', name: file.name, burst: [] })
        entry.url = url

        if (this.isComplete) {
          entry.status = 'kept'
        } else {
          entry.slot = slotOfShot(this.target) + 1
          this.#place(this.target, url)
          entry.status = 'placed'
        }
      } catch (error) {
        entry.status = 'error'
        if (error instanceof UploadRejected) {
          entry.problem = error.problem
        } else {
          entry.problem = 'unreadable'
        }
      }
    }

    this.isImporting = false
    if (this.isComplete && this.#isAlive) {
      goto(this.next, { replaceState: true })
    }
  }

  dismiss(id: number) {
    this.uploads = this.uploads.filter((item) => item.id !== id)
  }

  #wait(milliseconds: number) {
    return new Promise<boolean>((resolve) => setTimeout(() => resolve(this.#isAlive), milliseconds))
  }

  /** Counts down from the configured timer, returning false if the page unmounts early. */
  async #countdown() {
    for (const remainingSeconds of Array.from(
      { length: this.timer },
      (_, index) => this.timer - index,
    )) {
      this.phase = remainingSeconds
      const isStillAlive = await this.#wait(TICK_MS)
      if (!isStillAlive) {
        return false
      }
    }
    return true
  }

  /** Turns on flash/torch if enabled and plays the shutter sound. */
  async #triggerFeedback() {
    if (this.isFlashOn) {
      if (this.camera.canTorch) {
        await this.camera.torch({ isOn: true })
      } else {
        this.isLit = true
      }
      await this.#wait(FLASH_LEAD_MS)
    }

    this.phase = 'flash'
    if (this.#sound && !this.isMuted) {
      this.#sound.currentTime = 0
      this.#sound.play().catch(() => {})
    }
  }

  /** Captures the burst frames and still photo, storing them if still mounted. */
  async #captureShot(shot: number, video: HTMLVideoElement) {
    try {
      this.burst.grab()
      const frames = this.burst.stop()
      const url = await this.camera.capture(video)
      if (!this.#isAlive) {
        revoke(url)
      } else {
        this.#place(shot, addPhoto({ url, source: 'camera', burst: frames }))
      }
    } catch {
      this.burst.cancel()
    }
  }

  async #snap() {
    const shot = this.target
    if (this.video) {
      this.burst.start(this.video, this.camera.isMirrored)
    }

    const didCountdown = await this.#countdown()
    if (!didCountdown) {
      this.burst.cancel()
      return false
    }

    if (this.camera.status !== 'live' || !this.video) {
      this.burst.cancel()
      return false
    }

    await this.#triggerFeedback()
    await this.#captureShot(shot, this.video)

    if (this.isFlashOn) {
      this.isLit = false
      this.camera.torch({ isOn: false })
    }

    return this.#wait(FLASH_MS)
  }

  #place(shot: number, url: string) {
    shots.photos[shot] = url
    if (this.retake !== null) {
      this.hasRetaken = true
    }
  }
}
