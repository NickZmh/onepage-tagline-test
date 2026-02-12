import { observer } from 'mobx-react-lite'
import { taglineStore } from '../../model/tagline.store'
import { Field } from './Field'

export const TagForm = observer(() => {
  const { draft } = taglineStore

  return (
    <div className="px-3.5 py-3 flex flex-col gap-2">
      <Field
        id="tag-label"
        label="Label"
        value={draft.label}
        onChange={(e) => taglineStore.setDraftLabel(e.target.value)}
      />
      <Field
        id="tag-link"
        label="Link"
        value={draft.link}
        onChange={(e) => taglineStore.setDraftLink(e.target.value)}
      />
    </div>
  )
})
