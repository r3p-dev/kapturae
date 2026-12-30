<script lang="ts">
  import DataPrivacy from '$lib/components/landing/data_privacy.svelte'
  import EditorPreview from '$lib/components/landing/editor_preview.svelte'
  import Flow from '$lib/components/landing/flow.svelte'
  import Frames from '$lib/components/landing/frames.svelte'
  import GifPreview from '$lib/components/landing/gif_preview.svelte'
  import Hero from '$lib/components/landing/hero.svelte'
  import SiteFooter from '$lib/components/landing/site_footer.svelte'
  import Start from '$lib/components/landing/start.svelte'
  import Seo from '$lib/components/atoms/seo.svelte'
  import { getLocale, t } from '$lib/i18n'
  import { structuredData } from '$lib/seo'

  const description = $derived(t('landing_meta_description'))
</script>

<Seo
  title={t('landing_meta_title')}
  {description}
  path="/"
  structured={structuredData(getLocale(), description)}
/>

<main>
  <Hero />
  <Flow />
  <Frames />
  <EditorPreview />
  <GifPreview />
  <DataPrivacy />
  <Start />
</main>
<SiteFooter />
