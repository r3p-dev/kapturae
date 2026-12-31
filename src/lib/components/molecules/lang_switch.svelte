<script lang="ts">
  import type { Snippet } from 'svelte'
  import { page } from '$app/state'
  import { Button } from '$lib/components/ui/button'
  import { getLocale, localizePath, t } from '$lib/i18n'
  import { stripLocale, type Locale } from '$lib/locales'
  import { cn } from '$lib/utils'

  interface Props {
    children?: Snippet
    class?: string
  }

  let { children, class: className }: Props = $props()

  const languages: Locale[] = ['id', 'en']
</script>

<span role="group" aria-label={t('common_lang_label')} class={cn('flex items-center', className)}>
  {@render children?.()}

  {#each languages as locale (locale)}
    {@const isActive = getLocale() === locale}

    <Button
      href={localizePath(stripLocale(page.url.pathname), locale)}
      data-sveltekit-reload
      hreflang={locale}
      lang={locale}
      aria-current={isActive ? 'true' : undefined}
      variant="ghost"
      size="icon-lg"
      class="font-mono font-normal tracking-widest hover:bg-transparent"
    >
      <span
        class={cn(
          'border-[1.5px] border-foreground px-2 py-1 transition-colors',
          isActive ? 'bg-foreground text-background' : 'text-foreground hover:bg-foreground/15',
        )}
      >
        {locale.toUpperCase()}
      </span>
    </Button>
  {/each}
</span>
