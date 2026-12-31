<script lang="ts">
  import RiEraserLine from 'remixicon-svelte/icons/eraser-line'
  import { t } from '$lib/i18n'
  import { Button } from '$lib/components/ui/button'
  import type { EditState } from '$lib/editor/edit_state.svelte'
  import PanelHead from './panel_head.svelte'
  import RangeField from './range_field.svelte'
  import { outline } from './styles'
  import SwatchPicker from './swatch_picker.svelte'

  interface Props {
    editor: EditState
  }

  let { editor }: Props = $props()

  const brush = $derived(editor.brush)
</script>

<PanelHead title={t('session_edit_brush_title')} onclose={() => editor.pickTool(null)} />

<RangeField
  label={t('session_edit_size')}
  display="{brush.size} px"
  value={brush.size}
  set={(next) => (brush.size = next)}
  oncommit={() => editor.commit()}
  options={{ min: 1, max: 40 }}
/>

<SwatchPicker
  label={t('session_edit_color_label')}
  value={brush.color}
  set={(hex) => {
    brush.color = hex
    brush.isEraser = false
  }}
  oncommit={() => editor.commit()}
/>

<Button
  variant="outline"
  aria-pressed={brush.isEraser}
  onclick={() => (brush.isEraser = !brush.isEraser)}
  class="{outline} aria-pressed:border-paper aria-pressed:bg-paper aria-pressed:text-ink"
>
  <RiEraserLine aria-hidden="true" class="size-4" />
  {t('session_edit_eraser')}
</Button>
