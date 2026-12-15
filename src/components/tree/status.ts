import type { MethodStatus } from '@/lib/inheritance'

export const STATUS_INFO: Record<MethodStatus, { label: string; penjelasan: string; className: string }> = {
  abstract: {
    label: 'abstract',
    penjelasan: 'Baru dideklarasikan tanpa isi; class turunan wajib mengisinya.',
    className: 'border-dashed border-muted-foreground/50 text-muted-foreground',
  },
  implementasi: {
    label: 'implementasi',
    penjelasan: 'Mengisi method abstract milik leluhur.',
    className: 'bg-sky-500/15 text-sky-700',
  },
  override: {
    label: 'override',
    penjelasan: 'Mengganti isi method yang sudah ada di leluhur.',
    className: 'bg-amber-500/15 text-amber-700',
  },
  baru: {
    label: 'baru',
    penjelasan: 'Pertama kali muncul di class ini.',
    className: 'bg-emerald-500/15 text-emerald-700',
  },
  warisan: {
    label: 'warisan',
    penjelasan: 'Dipakai apa adanya dari leluhur.',
    className: 'bg-secondary text-secondary-foreground',
  },
}
