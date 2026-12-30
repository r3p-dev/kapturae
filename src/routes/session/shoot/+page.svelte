<script lang="ts">
  import { onMount } from 'svelte'
  import { t } from '$lib/i18n'
  import { page } from '$app/state'
  import SessionHeader from '$lib/components/organisms/session_header.svelte'
  import DesktopToolbar from '$lib/components/session/shoot/desktop_toolbar.svelte'
  import FrameAside from '$lib/components/session/shoot/frame_aside.svelte'
  import ShootTopbar from '$lib/components/session/shoot/shoot_topbar.svelte'
  import UploadPanel from '$lib/components/session/shoot/upload_panel.svelte'
  import Viewfinder from '$lib/components/session/shoot/viewfinder.svelte'
  import { ShootState } from '$lib/capture/shoot_state.svelte'
  import { frameFor } from '$lib/frames/requested'

  const shooter = new ShootState(frameFor(page.url.searchParams), page.url.searchParams)

  onMount(() => shooter.mount())
</script>

<svelte:head>
  <title>{t('session_shoot_meta_title')}</title>
  <meta name="description" content={t('session_shoot_meta_description')} />
</svelte:head>

<div
  class="dark relative isolate flex h-svh flex-col overflow-hidden bg-background text-foreground scheme-dark"
>
  <div
    aria-hidden="true"
    class="absolute inset-0 -z-10 rail:hidden"
    style:background-color={shooter.frame.color}
  ></div>

  <SessionHeader step="shoot" class="hidden rail:flex" />

  <ShootTopbar {shooter} />

  <div class="flex min-h-0 flex-1 flex-col rail:flex-row rail:gap-6 rail:px-8 rail:pt-5 rail:pb-6">
    <div class="flex min-h-0 min-w-0 flex-1 flex-col rail:gap-3">
      <DesktopToolbar {shooter} />

      {#if shooter.source === 'upload'}
        <UploadPanel {shooter} />
      {/if}

      <Viewfinder {shooter} />
    </div>

    <p class="sr-only" aria-live="polite">{shooter.hint}</p>

    <div aria-hidden="true" class="h-45 shrink-0 rail:hidden"></div>

    <FrameAside {shooter} />
  </div>

  {#if shooter.isLit}
    <div aria-hidden="true" class="pointer-events-none fixed inset-0 z-50 bg-white"></div>
  {/if}
</div>
