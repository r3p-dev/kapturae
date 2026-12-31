<script lang="ts">
  import PhotoLibrary from '$lib/components/molecules/photo_library.svelte'
  import { t } from '$lib/i18n'
  import type { EditState } from '$lib/editor/edit_state.svelte'
  import { shots } from '$lib/session/shots.svelte'
  import { eyebrow } from './styles'

  interface Props {
    editor: EditState
    class: string
  }

  let { editor, class: className }: Props = $props()
</script>

{#if editor.slot !== null && shots.library.length}
  <div class="h-px shrink-0 bg-[#2a2a28]"></div>
  <span class={eyebrow}>{t('session_library_title')}</span>
  <PhotoLibrary
    order={editor.edit.order}
    current={editor.photos[editor.slot]}
    onpick={(url) => {
      if (editor.slot !== null) {
        editor.place(editor.slot, url)
      }
      editor.isSheetOpen = false
    }}
    class={className}
  />
  <p class="m-0 text-xs leading-normal text-muted-foreground">{t('session_library_note')}</p>
{/if}
