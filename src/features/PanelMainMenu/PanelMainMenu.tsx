import { observer } from 'mobx-react-lite'
import { Plus, ChevronRight } from 'lucide-react'
import { BrashIcon } from '../../shared/icons/Brash'
import { taglineStore } from '../../model/tagline.store'
import { PanelMenuItem } from './PanelMenuItem'
import { IconButton } from '../../shared/ui/IconButton'

export const PanelMainMenu = observer(() => {
  return (
    <>
      <div className="p-3.5">
        <ul>
          {taglineStore.tags.map(({ id, label }) => (
            <PanelMenuItem key={id} id={id} label={label} />
          ))}
        </ul>
        <IconButton
          onClick={() => taglineStore.createTag()}
          className="flex w-full items-center py-2.5 px-3"
        >
          <Plus size="16" className="text-[rgba(255,255,255,0.45)] mr-3" />
          <span className="leading-[1.4] text-sm text-[rgba(255,255,255,0.45)]">Add item</span>
        </IconButton>
      </div>

      <IconButton
        onClick={() => taglineStore.showStylesPanel()}
        className="flex w-full items-center rounded-none justify-between p-3.5 cursor-pointer border-t border-t-[rgba(233,236,246,0.07)]"
      >
        <span className="flex items-center gap-3">
          <BrashIcon className="h-4 w-4" />
          <span className="leading-[1.4] text-sm text-[rgba(255,255,255,1)]">Styles</span>
        </span>

        <ChevronRight size={16} className="text-[rgba(255,255,255,0.45)]" />
      </IconButton>
    </>
  )
})
