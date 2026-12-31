<script lang="ts">
  import { onMount } from 'svelte'
  import { t } from '$lib/i18n'
  import { asset } from '$app/paths'
  import Corners from '$lib/components/atoms/corners.svelte'
  import CameraFeed from '$lib/components/atoms/camera_feed.svelte'
  import Countdown from '$lib/components/atoms/countdown.svelte'
  import Flash from '$lib/components/atoms/flash.svelte'
  import ShutterButton from '$lib/components/atoms/shutter_button.svelte'
  import CameraStatus from '$lib/components/molecules/camera_status.svelte'
  import * as ToggleGroup from '$lib/components/ui/toggle_group'
  import { revoke } from '$lib/storage/blobs'
  import { BurstRecorder } from '$lib/capture/burst'
  import { Camera, TIMERS, type CapturePhase, type Timer } from '$lib/capture/camera.svelte'

  interface Props {
    label: string
    onshot: (url: string, burst: string[]) => void
  }

  let { label, onshot }: Props = $props()

  const TICK_MS = 1000
  const FLASH_MS = 700

  const camera = new Camera()
  const burst = new BurstRecorder()

  let video = $state<HTMLVideoElement | null>(null)
  let timer = $state<Timer>(TIMERS[0])
  let phase = $state<CapturePhase>(null)
  let sound: HTMLAudioElement | undefined
  let isAlive = true

  const isReady = $derived(camera.status === 'live' && phase === null)

  function wait(milliseconds: number) {
    return new Promise<boolean>((resolve) => setTimeout(() => resolve(isAlive), milliseconds))
  }

  async function shoot() {
    if (!isReady || !video) {
      return
    }
    burst.start(video, camera.isMirrored)

    for (const remaining of Array.from({ length: timer }, (_, index) => timer - index)) {
      phase = remaining
      const isStillAlive = await wait(TICK_MS)
      if (!isStillAlive) {
        return burst.cancel()
      }
    }

    if (camera.status !== 'live') {
      burst.cancel()
      phase = null
      return
    }

    phase = 'flash'
    if (sound) {
      sound.currentTime = 0
      sound.play().catch(() => {})
    }

    try {
      burst.grab()
      const frames = burst.stop()
      const url = await camera.capture(video)

      if (isAlive) {
        onshot(url, frames)
      } else {
        revoke(url)
      }
    } catch {
      burst.cancel()
    }

    const isStillAlive = await wait(FLASH_MS)
    if (isStillAlive) {
      phase = null
    }
  }

  onMount(() => {
    sound = new Audio(asset('/audio/shutter.mp3'))
    camera.start()

    return () => {
      isAlive = false
      burst.cancel()
      camera.stop()
    }
  })
</script>

<div class="relative h-51 shrink-0 overflow-hidden bg-[#232321]">
  {#if camera.status === 'live'}
    <CameraFeed stream={camera.stream} isMirrored={camera.isMirrored} bind:video />
    <span
      class="absolute top-4 left-10 flex items-center gap-1.5 font-mono text-[11px] tracking-[0.12em] uppercase"
    >
      <span
        aria-hidden="true"
        class="size-1.75 animate-rec-blink rounded-full bg-primary motion-reduce:animate-none"
      ></span>
      {t('session_shoot_live')}
    </span>
  {:else}
    <CameraStatus
      status={camera.status}
      onretry={() => camera.start()}
      class="absolute inset-0 gap-2 p-3 [&_h2]:text-base [&_p]:text-xs"
    />
  {/if}

  <Corners inset="10px" size="20px" weight="2px" class="text-paper" />

  {#if typeof phase === 'number'}
    <Countdown value={phase} class="absolute bg-ink/40" digitClass="text-[96px] text-paper" />
  {:else if phase === 'flash'}
    <Flash class="absolute" />
  {/if}
</div>

<div class="flex items-center justify-between gap-3">
  <ToggleGroup.Root
    type="single"
    spacing={2}
    aria-label={t('session_shoot_timer_label')}
    disabled={phase !== null}
    bind:value={
      () => String(timer),
      (next) => (timer = TIMERS.find((seconds) => String(seconds) === next) ?? timer)
    }
  >
    {#each TIMERS as seconds (seconds)}
      <ToggleGroup.Item
        value={String(seconds)}
        class="h-11 min-w-12 border-[1.5px] border-paper px-2 font-mono text-xs font-normal normal-case data-[state=on]:bg-paper data-[state=on]:text-ink"
      >
        {seconds}s
      </ToggleGroup.Item>
    {/each}
  </ToggleGroup.Root>

  <ShutterButton
    onclick={shoot}
    aria-label={label}
    aria-disabled={!isReady}
    class="size-18 border-3 aria-disabled:opacity-50 [&>span]:size-13"
  />
</div>
