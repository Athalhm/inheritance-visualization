import * as bangunan from './bangunan'
import * as hewan from './hewan'
import * as kendaraan from './kendaraan'
import type { AnyClass, Domain, DomainId } from './types'

export type { AnyClass, ClassMeta, Domain, DomainId } from './types'

/**
 * Ambil semua class dari sebuah modul. Class baru yang di-export dari
 * `hewan/index.ts` (dan seterusnya) otomatis ikut muncul di pohon.
 */
function collectClasses(mod: Record<string, unknown>): AnyClass[] {
  return Object.values(mod).filter(
    (value): value is AnyClass => typeof value === 'function' && Object.hasOwn(value, 'meta'),
  )
}

/** Urutan di array ini = urutan panel dari kiri ke kanan. */
export const DOMAINS: readonly Domain[] = [
  {
    id: 'hewan',
    label: 'Hewan',
    deskripsi: 'Vertebrata dan invertebrata',
    root: hewan.Hewan,
    classes: collectClasses(hewan),
  },
  {
    id: 'kendaraan',
    label: 'Kendaraan',
    deskripsi: 'Darat, air, dan udara',
    root: kendaraan.Kendaraan,
    classes: collectClasses(kendaraan),
  },
  {
    id: 'bangunan',
    label: 'Bangunan',
    deskripsi: 'Hunian, komersial, publik, dan industri',
    root: bangunan.Bangunan,
    classes: collectClasses(bangunan),
  },
]

export function getDomain(id: DomainId): Domain {
  const domain = DOMAINS.find((d) => d.id === id)
  if (!domain) throw new Error(`Domain tidak dikenal: ${id}`)
  return domain
}
