import type { ReactNode } from 'react'
import clsx from 'clsx'

const SECTION_BASE = 'px-4 py-3'
const SECTION_DIVIDER = 'border-t border-t-[rgba(233,236,246,0.07)]'

export const Section = ({
  title,
  bordered = false,
  children,
}: {
  title?: string
  bordered?: boolean
  children: ReactNode
}) => (
  <div className={clsx(SECTION_BASE, bordered && SECTION_DIVIDER)}>
    {title && <div className="text-sm font-bold mb-2 leading-1.4">{title}</div>}
    {children}
  </div>
)
