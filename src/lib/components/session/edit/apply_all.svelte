<script lang="ts">
  import type { EditState } from '$lib/editor/edit_state.svelte'
  import { t } from '$lib/i18n'

  interface Props {
    editor: EditState
  }

  let { editor }: Props = $props()
</script>

<label class="flex min-h-11 items-center gap-2.5 text-[13px] text-body">
  <input
    type="checkbox"
    checked={editor.shouldApplyAll}
    onchange={(event) => editor.setApplyAll(event.currentTarget.checked)}
    class="size-4.5 accent-primary"
  />
  {t('session_edit_apply_all')}
</label>
