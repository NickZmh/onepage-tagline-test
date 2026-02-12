import { observer } from 'mobx-react-lite'
import clsx from 'clsx'
import { taglineStore } from '../../model/tagline.store'

import { OptionButton } from './OptionButton'
import { Section } from './Section'
import type { ReactNode } from 'react'
import { ALIGNS, RADIUS, SIZES, VARIANTS } from './stylesPanel.config'

const OptionRow = ({ children }: { children: ReactNode }) => (
  <div className="flex gap-2">{children}</div>
)

export const StylesPanel = observer(() => {
  const ui = taglineStore.tagUi

  return (
    <>
      <Section title="Style">
        <OptionRow>
          {VARIANTS.map((o) => {
            const isActive = ui.variant === o.id

            return (
              <OptionButton
                key={o.id}
                onClick={() => taglineStore.setVariant(o.id)}
                className={clsx('relative', o.cls)}
              >
                {isActive && (
                  <span className="absolute top-1 right-1.5 w-1 h-1 rounded-full bg-white" />
                )}

                {o.label}
              </OptionButton>
            )
          })}
        </OptionRow>
      </Section>

      <Section title="Size" bordered>
        <OptionRow>
          {SIZES.map((s) => (
            <OptionButton
              key={s}
              onClick={() => taglineStore.setSize(s)}
              className={clsx(
                ui.size === s ? 'bg-[rgba(255,255,255,0.05)]' : 'bg-transparent hover:bg-white/5',
              )}
            >
              {s.toUpperCase()}
            </OptionButton>
          ))}
        </OptionRow>
      </Section>

      <Section title="Radius" bordered>
        <OptionRow>
          {RADIUS.map((r) => (
            <OptionButton
              key={r}
              onClick={() => taglineStore.setRadius(r)}
              className={clsx(
                ui.radius === r ? 'bg-[rgba(255,255,255,0.05)]' : 'bg-transparent hover:bg-white/5',
              )}
            >
              {r}
            </OptionButton>
          ))}
        </OptionRow>
      </Section>

      <Section bordered>
        <OptionRow>
          {ALIGNS.map((a) => (
            <OptionButton
              key={a.id}
              onClick={() => taglineStore.setAlign(a.id)}
              ariaLabel={a.id}
              className={clsx(
                ui.align === a.id
                  ? 'bg-[rgba(255,255,255,0.05)]'
                  : 'bg-transparent hover:bg-white/5',
              )}
            >
              {a.icon}
            </OptionButton>
          ))}
        </OptionRow>
      </Section>
    </>
  )
})
