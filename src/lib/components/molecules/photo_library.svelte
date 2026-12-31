<script lang="ts">
  import RiCameraLine from 'remixicon-svelte/icons/camera-line'
  import { t } from '$lib/i18n'
  import RiUploadLine from 'remixicon-svelte/icons/upload-2-line'
  import { shots } from '$lib/session/shots.svelte'
  import { cn } from '$lib/utils'

  interface Props {
    order: number[]
    current: string | undefined
    onpick: (url: string) => void
    class?: string
  }

  let { order, current, onpick, class: className }: Props = $props()

  function slotOf(url: string) {
    return order.findIndex((shot) => shots.photos[shot] === url)
  }
  const label =
    'absolute inset-x-0 bottom-0 py-0.75 text-center font-mono text-[9px] tracking-[0.08em] uppercase'
  function photoLabel(name: string, isCurrent: boolean, slot: number) {
    if (isCurrent) {
      return t('session_library_current', { name })
    }
    if (slot === -1) {
      return t('session_library_unused', { name })
    }
    return t('session_library_in_slot', { name, n: slot + 1 })
  }
</script>

<div role="group" aria-label={t('session_library_label')} class={cn('grid gap-2', className)}>
  {#each shots.library as photo, index (photo.url)}
    {@const slot = slotOf(photo.url)}
    {@const isCurrent = photo.url === current}
    {@const name = photo.name ?? t('session_library_shot', { n: index + 1 })}

    <button
      type="button"
      aria-pressed={isCurrent}
      aria-label={photoLabel(name, isCurrent, slot)}
      onclick={() => !isCurrent && onpick(photo.url)}
      class={cn(
        'relative aspect-square overflow-hidden bg-[#232321] outline-offset-2 focus-visible:outline-2 focus-visible:outline-paper',
        isCurrent && 'outline-2 outline-primary focus-visible:outline-primary',
      )}
    >
      <img src={photo.url} alt="" loading="lazy" class="size-full object-cover" />

      {#if isCurrent}
        <span class="{label} bg-primary text-primary-foreground">{t('session_library_now')}</span>
      {:else if slot !== -1}
        <span class="{label} bg-ink/80 text-paper"
          >{t('session_library_slot', { n: slot + 1 })}</span
        >
      {:else}
        <span
          class="absolute top-1 left-1 flex size-4.5 items-center justify-center bg-ink/70 text-paper"
        >
          {#if photo.source === 'upload'}
            <RiUploadLine aria-hidden="true" class="size-2.5" />
          {:else}
            <RiCameraLine aria-hidden="true" class="size-2.5" />
          {/if}
        </span>
      {/if}
    </button>
  {/each}
</div>
