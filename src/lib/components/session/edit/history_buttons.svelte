<script lang="ts">
  import RiArrowGoBackLine from 'remixicon-svelte/icons/arrow-go-back-line'
  import { t } from '$lib/i18n'
  import RiArrowGoForwardLine from 'remixicon-svelte/icons/arrow-go-forward-line'
  import type { Edit, History } from '$lib/editor/editor.svelte'
  import { square } from './styles'

  interface Props {
    history: History<Edit>
  }

  let { history }: Props = $props()
</script>

<button
  type="button"
  onclick={() => history.undo()}
  disabled={!history.canUndo()}
  aria-label={t('session_edit_undo')}
  class={square}
>
  <RiArrowGoBackLine aria-hidden="true" class="size-4.5" />
</button>

<button
  type="button"
  onclick={() => history.redo()}
  disabled={!history.canRedo()}
  aria-label={t('session_edit_redo')}
  class={square}
>
  <RiArrowGoForwardLine aria-hidden="true" class="size-4.5" />
</button>
