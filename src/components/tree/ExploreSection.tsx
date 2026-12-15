import type { AnyClass, Domain } from '@/models'

import { ClassDetail } from './ClassDetail'
import { InheritanceTree } from './InheritanceTree'
import { STATUS_INFO } from './status'

interface ExploreSectionProps {
  domain: Domain
  selected: AnyClass
  onSelect: (C: AnyClass) => void
}

export function ExploreSection({ domain, selected, onSelect }: ExploreSectionProps) {
  return (
    <section className="min-h-svh bg-background px-6 py-16 text-foreground md:px-24">
      <header className="mx-auto mb-10 max-w-6xl">
        <p className="text-sm tracking-widest text-muted-foreground uppercase">Pohon inheritance</p>
        <h2 className="text-3xl font-bold tracking-tight">{domain.label}</h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Klik sebuah class untuk melihat apa yang diwarisi, ditambahkan, dan di-override. Class bergaris putus-putus
          adalah <em>abstract</em>; rantai pewarisan class yang dipilih ikut disorot.
        </p>
      </header>

      <div className="mx-auto grid max-w-6xl items-start gap-8 lg:grid-cols-[minmax(0,1fr)_400px]">
        <div className="overflow-x-auto rounded-xl border bg-muted/30 p-6">
          <InheritanceTree root={domain.root} classes={domain.classes} selected={selected} onSelect={onSelect} />
        </div>
        <ClassDetail
          key={selected.meta.nama}
          C={selected}
          classes={domain.classes}
          onSelect={onSelect}
          className="lg:sticky lg:top-6"
        />
      </div>

      <dl className="mx-auto mt-10 grid max-w-6xl gap-3 text-sm sm:grid-cols-2 lg:grid-cols-5">
        {Object.values(STATUS_INFO).map((s) => (
          <div key={s.label}>
            <dt>
              <span className={`inline-flex rounded-4xl border border-transparent px-2 py-0.5 text-xs font-medium ${s.className}`}>
                {s.label}
              </span>
            </dt>
            <dd className="mt-1 text-muted-foreground">{s.penjelasan}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
