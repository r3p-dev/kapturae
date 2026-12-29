import {
  UPLOAD_MAX_MB,
  UPLOAD_MAX_MP,
  UPLOAD_MIN_SIDE,
  type UploadProblem,
} from '$lib/capture/upload'
import { t } from '$lib/i18n'

const LIMITS = { size: UPLOAD_MAX_MB, small: UPLOAD_MIN_SIDE, large: UPLOAD_MAX_MP }

export function uploadProblem(problem: UploadProblem) {
  const n = problem in LIMITS ? LIMITS[problem as keyof typeof LIMITS] : ''
  return t(`session_upload_problems_${problem}`, { n })
}
