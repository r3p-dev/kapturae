<script lang="ts">
  import RiCameraLine from 'remixicon-svelte/icons/camera-line'
  import { t } from '$lib/i18n'
  import RiUploadLine from 'remixicon-svelte/icons/upload-2-line'
  import type { Photo } from '$lib/session/shots.svelte'
  import { mono } from './styles'

  interface Props {
    photo: Photo
  }

  let { photo }: Props = $props()
</script>

<span class="{mono} flex min-w-0 items-center gap-1.5 text-[11px] tracking-[0.08em] text-body">
  {#if photo.source === 'upload'}
    <RiUploadLine aria-hidden="true" class="size-3.25 shrink-0" />
    <span class="truncate"
      >{t('session_source_from_upload')}{photo.name ? ` · ${photo.name}` : ''}</span
    >
  {:else}
    <RiCameraLine aria-hidden="true" class="size-3.25 shrink-0" />
    <span class="truncate">{t('session_source_camera')}</span>
  {/if}
</span>
