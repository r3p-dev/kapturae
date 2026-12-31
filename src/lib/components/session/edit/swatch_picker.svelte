<script lang="ts">
  import * as ToggleGroup from '$lib/components/ui/toggle_group'
  import { t } from '$lib/i18n'
  import { SWATCHES } from '$lib/editor/editor.svelte'
  import CustomSwatch from './custom_swatch.svelte'
  import { swatch } from './styles'

  interface Props {
    label: string
    value: string
    set: (hex: string) => void
    oncommit: () => void
  }

  let { label, value, set, oncommit }: Props = $props()

  const swatches = (
    [
      ['white', () => t('session_edit_swatches_white')],
      ['black', () => t('session_edit_swatches_black')],
      ['red', () => t('session_edit_swatches_red')],
      ['yellow', () => t('session_edit_swatches_yellow')],
      ['blue', () => t('session_edit_swatches_blue')],
    ] as const
  ).map(([key, swatchLabel]) => ({ hex: SWATCHES[key], label: swatchLabel }))
</script>

<ToggleGroup.Root
  type="single"
  spacing={2}
  aria-label={label}
  bind:value={
    () => value,
    (next) => {
      if (!next) {
        return
      }
      set(next)
      oncommit()
    }
  }
  class="grid w-full grid-cols-6 gap-2.5"
>
  {#each swatches as swatchOption (swatchOption.hex)}
    <ToggleGroup.Item
      value={swatchOption.hex}
      aria-label={swatchOption.label()}
      class={swatch}
      style="background-color: {swatchOption.hex}"
    />
  {/each}

  <CustomSwatch
    {value}
    isActive={!swatches.some((option) => option.hex === value)}
    {set}
    {oncommit}
  />
</ToggleGroup.Root>
