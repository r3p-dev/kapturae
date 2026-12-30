import RiFlashlightFill from 'remixicon-svelte/icons/flashlight-fill'
import { t } from '$lib/i18n'
import RiFlashlightLine from 'remixicon-svelte/icons/flashlight-line'
import RiFlipHorizontalLine from 'remixicon-svelte/icons/flip-horizontal-line'
import RiVolumeMuteLine from 'remixicon-svelte/icons/volume-mute-line'
import RiVolumeUpLine from 'remixicon-svelte/icons/volume-up-line'
import RiCameraLine from 'remixicon-svelte/icons/camera-line'
import RiUploadLine from 'remixicon-svelte/icons/upload-2-line'
import type { ShootState } from '$lib/capture/shoot_state.svelte'

export const SOURCES = [
  {
    value: 'camera',
    icon: RiCameraLine,
    label: () => t('session_source_camera'),
    short: () => t('session_source_camera'),
  },
  {
    value: 'upload',
    icon: RiUploadLine,
    label: () => t('session_source_upload'),
    short: () => t('session_source_gallery'),
  },
] as const

export function cameraToggles(shooter: ShootState) {
  return [
    {
      label: t('session_shoot_mirror_toggle'),
      isOn: shooter.camera.isMirrored,
      icon: RiFlipHorizontalLine,
      isLocked: true,
      flip: () => (shooter.camera.isMirrored = !shooter.camera.isMirrored),
    },
    {
      label: t('session_shoot_sound'),
      isOn: !shooter.isMuted,
      icon: shooter.isMuted ? RiVolumeMuteLine : RiVolumeUpLine,
      isLocked: false,
      flip: () => (shooter.isMuted = !shooter.isMuted),
    },
    {
      label: t('session_shoot_flash'),
      isOn: shooter.isFlashOn,
      icon: shooter.isFlashOn ? RiFlashlightFill : RiFlashlightLine,
      isLocked: true,
      flip: () => (shooter.isFlashOn = !shooter.isFlashOn),
    },
  ]
}
