<script lang="ts">
  import { onMount } from 'svelte'
  import { t } from '$lib/i18n'
  import { cn } from '$lib/utils'

  type InstallPrompt = Event & { prompt: () => Promise<unknown> }

  interface Props {
    class?: string
  }

  let { class: className }: Props = $props()

  let deferred = $state<InstallPrompt | null>(null)

  function capture(event: Event) {
    event.preventDefault()
    /** Chromium's `beforeinstallprompt` event always carries a `prompt` method. */
    deferred = event as InstallPrompt
  }

  function forget() {
    deferred = null
  }

  function install() {
    deferred?.prompt().catch(() => {})
    deferred = null
  }

  onMount(() => {
    addEventListener('beforeinstallprompt', capture)
    addEventListener('appinstalled', forget)

    return () => {
      removeEventListener('beforeinstallprompt', capture)
      removeEventListener('appinstalled', forget)
    }
  })
</script>

{#if deferred}
  <button
    type="button"
    data-install
    onclick={install}
    aria-label={t('common_install')}
    class={cn(
      'flex h-11 items-center font-mono tracking-widest whitespace-nowrap uppercase hover:text-foreground/80',
      className,
    )}
  >
    <span class="border-[1.5px] border-foreground px-2 py-1">
      <span class="mobile:hidden">{t('common_install')}</span>
      <span class="hidden mobile:inline">{t('common_install_short')}</span>
    </span>
  </button>
{/if}
