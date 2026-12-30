<script lang="ts">
  import RiCameraLine from 'remixicon-svelte/icons/camera-line'
  import { t } from '$lib/i18n'
  import RiDownload2Line from 'remixicon-svelte/icons/download-2-line'
  import RiEqualizerLine from 'remixicon-svelte/icons/equalizer-line'
  import RiLayoutRowLine from 'remixicon-svelte/icons/layout-row-line'
  import { cn } from '$lib/utils'
  import SectionHeading from './section_heading.svelte'

  const steps = [
    {
      icon: RiLayoutRowLine,
      title: () => t('landing_flow_steps_frame_title'),
      body: () => t('landing_flow_steps_frame_body'),
      short: () => t('landing_flow_steps_frame_short'),
    },
    {
      icon: RiCameraLine,
      title: () => t('landing_flow_steps_shoot_title'),
      body: () => t('landing_flow_steps_shoot_body'),
      short: () => t('landing_flow_steps_shoot_short'),
    },
    {
      icon: RiEqualizerLine,
      title: () => t('landing_flow_steps_edit_title'),
      body: () => t('landing_flow_steps_edit_body'),
      short: () => t('landing_flow_steps_edit_short'),
    },
    {
      icon: RiDownload2Line,
      title: () => t('landing_flow_steps_download_title'),
      body: () => t('landing_flow_steps_download_body'),
      short: () => t('landing_flow_steps_download_short'),
    },
  ]
</script>

<section
  id="flow"
  class="flex flex-col items-center gap-9 bg-background px-5 pt-16 pb-16 text-center text-foreground tablet:gap-14 tablet:px-20 rail:pt-28 rail:pb-25"
>
  <SectionHeading
    frame={2}
    label={t('landing_flow_label')}
    title={t('landing_flow_title')}
    accent={t('landing_flow_title_accent')}
    description={t('landing_flow_description')}
    titleClass="mobile:[--title-size:44px]"
  />

  <ol class="grid w-full max-w-270 grid-cols-2 gap-3 tablet:gap-5 rail:grid-cols-4">
    {#each steps as step, index (index)}
      {@const last = index === steps.length - 1}
      <li
        class={cn(
          'relative row-span-3 grid grid-rows-subgrid justify-items-center gap-2.5 px-3 pt-10 pb-6 tablet:gap-3.5 tablet:px-6 tablet:pt-14 tablet:pb-10',
          last ? 'dark bg-background text-foreground' : 'border-2 border-ink',
        )}
      >
        <span
          class={cn(
            'absolute top-2.5 left-3 font-mono text-[11px] tablet:top-3.5 tablet:left-4 tablet:text-xs tablet:tracking-[0.12em]',
            last && 'text-primary-text',
          )}
        >
          {String(index + 1).padStart(2, '0')}
        </span>

        <step.icon aria-hidden="true" class="size-8.5 tablet:size-11" />

        <h3
          class="m-0 self-center font-display text-[17px] font-extrabold uppercase font-stretch-110% tablet:text-2xl tablet:font-stretch-112%"
        >
          {step.title()}
        </h3>

        <p
          class="m-0 text-[13px] leading-[1.45] text-body tablet:text-[15px] tablet:leading-[1.55]"
        >
          <span class="tablet:hidden">{step.short()}</span>
          <span class="mobile:hidden">{step.body()}</span>
        </p>
      </li>
    {/each}
  </ol>
</section>
