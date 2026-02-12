import { AlignCenterVertical, AlignEndVertical, AlignStartVertical } from 'lucide-react'
import { TAG_VARIANT_TOKENS } from '../../shared/config/tagStyle.tokens'

export const VARIANTS = [
  { id: 'muted', label: 'Aa', cls: TAG_VARIANT_TOKENS.muted.cls },
  { id: 'dark', label: 'Aa', cls: TAG_VARIANT_TOKENS.dark.cls },
  { id: 'primary', label: 'Aa', cls: TAG_VARIANT_TOKENS.primary.cls },
  {
    id: 'outline',
    label: 'Aa',
    cls: TAG_VARIANT_TOKENS.outline.cls,
  },
] as const

export const SIZES = ['xl', 'l', 'm', 's', 'xs'] as const

export const RADIUS = [0, 4, 8, 12, 100] as const

export const ALIGNS = [
  { id: 'start', icon: <AlignStartVertical size="16" /> },
  { id: 'center', icon: <AlignCenterVertical size="16" /> },
  { id: 'end', icon: <AlignEndVertical size="16" /> },
] as const
