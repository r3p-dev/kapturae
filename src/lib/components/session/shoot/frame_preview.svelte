<script lang="ts">
  import RiCameraLine from 'remixicon-svelte/icons/camera-line'
  import { t } from '$lib/i18n'
  import RiUploadLine from 'remixicon-svelte/icons/upload-2-line'
  import CameraFeed from '$lib/components/atoms/camera_feed.svelte'
  import FrameImage from '$lib/components/atoms/frame_image.svelte'
  import type { ShootState } from '$lib/capture/shoot_state.svelte'
  import { photoFor, shots } from '$lib/session/shots.svelte'
  import { cn } from '$lib/utils'

  interface Props {
    shooter: ShootState
    class?: string
  }

  let { shooter, class: className }: Props = $props()
</script>

{#snippet slotPhoto(index: number)}
  {@const shot = shooter.shotAt(index)}
  {@const photo = photoFor(shots.photos[shot])}
  {@const isWaiting = shot === shooter.target && !shooter.isComplete}

  {#if isWaiting && shooter.source === 'camera' && shooter.camera.stream}
    <CameraFeed
      stream={shooter.camera.stream}
      isMirrored={shooter.camera.isMirrored}
      class="absolute inset-0 outline-3 -outline-offset-3 outline-primary"
    />
  {:else if shots.photos[shot]}
    <img src={shots.photos[shot]} alt="" class="absolute inset-0 size-full object-cover" />

    {#if photo}
      <span
        class="absolute top-1.5 left-1.5 flex items-center gap-1 bg-ink px-1.5 py-0.75 font-mono text-[10px] tracking-[0.08em] text-paper uppercase"
      >
        {#if photo.source === 'upload'}
          <RiUploadLine aria-hidden="true" class="size-2.75" />
        {:else}
          <RiCameraLine aria-hidden="true" class="size-2.75" />
        {/if}
        {photo.source === 'upload' ? t('session_source_from_upload') : t('session_source_camera')}
      </span>
    {/if}
  {:else}
    <span
      class={cn(
        'absolute inset-0 flex flex-col items-center justify-center gap-1',
        isWaiting ? 'bg-[#2a2a28] outline-3 -outline-offset-3 outline-primary' : 'text-[#8c8983]',
      )}
    >
      <span class="font-display text-[22px] font-black">{index + 1}</span>
      {#if isWaiting}
        <span class="font-mono text-[10px] tracking-widest text-body uppercase">
          {shooter.source === 'upload' ? t('session_upload_waiting') : t('session_upload_next')}
        </span>
      {/if}
    </span>
  {/if}
{/snippet}

<FrameImage frame={shooter.frame} photo={slotPhoto} class={className} />
