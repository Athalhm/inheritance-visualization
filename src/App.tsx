import { useRef, useState } from 'react'

import { BackButton } from '@/components/landing/BackButton'
import { DomainPanel, type PanelState } from '@/components/landing/DomainPanel'
import { SceneLayer } from '@/components/scene/SceneLayer'
import { ExploreSection } from '@/components/tree/ExploreSection'
import { TooltipProvider } from '@/components/ui/tooltip'
import { DOMAINS, getDomain, type AnyClass, type DomainId } from '@/models'

/** Scroll halus ke atas dan tunggu sampai selesai. */
function scrollToTop(): Promise<void> {
  return new Promise((resolve) => {
    if (window.scrollY === 0) return resolve()
    const done = () => {
      window.removeEventListener('scrollend', done)
      clearTimeout(timer)
      resolve()
    }
    const timer = setTimeout(done, 1000)
    window.addEventListener('scrollend', done)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  })
}

function App() {
  const [focusedId, setFocusedId] = useState<DomainId | null>(null)
  const [selected, setSelected] = useState<AnyClass | null>(null)
  const [hoveredId, setHoveredId] = useState<DomainId | null>(null)
  const hewanPanel = useRef<HTMLDivElement>(null)
  const kendaraanPanel = useRef<HTMLDivElement>(null)

  const focused = focusedId ? getDomain(focusedId) : null
  const index = focused ? DOMAINS.indexOf(focused) : -1

  /**
   * Class di JavaScript adalah function. Kalau ditulis `setSelected(Hewan)`, React mengira
   * `Hewan` adalah fungsi updater lalu memanggilnya tanpa `new` (error). Jadi class-nya
   * dibungkus dulu: `setSelected(() => C)`.
   */
  function select(C: AnyClass) {
    setSelected(() => C)
  }

  function open(id: DomainId) {
    setFocusedId(id)
    select(getDomain(id).root)
  }

  async function back() {
    await scrollToTop()
    setFocusedId(null)
    setSelected(null)
  }

  function panelState(id: DomainId): PanelState {
    if (!focusedId) return 'overview'
    return id === focusedId ? 'focused' : 'hidden'
  }

  return (
    <TooltipProvider>
      <div className={focused ? undefined : 'h-svh overflow-hidden'}>
        <section className="relative flex h-svh w-full overflow-hidden bg-black">
          {DOMAINS.map((d) => (
            <DomainPanel
              key={d.id}
              domain={d}
              state={panelState(d.id)}
              selectedClass={d.id === focusedId && selected ? selected.meta.nama : null}
              onSelect={open}
              onHover={setHoveredId}
              ref={d.id === 'hewan' ? hewanPanel : d.id === 'kendaraan' ? kendaraanPanel : undefined}
            />
          ))}
          <SceneLayer
            hewanPanel={hewanPanel}
            hewanHovered={!focusedId && hoveredId === 'hewan'}
            hewanFocused={focusedId === 'hewan'}
            kendaraanPanel={kendaraanPanel}
            kendaraanFocused={focusedId === 'kendaraan'}
          />
        </section>

        {focused && selected && <ExploreSection domain={focused} selected={selected} onSelect={select} />}

        {focused && index > 0 && (
          <BackButton side="left" labels={DOMAINS.slice(0, index).map((d) => d.label)} onClick={back} />
        )}
        {focused && index < DOMAINS.length - 1 && (
          <BackButton side="right" labels={DOMAINS.slice(index + 1).map((d) => d.label)} onClick={back} />
        )}
      </div>
    </TooltipProvider>
  )
}

export default App
