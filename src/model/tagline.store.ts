import { makeAutoObservable, toJS } from 'mobx'

export type PanelView = 'main' | 'styles' | 'edit-item' | 'create-item'

type TagVariant = 'muted' | 'dark' | 'primary' | 'outline'
type TagSize = 'xl' | 'l' | 'm' | 's' | 'xs'
type TagRadius = 0 | 4 | 8 | 12 | 100
type TagAlign = 'start' | 'center' | 'end'

class TaglineStore {
  tags = [
    { id: '1', label: 'Marketing', link: 'https://marketing.example.com' },
    { id: '2', label: 'Design', link: 'https://dribbble.com' },
    { id: '3', label: 'Development', link: 'https://github.com' },
    { id: '4', label: 'Front', link: 'https://react.dev' },
    { id: '5', label: 'AI Engineering', link: 'https://openai.com' },
  ]

  tagUi = {
    variant: 'muted' as TagVariant,
    size: 'm' as TagSize,
    radius: 8 as TagRadius,
    align: 'center' as TagAlign,
  }

  navDir: 1 | -1 = 1

  draft = {
    label: '',
    link: '',
  }

  view: PanelView = 'main'
  activeTagId: string | null = null

  isOpenPanelMenu = false

  private syncTimer: ReturnType<typeof setTimeout> | null = null
  private syncDelayMs = 500

  private sendToServer(payload: unknown) {
    console.log('POST http://api/tagline', payload)
  }

  private scheduleSync(reason: 'items' | 'styles') {
    if (this.syncTimer) clearTimeout(this.syncTimer)

    this.syncTimer = setTimeout(() => {
      this.sendToServer({
        reason,
        tags: toJS(this.tags),
        tagUi: toJS(this.tagUi),
        activeTagId: this.activeTagId,
        view: this.view,
      })
    }, this.syncDelayMs)
  }

  constructor() {
    makeAutoObservable(this, {}, { autoBind: true })
  }

  setVariant(v: TagVariant) {
    this.tagUi.variant = v
    this.scheduleSync('styles')
  }
  setSize(s: TagSize) {
    this.tagUi.size = s
    this.scheduleSync('styles')
  }
  setRadius(r: TagRadius) {
    this.tagUi.radius = r
    this.scheduleSync('styles')
  }
  setAlign(a: TagAlign) {
    this.tagUi.align = a
    this.scheduleSync('styles')
  }

  get activeTag() {
    return this.tags.find((t) => t.id === this.activeTagId) ?? null
  }

  openEditItem(id: string) {
    this.navDir = 1
    const tag = this.tags.find((t) => t.id === id)
    if (!tag) return

    this.activeTagId = id
    this.draft = { label: tag.label, link: tag.link }
    this.view = 'edit-item'
  }

  // ---------- create ----------
  createTag() {
    this.view = 'create-item'
    this.activeTagId = null
    this.draft = { label: '', link: '' }
  }

  // ---------- draft update ----------
  setDraftLabel(v: string) {
    this.draft.label = v
    this.commitDraft()
  }

  setDraftLink(v: string) {
    this.draft.link = v
    this.commitDraft()
  }

  // ---------- auto create/update ----------
  private commitDraft() {
    const hasAny = this.draft.label.trim() || this.draft.link.trim()

    if (!hasAny) return

    // CREATE
    if (this.view === 'create-item') {
      if (!this.activeTagId) {
        const id = crypto.randomUUID()
        this.tags.push({ id, ...this.draft })
        this.activeTagId = id
        this.scheduleSync('items')
        return
      }

      const tag = this.activeTag
      if (tag) {
        Object.assign(tag, this.draft)
        this.scheduleSync('items')
      }
    }

    // EDIT
    if (this.view === 'edit-item') {
      const tag = this.activeTag
      if (tag) {
        Object.assign(tag, this.draft)
        this.scheduleSync('items')
      }
    }
  }

  openPanelMenu() {
    this.isOpenPanelMenu = true
  }

  closePanelMenu() {
    this.isOpenPanelMenu = false
  }

  showStylesPanel() {
    this.navDir = 1
    this.view = 'styles'
    this.activeTagId = null
  }

  removeById(id: string) {
    this.tags = this.tags.filter((t) => t.id !== id)
    this.scheduleSync('items')
  }

  back() {
    this.navDir = -1
    this.view = 'main'
    this.activeTagId = null
    this.draft = { label: '', link: '' }
  }
}

export const taglineStore = new TaglineStore()
