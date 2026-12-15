import { ChevronLeft, ChevronRight } from 'lucide-react'

import { cn } from '@/lib/utils'

interface BackButtonProps {
  /** Sisi layar tempat panel lain "bersembunyi". */
  side: 'left' | 'right'
  /** Nama domain yang akan muncul kembali dari sisi ini. */
  labels: string[]
  onClick: () => void
}

export function BackButton({ side, labels, onClick }: BackButtonProps) {
  const Icon = side === 'right' ? ChevronLeft : ChevronRight
  const text = labels.join(' · ')

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Kembali ke semua kategori (${text})`}
      className={cn(
        'group fixed top-1/2 z-50 flex -translate-y-1/2 items-center rounded-full border border-white/20 bg-black/55 p-3 text-white shadow-lg backdrop-blur transition-colors hover:bg-black/75 focus-visible:ring-4 focus-visible:ring-white/40 focus-visible:outline-none',
        side === 'right' ? 'right-4 flex-row-reverse' : 'left-4',
      )}
    >
      <Icon className="size-5" />
      <span className="max-w-0 overflow-hidden text-sm whitespace-nowrap transition-all duration-300 group-hover:max-w-60 group-hover:px-2 group-focus-visible:max-w-60 group-focus-visible:px-2">
        {text}
      </span>
    </button>
  )
}
