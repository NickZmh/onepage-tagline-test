import { observer } from 'mobx-react-lite'
import { taglineStore } from '../../model/tagline.store'
import clsx from 'clsx'
import { ALIGN_CLS, RADIUS_CLS, SIZE_CLS } from './tagList.style'
import { TAG_VARIANT_TOKENS } from '../../shared/config/tagStyle.tokens'
import { Button } from '../../shared/ui/Button'

export const TagsList = observer(() => {
  const ui = taglineStore.tagUi

  const handleOnClickTag = () => {
    taglineStore.openPanelMenu()
  }

  return (
    <div className={clsx('flex flex-wrap justify-center w-100 gap-2', ALIGN_CLS[ui.align])}>
      {taglineStore.tags.map((tag) => (
        <Button
          key={tag.id}
          onClick={handleOnClickTag}
          className={clsx(
            'flex font-normal py-2 px-5 cursor-pointer',
            TAG_VARIANT_TOKENS[ui.variant].cls,
            SIZE_CLS[ui.size],
            RADIUS_CLS[ui.radius],
          )}
        >
          {tag.label}
        </Button>
      ))}
    </div>
  )
})
