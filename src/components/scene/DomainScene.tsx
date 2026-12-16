import type { DomainId } from '@/models'

export interface DomainSceneProps {
  /** Domain yang ditampilkan di panel ini. */
  domain: DomainId
  /** `true` saat panel ini sedang dibuka penuh layar. */
  focused: boolean
  /** Nama class yang sedang dipilih di pohon inheritance (hanya saat `focused`), misalnya "Kucing". */
  selectedClass: string | null
}

/**
 * Isi panel untuk domain yang belum punya visual 3D (Bangunan).
 * Visual Hewan & Kendaraan tidak digambar di sini, tetapi di SceneLayer (di atas semua panel)
 * agar modelnya bisa keluar dari panelnya.
 */
export function DomainScene({ domain, focused, selectedClass }: DomainSceneProps) {
  if (domain === 'hewan' || domain === 'kendaraan') return null
  return (
    <div className="absolute inset-0 grid place-items-center" data-domain={domain} data-focused={focused}>
      <span className="rounded-md border border-dashed border-white/20 px-3 py-1.5 font-mono text-xs text-white/40">
        three.js · {domain}
        {selectedClass && ` · ${selectedClass}`}
      </span>
    </div>
  )
}
