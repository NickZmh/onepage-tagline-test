import clsx from 'clsx'

import type { ReactNode } from 'react'

interface IconButtonProps {
  onClick?: () => void
  ariaLabel?: string
  children: ReactNode
  className?: string
}

export const IconButton = ({ onClick, ariaLabel, children, className }: IconButtonProps) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={ariaLabel}
    className={clsx(
      'p-2 rounded-md cursor-pointer transition-all duration-200 hover:bg-[rgba(255,255,255,0.05)]',
      className,
    )}
  >
    {children}
  </button>
)
