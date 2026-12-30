<script lang="ts">
  import SessionShutter from '$lib/components/organisms/session-shutter.svelte'
  import { t } from '$lib/i18n'
  import Corners from '$lib/components/atoms/corners.svelte'
  import SectionHeading from './section-heading.svelte'

  const facts = [
    { term: () => t('landing_cta_cost'), value: () => t('landing_cta_cost_value') },
    { term: () => t('landing_cta_needs'), value: () => t('landing_cta_needs_value') },
    { term: () => t('landing_cta_output'), value: () => t('landing_cta_output_value') },
    { term: () => t('landing_cta_stored'), value: () => t('landing_cta_stored_value') },
  ]
</script>

<section
  id="start"
  class="relative flex flex-col items-center gap-11 bg-background px-6 pt-20 pb-20 text-center text-foreground tablet:px-20 rail:pt-28 rail:pb-25"
>
  <Corners inset="clamp(12px, 2.25vw, 32px)" size="clamp(24px, 3vw, 40px)" class="text-ink" />

  <SectionHeading
    frame={7}
    label={t('landing_cta_label')}
    title={[t('landing_cta_title_1'), t('landing_cta_title_2')]}
    titleClass="leading-[0.9] rail:[--title-size:96px]"
  />

  <SessionShutter size="lg" label={t('landing_cta_aria')} isStatusHidden>
    {t('landing_cta_button')}
  </SessionShutter>

  <dl class="grid w-full max-w-280 gap-8 tablet:grid-cols-2 tablet:gap-12 rail:grid-cols-4">
    {#each facts as fact, index (index)}
      <div class="flex flex-col gap-1.5">
        <dt class="font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase">
          {fact.term()}
        </dt>

        <dd class="m-0 font-display text-[22px] font-extrabold font-stretch-112%">
          {fact.value()}
        </dd>
      </div>
    {/each}
  </dl>
</section>
