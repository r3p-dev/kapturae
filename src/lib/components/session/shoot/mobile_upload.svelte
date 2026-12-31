<script lang="ts">
  import RiImageLine from 'remixicon-svelte/icons/image-line'
  import { t } from '$lib/i18n'
  import Dropzone from '$lib/components/molecules/dropzone.svelte'
  import type { ShootState } from '$lib/capture/shoot_state.svelte'
  import { UPLOAD_MAX_MB } from '$lib/capture/upload'
  import { mono } from './styles'
  import UploadItem from './upload_item.svelte'

  interface Props {
    shooter: ShootState
  }

  let { shooter }: Props = $props()
</script>

<Dropzone
  onfiles={(files) => shooter.upload(files)}
  disabled={shooter.isImporting || shooter.isComplete}
  class="absolute inset-4 flex flex-col items-center justify-center gap-3.5 overflow-y-auto border-2 border-dashed border-[#5a5853] p-5 text-center"
>
  <RiImageLine aria-hidden="true" class="size-11 shrink-0 text-primary" />

  <h2 class="m-0 font-display text-[26px] leading-[0.95] font-black uppercase font-stretch-112%">
    {shooter.isComplete
      ? t('session_shoot_hint_done')
      : t('session_upload_pick_for_slot', { n: shooter.current })}
  </h2>

  {#if !shooter.isComplete}
    <p class="m-0 text-sm leading-normal text-body">
      {shooter.remaining > 1
        ? t('session_upload_pick_many', { n: shooter.remaining })
        : t('session_upload_pick_one')}
    </p>
  {/if}

  <div
    class="{mono} flex flex-col items-center gap-1.5 text-[10px] tracking-widest text-muted-foreground"
  >
    <span>{t('session_upload_formats')} · {t('session_upload_max_size', { n: UPLOAD_MAX_MB })}</span
    >
    <span>{t('session_upload_auto_crop')}</span>
  </div>

  {#if shooter.uploads.length}
    <ul class="m-0 flex w-full list-none flex-col gap-1.5 p-0 text-left" aria-live="polite">
      {#each shooter.uploads.slice(-3) as item (item.id)}
        <UploadItem {shooter} {item} isCompact />
      {/each}
    </ul>
  {/if}
</Dropzone>
