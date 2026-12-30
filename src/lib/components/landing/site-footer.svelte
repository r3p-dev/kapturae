<script lang="ts">
  import Logo from '$lib/components/atoms/logo.svelte'
  import { localizePath, t } from '$lib/i18n'

  const year = new Date().getFullYear()
  const link = 'text-foreground underline underline-offset-4 hover:text-white'
</script>

<footer
  class="dark flex flex-col items-center justify-center gap-4 bg-background px-6 py-12 text-center text-foreground tablet:px-20 rail:h-65"
>
  <Logo class="size-16 text-paper" />

  <span
    class="font-display text-[22px] font-extrabold tracking-[0.04em] uppercase font-stretch-118%"
  >
    {t('common_brand')}
  </span>

  <nav
    class="flex flex-wrap justify-center gap-x-8 gap-y-2 font-mono text-[13px] tracking-[0.12em] uppercase"
  >
    <a href="#flow" class={link}>{t('common_footer_how')}</a>
    <a href="#data" class={link}>{t('common_footer_privacy')}</a>
    <a href={localizePath('/legal')} class={link}>{t('common_footer_legal')}</a>
  </nav>

  <span class="font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase">
    {t('common_footer_roll', { year })} · {t('common_footer_made_by')}
    <a href="https://r3p.dev" class={link}>R3P</a> · v{__APP_VERSION__}
  </span>
</footer>
