import {
  UPLOAD_MAX_MB,
  UPLOAD_MAX_MP,
  UPLOAD_MIN_SIDE,
  type UploadProblem,
} from '$lib/capture/upload'
import { t } from '$lib/i18n'
import type { SessionStep } from '$lib/session/session'
import type { StickerId } from '$lib/stickers/stickers'

type Message = () => string

export const STEP_LABELS: Record<SessionStep, Message> = {
  frame: () => t('session_steps_frame'),
  shoot: () => t('session_steps_shoot'),
  edit: () => t('session_steps_edit'),
  done: () => t('session_steps_done'),
}

export const STICKER_LABELS: Record<StickerId, Message> = {
  star: () => t('session_edit_stickers_star'),
  heart: () => t('session_edit_stickers_heart'),
  sparkle: () => t('session_edit_stickers_sparkle'),
  twinkle: () => t('session_edit_stickers_twinkle'),
  smile: () => t('session_edit_stickers_smile'),
  sun: () => t('session_edit_stickers_sun'),
  moon: () => t('session_edit_stickers_moon'),
  cloud: () => t('session_edit_stickers_cloud'),
  rainbow: () => t('session_edit_stickers_rainbow'),
  bolt: () => t('session_edit_stickers_bolt'),
  fire: () => t('session_edit_stickers_fire'),
  snowflake: () => t('session_edit_stickers_snowflake'),
  flower: () => t('session_edit_stickers_flower'),
  tree: () => t('session_edit_stickers_tree'),
  cherry: () => t('session_edit_stickers_cherry'),
  balloon: () => t('session_edit_stickers_balloon'),
  gift: () => t('session_edit_stickers_gift'),
  bow: () => t('session_edit_stickers_bow'),
  crown: () => t('session_edit_stickers_crown'),
  gem: () => t('session_edit_stickers_gem'),
  note: () => t('session_edit_stickers_note'),
  bubble: () => t('session_edit_stickers_bubble'),
  snowman: () => t('session_edit_stickers_snowman'),
  cross: () => t('session_edit_stickers_cross'),
}

export const UPLOAD_PROBLEMS: Record<UploadProblem, Message> = {
  format: () => t('session_upload_problems_format'),
  size: () => t('session_upload_problems_size', { n: UPLOAD_MAX_MB }),
  small: () => t('session_upload_problems_small', { n: UPLOAD_MIN_SIDE }),
  large: () => t('session_upload_problems_large', { n: UPLOAD_MAX_MP }),
  heic: () => t('session_upload_problems_heic'),
  unreadable: () => t('session_upload_problems_unreadable'),
}
