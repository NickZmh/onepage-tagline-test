import type { ReactNode, ChangeEvent } from 'react'

export const Field = ({
  id,
  label,
  value,
  onChange,
}: {
  id: string
  label: ReactNode
  value: string
  onChange: (e: ChangeEvent<HTMLInputElement>) => void
}) => {
  return (
    <label
      htmlFor={id}
      className="block rounded-lg bg-[rgba(255,255,255,0.07)] border border-[rgba(233,236,246,0.07)] px-3 py-2"
    >
      <div className="text-xs font-semibold text-[rgba(255,255,255,0.65)] mb-1">{label}</div>
      <input
        id={id}
        value={value}
        onChange={onChange}
        className="w-full bg-transparent outline-none text-sm text-[rgba(255,255,255,1)]"
      />
    </label>
  )
}
