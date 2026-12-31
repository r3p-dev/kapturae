<script lang="ts">
  import type { UploadProblem } from '$lib/capture/upload'
  import { uploadProblem } from '$lib/i18n'

  interface Props {
    problem: UploadProblem | null
  }

  let { problem }: Props = $props()
</script>

{#if problem}
  <p role="alert" class="m-0 border-l-2 border-primary pl-2.5 text-xs leading-normal text-body">
    {uploadProblem(problem)}
  </p>
{/if}
