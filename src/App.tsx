import { TagsList } from './features/TagsList/TagsList'
import { TaglinePanel } from './features/TaglinePanel/TaglinePanel'
import { taglineStore } from './model/tagline.store'
import { AnimatePresence, motion } from 'framer-motion'
import { observer } from 'mobx-react-lite'

const App = observer(() => {
  return (
    <div className="flex flex-col items-center pt-[190px] bg-[rgba(38,38,36,1)] h-screen">
      <h1 className="text-white font-normal text-4xl mb-30">Tagline element</h1>
      <div className="relative">
        <TagsList />
        <AnimatePresence>
          {taglineStore.isOpenPanelMenu && (
            <motion.div
              key="tagline-panel"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 24 }}
              transition={{ duration: 0.14, ease: 'easeOut' }}
              className="absolute top-0 -right-70"
            >
              <TaglinePanel />
            </motion.div>
          )}
        </AnimatePresence>
        {/* {taglineStore.isOpenPanelMenu && <TaglinePanel />} */}
      </div>
    </div>
  )
})

export default App
