<script lang="ts">
  import RiCameraSwitchLine from 'remixicon-svelte/icons/camera-switch-line'
  import { t } from '$lib/i18n'
  import RiTimerLine from 'remixicon-svelte/icons/timer-line'
  import type { ShootState } from '$lib/capture/shoot_state.svelte'
  import { tile } from './styles'
  import { cameraToggles } from './toggles'

  interface Props {
    shooter: ShootState
  }

  let { shooter }: Props = $props()

  const toggles = $derived(cameraToggles(shooter))
</script>

<div class="hidden flex-1 items-center gap-2 rail:flex">
  <button
    type="button"
    onclick={() => shooter.cycleTimer()}
    disabled={shooter.isBusy}
    aria-label={t('session_shoot_timer_cycle', { n: shooter.timer })}
    class={tile}
  >
    <RiTimerLine aria-hidden="true" class="size-4.5" />
    {shooter.timer}s
  </button>

  {#each toggles as item (item.label)}
    <button
      type="button"
      onclick={item.flip}
      disabled={item.isLocked && shooter.isBusy}
      aria-pressed={item.isOn}
      aria-label={item.label}
      title={item.label}
      class={tile}
    >
      <item.icon aria-hidden="true" class="size-4.5" />
    </button>
  {/each}

  {#if shooter.camera.canFlip}
    <button
      type="button"
      onclick={() => shooter.camera.flip()}
      disabled={shooter.isBusy}
      aria-label={t('session_shoot_flip')}
      title={t('session_shoot_flip')}
      class={tile}
    >
      <RiCameraSwitchLine aria-hidden="true" class="size-4.5" />
    </button>
  {/if}
</div>
