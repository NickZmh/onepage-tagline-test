import clsx from 'clsx'
import type { ReactNode } from 'react'

const BTN_BASE =
  'py-2.5 w-full rounded-md flex items-center justify-center text-sm font-semibold cursor-pointer'

export const OptionButton = ({
  onClick,
  className,
  ariaLabel,
  children,
}: {
  onClick: () => void
  className?: string
  ariaLabel?: string
  children: ReactNode
}) => {
  return (
    <button onClick={onClick} className={clsx(BTN_BASE, className)} aria-label={ariaLabel}>
      {children}
    </button>
  )
}
