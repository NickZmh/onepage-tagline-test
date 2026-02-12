import { ChevronLeft, X } from 'lucide-react'
import { IconButton } from '../../shared/ui/IconButton'

type TaglinePanelHeaderProps = {
  title: string
  onBack?: () => void
  onClose: () => void
  showBack?: boolean
}

const DotsSnippet = () => (
  <div className="absolute top-1 left-1/2 -translate-x-1/2 flex gap-0.75">
    {Array.from({ length: 4 }).map((_, i) => (
      <span key={i} className="w-0.5 h-0.5 rounded-full bg-[rgba(233,236,246,0.07)]" />
    ))}
  </div>
)

export const PanelHeader = ({
  title,
  onBack,
  onClose,
  showBack = true,
}: TaglinePanelHeaderProps) => {
  return (
    <div className="relative flex flex-col items-center justify-center p-3 border-b border-b-[rgba(233,236,246,0.07)]">
      <DotsSnippet />
      <div className="relative w-full min-h-8 flex items-center justify-center">
        {showBack && (
          <IconButton ariaLabel="Back" onClick={onBack} className="absolute left-0 ">
            <ChevronLeft size={16} className="text-[rgba(255,255,255,0.45)]" />
          </IconButton>
        )}

        <div className="text-base font-bold leading-1.2">{title}</div>

        <IconButton ariaLabel="Close" onClick={onClose} className="absolute right-0">
          <X size={16} className="text-[rgba(255,255,255,0.45)] " />
        </IconButton>
      </div>
    </div>
  )
}
