<script lang="ts">
  import RiDeleteBinLine from 'remixicon-svelte/icons/delete-bin-line'
  import { t } from '$lib/i18n'
  import { Button } from '$lib/components/ui/button'
  import type { EditState } from '$lib/editor/edit_state.svelte'
  import { outline } from './styles'

  interface Props {
    editor: EditState
  }

  let { editor }: Props = $props()
</script>

<Button variant="outline" onclick={() => editor.removeItem()} class={outline}>
  <RiDeleteBinLine aria-hidden="true" class="size-4" />
  {t('session_edit_remove')}
</Button>
