import { ArrowRight, ChevronDown } from 'lucide-react'
import type { Ref } from 'react'

import { DomainScene } from '@/components/scene/DomainScene'
import { cn } from '@/lib/utils'
import type { Domain, DomainId } from '@/models'

export type PanelState = 'overview' | 'focused' | 'hidden'

const TEMA: Record<DomainId, string> = {
  hewan: 'from-emerald-950 via-emerald-900 to-teal-800',
  kendaraan: 'from-slate-950 via-blue-950 to-sky-900',
  bangunan: 'from-stone-950 via-amber-950 to-orange-900',
}

interface DomainPanelProps {
  domain: Domain
  state: PanelState
  selectedClass: string | null
  onSelect: (id: DomainId) => void
  /** Dipanggil dengan id domain saat kursor/fokus masuk, `null` saat keluar. */
  onHover: (id: DomainId | null) => void
  ref?: Ref<HTMLDivElement>
}

export function DomainPanel({ domain, state, selectedClass, onSelect, onHover, ref }: DomainPanelProps) {
  const overview = state === 'overview'
  const focused = state === 'focused'

  return (
    <div
      ref={ref}
      onPointerEnter={() => onHover(domain.id)}
      onPointerLeave={() => onHover(null)}
      className={cn(
        'group relative min-w-0 basis-0 overflow-hidden bg-linear-to-br text-white transition-[flex-grow] duration-700 ease-in-out',
        TEMA[domain.id],
        state === 'hidden' ? 'grow-0' : 'grow',
        overview && 'border-r border-white/10 last:border-r-0 hover:grow-[1.25]',
      )}
    >
      <DomainScene domain={domain.id} focused={focused} selectedClass={selectedClass} />

      {/* Tampilan awal: seluruh panel bisa diklik. */}
      {overview && (
        <button
          type="button"
          onClick={() => onSelect(domain.id)}
          onFocus={() => onHover(domain.id)}
          onBlur={() => onHover(null)}
          className="absolute inset-0 z-10 flex flex-col justify-end bg-linear-to-t from-black/60 via-transparent to-transparent p-8 text-left outline-none focus-visible:ring-4 focus-visible:ring-white/40 focus-visible:ring-inset"
        >
          <h2 className="text-3xl font-bold tracking-tight whitespace-nowrap md:text-4xl">{domain.label}</h2>
          <p className="mt-1 whitespace-nowrap text-white/70">{domain.deskripsi}</p>
          <span className="mt-4 flex items-center gap-1.5 text-sm whitespace-nowrap text-white/0 transition-colors duration-300 group-hover:text-white/90 group-focus-visible:text-white/90">
            Klik untuk menjelajah <ArrowRight className="size-4" />
          </span>
        </button>
      )}

      {/* Saat dibuka penuh: judul di kiri atas dan petunjuk scroll di bawah. */}
      <div
        className={cn(
          'pointer-events-none absolute inset-0 flex flex-col justify-between p-8 transition-opacity duration-500',
          focused ? 'opacity-100 delay-500' : 'opacity-0',
        )}
      >
        <div>
          <p className="text-sm tracking-widest text-white/60 uppercase">Inheritance Visualization</p>
          <h1 className="text-4xl font-bold tracking-tight whitespace-nowrap md:text-5xl">{domain.label}</h1>
        </div>
        <div className="flex flex-col items-center gap-1 self-center text-sm text-white/70">
          Scroll untuk melihat pohon inheritance
          <ChevronDown className="size-5 animate-bounce" />
        </div>
      </div>
    </div>
  )
}
