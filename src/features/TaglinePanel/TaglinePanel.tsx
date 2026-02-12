import { observer } from 'mobx-react-lite'
import { taglineStore, type PanelView } from '../../model/tagline.store'
import { PanelHeader } from './PanelHeader'
import { PanelMainMenu } from '../PanelMainMenu/PanelMainMenu'
import { TagForm } from '../TagForm/TagForm'
import { StylesPanel } from '../StylesPanel/StylesPanel'
import { AnimatePresence, motion } from 'framer-motion'

const TITLE_MAP: Record<PanelView, string> = {
  main: 'Tagline',
  'edit-item': 'Item',
  'create-item': 'Item',
  styles: 'Styles',
}

const getContent = (view: PanelView) => {
  switch (view) {
    case 'main':
      return <PanelMainMenu />

    case 'edit-item':
    case 'create-item':
      return <TagForm />

    case 'styles':
      return <StylesPanel />

    default:
      return null
  }
}

const slide = {
  initial: (dir: 1 | -1) => ({ opacity: 0, x: dir === 1 ? 16 : -16 }),
  animate: { opacity: 1, x: 0 },
  exit: (dir: 1 | -1) => ({ opacity: 0, x: dir === 1 ? -16 : 16 }),
}

export const TaglinePanel = observer(() => {
  const { view, navDir: dir } = taglineStore

  const title = TITLE_MAP[taglineStore.view]

  return (
    <div className="top-0 w-70 rounded-2xl bg-[rgba(48,48,46,1)] text-white overflow-hidden">
      <PanelHeader
        title={title}
        showBack={taglineStore.view !== 'main'}
        onClose={taglineStore.closePanelMenu}
        onBack={taglineStore.back}
      />

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={view}
          custom={dir}
          variants={slide}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ duration: 0.14, ease: 'easeOut' }}
        >
          {getContent(taglineStore.view)}
        </motion.div>
      </AnimatePresence>
    </div>
  )
})
