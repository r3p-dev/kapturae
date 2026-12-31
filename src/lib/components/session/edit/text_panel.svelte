<script lang="ts">
  import RiAddLine from 'remixicon-svelte/icons/add-line'
  import { t } from '$lib/i18n'
  import { Button } from '$lib/components/ui/button'
  import * as ToggleGroup from '$lib/components/ui/toggle_group'
  import type { EditState } from '$lib/editor/edit_state.svelte'
  import { FONTS, ITEM_SIZE } from '$lib/editor/editor.svelte'
  import { isOneOf } from '$lib/utils'
  import PanelHead from './panel_head.svelte'
  import RangeField from './range_field.svelte'
  import RemoveItem from './remove_item.svelte'
  import SwatchPicker from './swatch_picker.svelte'

  interface Props {
    editor: EditState
  }

  let { editor }: Props = $props()

  const text = $derived(editor.text)
  const draft = $derived(editor.draft)

  const fontLabels = {
    bold: () => t('session_edit_fonts_bold'),
    mono: () => t('session_edit_fonts_mono'),
    serif: () => t('session_edit_fonts_serif'),
  }
  const fontClass = {
    bold: 'font-display font-extrabold text-sm',
    mono: 'font-mono',
    serif: 'font-serif italic text-[15px]',
  }
</script>

<PanelHead title={t('session_edit_text_title')} onclose={() => editor.pickTool(null)} />

<div class="flex flex-col gap-2">
  <label for="edit-text" class="text-[13px] text-body">{t('session_edit_text_label')}</label>
  <input
    id="edit-text"
    type="text"
    maxlength="40"
    placeholder={t('session_edit_text_placeholder')}
    value={text ? text.text : draft.text}
    oninput={(event) => {
      if (text) {
        text.text = event.currentTarget.value
      } else {
        draft.text = event.currentTarget.value
      }
    }}
    onchange={() => editor.commit()}
    onkeydown={(event) => event.key === 'Enter' && !text && editor.addText()}
    class="h-11 border border-[#3a3936] bg-card px-3 text-[15px] text-foreground placeholder:text-muted-foreground focus-visible:border-foreground focus-visible:outline-none"
  />
</div>

<ToggleGroup.Root
  type="single"
  spacing={2}
  aria-label={t('session_edit_fonts_label')}
  bind:value={
    () => text?.font ?? draft.font,
    (next) => {
      if (!next || !isOneOf(FONTS, next)) {
        return
      }
      editor.setTextStyle({ font: next })
      editor.commit()
    }
  }
  class="grid w-full grid-cols-3 gap-2"
>
  {#each FONTS as font (font)}
    <ToggleGroup.Item
      value={font}
      class="h-11 border border-[#3a3936] px-0 font-normal tracking-normal normal-case data-[state=on]:border-paper data-[state=on]:bg-paper data-[state=on]:text-ink {fontClass[
        font
      ]}"
    >
      {fontLabels[font]()}
    </ToggleGroup.Item>
  {/each}
</ToggleGroup.Root>

<SwatchPicker
  label={t('session_edit_color_label')}
  value={text?.color ?? draft.color}
  set={(hex) => editor.setTextStyle({ color: hex })}
  oncommit={() => editor.commit()}
/>

{#if text}
  <RangeField
    label={t('session_edit_size')}
    display="{text.size}%"
    value={text.size}
    set={(next) => (text.size = next)}
    oncommit={() => editor.commit()}
    options={ITEM_SIZE.text}
  />
  <RemoveItem {editor} />
{:else}
  <Button onclick={() => editor.addText()} class="h-11 gap-2 font-mono font-medium">
    <RiAddLine aria-hidden="true" class="size-4" />
    {t('session_edit_text_add')}
  </Button>
{/if}
