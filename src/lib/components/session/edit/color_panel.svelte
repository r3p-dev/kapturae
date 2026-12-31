<script lang="ts">
  import * as ToggleGroup from '$lib/components/ui/toggle_group'
  import { t } from '$lib/i18n'
  import type { EditState } from '$lib/editor/edit_state.svelte'
  import { FRAME_COLORS } from '$lib/editor/editor.svelte'
  import CustomSwatch from './custom_swatch.svelte'
  import PanelHead from './panel_head.svelte'
  import { swatch } from './styles'

  interface Props {
    editor: EditState
  }

  let { editor }: Props = $props()

  const edit = $derived(editor.edit)

  const colors = $derived([
    { key: 'original', hex: editor.frame.color, label: () => t('session_edit_colors_original') },
    ...(
      [
        ['green', () => t('session_edit_colors_green')],
        ['red', () => t('session_edit_colors_red')],
        ['black', () => t('session_edit_colors_black')],
        ['cream', () => t('session_edit_colors_cream')],
        ['gold', () => t('session_edit_colors_gold')],
        ['navy', () => t('session_edit_colors_navy')],
        ['pink', () => t('session_edit_colors_pink')],
        ['brown', () => t('session_edit_colors_brown')],
        ['purple', () => t('session_edit_colors_purple')],
        ['white', () => t('session_edit_colors_white')],
      ] as const
    ).map(([key, label]) => ({ key, hex: FRAME_COLORS[key], label })),
  ])
</script>

<PanelHead
  title={t('session_edit_frame_title')}
  note={t('session_edit_frame_note_short')}
  onclose={() => editor.pickTool(null)}
/>

<p class="m-0 hidden text-sm leading-normal text-body rail:block">
  {t('session_edit_frame_note', { name: editor.frame.name })}
</p>

<ToggleGroup.Root
  type="single"
  spacing={2}
  aria-label={t('session_edit_frame_title')}
  bind:value={
    () =>
      edit.color ? (colors.find((option) => option.hex === edit.color)?.key ?? '') : 'original',
    (next) => {
      if (!next) {
        return
      }
      if (next === 'original') {
        edit.color = null
      } else {
        edit.color = colors.find((option) => option.key === next)?.hex ?? null
      }
      editor.commit()
    }
  }
  class="grid w-full grid-cols-6 gap-2 rail:gap-2.5"
>
  {#each colors as colorOption (colorOption.key)}
    <ToggleGroup.Item
      value={colorOption.key}
      aria-label={colorOption.label()}
      class={swatch}
      style="background-color: {colorOption.hex}"
    />
  {/each}

  <CustomSwatch
    value={edit.color ?? editor.frame.color}
    isActive={edit.color !== null && !colors.some((option) => option.hex === edit.color)}
    set={(hex) => (edit.color = hex)}
    oncommit={() => editor.commit()}
  />
</ToggleGroup.Root>

<div class="flex justify-between text-[13px] text-body">
  <span>{t('session_edit_ink')}</span>
  <span class="font-mono text-muted-foreground uppercase">{t('session_edit_ink_auto')}</span>
</div>
