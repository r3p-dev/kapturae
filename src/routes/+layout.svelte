<script lang="ts">
  import { onMount } from 'svelte'
  import { getLocale, t } from '$lib/i18n'
  import { DEFAULT_LOCALE, LOCALES } from '$lib/locales'
  import { SITE, absoluteUrl } from '$lib/seo'
  import type { LayoutProps } from './$types'
  import './layout.css'

  let { children }: LayoutProps = $props()

  const locale = $derived(getLocale())
  const ogLocale = { en: 'en_US', id: 'id_ID' }
  onMount(() => {
    import('$lib/storage/store').then((store) => store.removeAbandonedSessions()).catch(() => {})
  })

  const ogAlt = $derived(
    `${SITE.name}: ${[t('landing_hero_title_1'), t('landing_hero_title_2'), t('landing_hero_title_3')].join(' ')}`,
  )
</script>

<svelte:head>
  <meta name="application-name" content={SITE.name} />
  <link
    rel="manifest"
    href={locale === DEFAULT_LOCALE ? '/manifest.webmanifest' : `/manifest-${locale}.webmanifest`}
  />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content={SITE.name} />
  <meta property="og:locale" content={ogLocale[locale]} />
  {#each LOCALES.filter((alternate) => alternate !== locale) as alternate (alternate)}
    <meta property="og:locale:alternate" content={ogLocale[alternate]} />
  {/each}
  <meta property="og:image" content={absoluteUrl(`/og/${locale}.png`)} />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content={ogAlt} />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

{@render children()}
