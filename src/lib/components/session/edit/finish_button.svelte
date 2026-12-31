<script lang="ts">
  import RiArrowRightLine from 'remixicon-svelte/icons/arrow-right-line'
  import { t } from '$lib/i18n'
  import { Button } from '$lib/components/ui/button'
  import type { EditState } from '$lib/editor/edit_state.svelte'
  import { cn } from '$lib/utils'

  interface Props {
    editor: EditState
    hasArrow?: boolean
    class?: string
  }

  let { editor, hasArrow = true, class: className }: Props = $props()
</script>

<Button
  href={editor.done}
  disabled={editor.isMissingPhotos}
  class={cn(
    'h-11 gap-2.5 font-mono font-medium aria-disabled:pointer-events-none aria-disabled:opacity-40',
    className,
  )}
>
  {t('session_edit_done')}
  {#if hasArrow}<RiArrowRightLine aria-hidden="true" class="size-4" />{/if}
</Button>
