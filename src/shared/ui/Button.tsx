import type { ButtonHTMLAttributes, ReactNode } from 'react'

type IconButtonProps = {
  children: ReactNode
  className?: string
} & ButtonHTMLAttributes<HTMLButtonElement>

export const Button = ({ children, ...props }: IconButtonProps) => (
  <button type="button" {...props}>
    {children}
  </button>
)
