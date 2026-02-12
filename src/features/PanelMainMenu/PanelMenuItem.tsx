import { observer } from 'mobx-react-lite'
import { X } from 'lucide-react'
import { taglineStore } from '../../model/tagline.store'
import clsx from 'clsx'
import { Button } from '../../shared/ui/Button'

const Dots = () => (
  <div className="absolute -left-2 flex flex-col gap-0.5 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
    <span className="bg-[rgba(255,255,255,0.25)] w-[2.5px] h-[2.5px] rounded-full"></span>
    <span className="bg-[rgba(255,255,255,0.25)] w-[2.5px] h-[2.5px] rounded-full"></span>
    <span className="bg-[rgba(255,255,255,0.25)] w-[2.5px] h-[2.5px] rounded-full"></span>
  </div>
)

const ITEM_BASE =
  'relative group w-full py-2.5 px-3 text-left rounded-md cursor-pointer transition-all duration-200'

const ITEM_HOVER = 'hover:bg-[rgba(255,255,255,0.05)]'

export const PanelMenuItem = observer(({ id, label }: { id: string; label: string }) => {
  const handleOpen = () => taglineStore.openEditItem(id)

  const handleRemove = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation()
    taglineStore.removeById(id)
  }

  return (
    <li className={clsx(ITEM_BASE, ITEM_HOVER)} onClick={handleOpen}>
      <Dots />
      <div className="flex justify-between">
        <span className="leading-[1.4] text-sm text-[rgba(255,255,255,1)]">{label}</span>
        <Button
          onClick={handleRemove}
          className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 cursor-pointer"
        >
          <X size="16" className="text-[rgba(255,255,255,0.45)]" />
        </Button>
      </div>
    </li>
  )
})
