<script lang="ts">
  import type { ShootState } from '$lib/capture/shoot_state.svelte'
  import { t } from '$lib/i18n'
  import FrameZoom from '$lib/components/atoms/frame_zoom.svelte'
  import FramePreview from './frame_preview.svelte'
  import { mono } from './styles'

  interface Props {
    shooter: ShootState
  }

  let { shooter }: Props = $props()
</script>

<aside
  aria-label={t('session_shoot_in_frame')}
  class="hidden w-(--w) shrink-0 flex-col items-center gap-4 [--w:280px] rail:flex desktop:[--w:340px]"
>
  <span class="{mono} flex justify-between self-stretch text-xs text-muted-foreground">
    <span>{t('session_shoot_in_frame')}</span>
    <span>{shooter.spec.label} · {shooter.frame.name}</span>
  </span>

  <div
    class="flex min-h-0 flex-1 items-center self-stretch"
    style:--h="min(588px, calc(100svh - 250px), calc(var(--w) / {shooter.spec.ratio}))"
  >
    <FrameZoom resetKey={shooter.frame.id}>
      <FramePreview {shooter} />
    </FrameZoom>
  </div>

  <p class="m-0 self-stretch text-center text-[13px] leading-normal text-muted-foreground">
    {t('session_shoot_note')}
  </p>
</aside>
