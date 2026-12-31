<script lang="ts">
  import { cn } from '$lib/utils'

  interface Props {
    stream: MediaStream | null
    isMirrored?: boolean
    video?: HTMLVideoElement | null
    class?: string
  }

  let { stream, isMirrored = false, video = $bindable(null), class: className }: Props = $props()

  function attach(node: HTMLVideoElement) {
    node.srcObject = stream
    return () => (node.srcObject = null)
  }
</script>

<video
  bind:this={video}
  {@attach attach}
  autoplay
  muted
  playsinline
  aria-hidden="true"
  class={cn('size-full object-cover', isMirrored && '-scale-x-100', className)}
></video>
