<script lang="ts">
  import { Button } from '$lib/components/ui/button'
  import { localizePath, t } from '$lib/i18n'
  import type { CameraStatus } from '$lib/capture/camera.svelte'
  import { cn } from '$lib/utils'

  interface Props {
    status: Exclude<CameraStatus, 'live'>
    onretry: () => void
    class?: string
  }

  let { status, onretry, class: className }: Props = $props()

  const problems = {
    denied: {
      title: () => t('session_shoot_camera_denied_title'),
      body: () => t('session_shoot_camera_denied_body'),
    },
    unavailable: {
      title: () => t('session_shoot_camera_unavailable_title'),
      body: () => t('session_shoot_camera_unavailable_body'),
    },
    error: {
      title: () => t('session_shoot_camera_error_title'),
      body: () => t('session_shoot_camera_error_body'),
    },
  }

  const problem = $derived.by(() => {
    if (status === 'idle' || status === 'pending') {
      return null
    }
    return problems[status]
  })
</script>

<div
  role={problem ? 'alert' : 'status'}
  class={cn('flex flex-col items-center justify-center gap-4 p-6 text-center', className)}
>
  {#if problem}
    <h2 class="m-0 font-display text-2xl font-black uppercase font-stretch-115%">
      {problem.title()}
    </h2>
    <p class="m-0 max-w-90 text-[15px] leading-normal text-body">{problem.body()}</p>

    <div class="flex flex-wrap justify-center gap-3">
      <Button onclick={onretry} class="h-11 px-5">{t('session_shoot_camera_retry')}</Button>
      <Button
        href={localizePath('/legal/camera')}
        variant="outline"
        class="h-11 border-foreground px-5"
      >
        {t('session_shoot_camera_help')}
      </Button>
    </div>
  {:else}
    <span
      class="flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase"
    >
      <span
        aria-hidden="true"
        class="size-2 animate-rec-blink rounded-full bg-primary motion-reduce:animate-none"
      ></span>
      {t('session_shoot_camera_pending')}
    </span>
  {/if}
</div>
