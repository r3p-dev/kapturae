<script lang="ts">
  import * as ToggleGroup from '$lib/components/ui/toggle_group'
  import { t } from '$lib/i18n'
  import type { EditState } from '$lib/editor/edit_state.svelte'
  import { FILTER_IDS, filterCss, filterTint } from '$lib/editor/editor.svelte'
  import { isOneOf } from '$lib/utils'
  import ApplyAll from './apply_all.svelte'
  import PanelHead from './panel_head.svelte'
  import RangeField from './range_field.svelte'

  interface Props {
    editor: EditState
  }

  let { editor }: Props = $props()

  const filterLabels = {
    original: () => t('session_edit_filters_original'),
    mono: () => t('session_edit_filters_mono'),
    warm: () => t('session_edit_filters_warm'),
    film: () => t('session_edit_filters_film'),
    faded: () => t('session_edit_filters_faded'),
    punchy: () => t('session_edit_filters_punchy'),
    noir: () => t('session_edit_filters_noir'),
    golden: () => t('session_edit_filters_golden'),
    vintage: () => t('session_edit_filters_vintage'),
    dreamy: () => t('session_edit_filters_dreamy'),
    cool: () => t('session_edit_filters_cool'),
    vivid: () => t('session_edit_filters_vivid'),
  }

  const look = $derived(editor.look)
  const filterTitle = $derived.by(() => {
    if (editor.slot === null) {
      return t('session_edit_filter_title')
    }
    return t('session_edit_filter_title_slot', { n: editor.slot + 1 })
  })
  const intensity = $derived(look?.intensity ?? 100)
</script>

<PanelHead title={filterTitle} onclose={() => editor.pickTool(null)} />

{#if editor.slot === null}
  <p class="m-0 text-[13px] leading-normal text-muted-foreground">
    {t('session_edit_filter_pick_slot')}
  </p>
{/if}

<ToggleGroup.Root
  type="single"
  spacing={2}
  aria-label={filterTitle}
  bind:value={
    () => look?.filter ?? '',
    (next) => {
      if (!next || !isOneOf(FILTER_IDS, next)) {
        return
      }
      editor.setLook('filter', next)
      editor.commit()
    }
  }
  class="grid w-full grid-cols-4 gap-2 rail:grid-cols-3 rail:gap-2.5"
>
  {#each FILTER_IDS as id (id)}
    {@const tint = filterTint(id, intensity)}

    <ToggleGroup.Item
      value={id}
      class="h-auto min-w-0 flex-col items-stretch gap-1.5 px-0 font-mono text-[10px] font-normal tracking-[0.08em] text-body hover:bg-transparent data-[state=on]:bg-transparent data-[state=on]:text-primary-text"
    >
      <span
        class="relative block h-14 overflow-hidden bg-[#8a7560] outline-offset-2 outline-primary group-data-[state=on]/toggle:outline-2 rail:h-18"
        style:filter={editor.preview ? undefined : filterCss(id, intensity)}
      >
        {#if editor.preview}
          <img
            src={editor.preview}
            alt=""
            class="size-full object-cover"
            style:filter={filterCss(id, intensity)}
          />
        {/if}

        {#if tint}
          <span
            class="absolute inset-0 mix-blend-soft-light"
            style:background-color={tint.color}
            style:opacity={tint.opacity}
          ></span>
        {/if}
      </span>
      {filterLabels[id]()}
    </ToggleGroup.Item>
  {/each}
</ToggleGroup.Root>

<RangeField
  label={t('session_edit_intensity')}
  display={String(intensity)}
  value={intensity}
  set={(next) => editor.setLook('intensity', next)}
  oncommit={() => editor.commit()}
  options={{ min: 0, max: 100, disabled: !look || look.filter === 'original' }}
/>

{#if editor.slot !== null}
  <ApplyAll {editor} />
{/if}

<p class="m-0 text-xs leading-normal text-muted-foreground">{t('session_edit_filter_note')}</p>
