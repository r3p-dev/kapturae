<script lang="ts">
  import type { EditState } from '$lib/editor/edit_state.svelte'
  import { t } from '$lib/i18n'
  import ApplyAll from './apply_all.svelte'
  import PanelHead from './panel_head.svelte'
  import RangeField from './range_field.svelte'

  interface Props {
    editor: EditState
  }

  let { editor }: Props = $props()

  const adjustments = [
    { key: 'brightness', label: () => t('session_edit_brightness'), min: -100 },
    { key: 'contrast', label: () => t('session_edit_contrast'), min: -100 },
    { key: 'saturation', label: () => t('session_edit_saturation'), min: -100 },
    { key: 'warmth', label: () => t('session_edit_warmth'), min: -100 },
    { key: 'grain', label: () => t('session_edit_grain'), min: 0 },
  ] as const

  function signed(value: number, min: number) {
    return min < 0 && value > 0 ? `+${value}` : String(value)
  }
</script>

{#if editor.slot === null || !editor.current}
  <PanelHead title={t('session_edit_tools_adjust')} onclose={() => editor.pickTool(null)} />

  <p class="m-0 text-[13px] leading-normal text-muted-foreground">
    {t('session_edit_select_slot')}
  </p>
{:else}
  {@const adjusting = editor.current}

  <PanelHead
    title={t('session_edit_adjust_title', { n: editor.slot + 1 })}
    onclose={() => editor.pickTool(null)}
  />

  {#each adjustments as adjustment (adjustment.key)}
    <RangeField
      label={adjustment.label()}
      display={signed(adjusting[adjustment.key], adjustment.min)}
      value={adjusting[adjustment.key]}
      set={(next) => editor.setAdjustment(adjustment.key, next)}
      oncommit={() => editor.commit()}
      options={{ min: adjustment.min, max: 100, disabled: !editor.hasPhoto }}
    />
  {/each}
{/if}

<ApplyAll {editor} />
