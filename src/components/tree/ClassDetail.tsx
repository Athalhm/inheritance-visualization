import { Play } from 'lucide-react'
import { useState } from 'react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import {
  callMethod,
  createInstance,
  getChain,
  getConcreteDescendants,
  getFields,
  getMethods,
  getParent,
  isAbstract,
  namaKode,
} from '@/lib/inheritance'
import { cn } from '@/lib/utils'
import type { AnyClass } from '@/models'

import { STATUS_INFO } from './status'

interface ClassDetailProps {
  C: AnyClass
  classes: readonly AnyClass[]
  onSelect: (C: AnyClass) => void
  className?: string
}

function formatValue(value: unknown): string {
  return typeof value === 'string' ? `"${value}"` : String(value)
}

/** Panel detail. Pasang `key` per class agar state (objek & output) di-reset saat class berganti. */
export function ClassDetail({ C, classes, onSelect, className }: ClassDetailProps) {
  const abstract = isAbstract(C)
  const parent = getParent(C)
  const chain = getChain(C)
  const fields = getFields(C)
  const methods = getMethods(C)
  const [instance] = useState(() => createInstance(C))
  const [output, setOutput] = useState<Record<string, string>>({})

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex flex-wrap items-center gap-2 text-xl">
          {C.meta.nama}
          <Badge variant={abstract ? 'outline' : 'default'} className={cn(abstract && 'border-dashed')}>
            {abstract ? 'abstract class' : 'class konkret'}
          </Badge>
        </CardTitle>
        <CardDescription>{C.meta.deskripsi}</CardDescription>
      </CardHeader>

      <CardContent className="space-y-5">
        <code className="block rounded-md bg-muted px-3 py-2 font-mono text-xs">
          {abstract && <span className="text-sky-700">abstract </span>}
          <span className="text-sky-700">class</span> {namaKode(C)}
          {parent && (
            <>
              {' '}
              <span className="text-sky-700">extends</span> {namaKode(parent)}
            </>
          )}
        </code>

        <section>
          <h3 className="mb-2 text-sm font-medium">Rantai pewarisan</h3>
          <ol className="flex flex-wrap items-center gap-1 text-sm">
            {chain.map((k, i) => (
              <li key={k.meta.nama} className="flex items-center gap-1">
                {i > 0 && <span className="text-muted-foreground">›</span>}
                <button
                  type="button"
                  onClick={() => onSelect(k)}
                  className={cn(
                    'rounded px-1.5 py-0.5 hover:bg-muted',
                    k === C ? 'font-semibold' : 'text-muted-foreground',
                    isAbstract(k) && 'italic',
                  )}
                >
                  {k.meta.nama}
                </button>
              </li>
            ))}
          </ol>
        </section>

        <Separator />

        <section>
          <h3 className="mb-2 text-sm font-medium">Properti</h3>
          <table className="w-full text-sm">
            <tbody>
              {fields.map((f) => (
                <tr key={f.name} className="border-b last:border-b-0">
                  <td className="py-1.5 pr-2 font-mono text-xs">{f.name}</td>
                  <td className="py-1.5 pr-2">
                    {f.definedIn === C ? (
                      <Badge className={STATUS_INFO.baru.className}>baru</Badge>
                    ) : (
                      <Badge variant="secondary">dari {f.definedIn.meta.nama}</Badge>
                    )}
                  </td>
                  {instance && (
                    <td className="py-1.5 text-right font-mono text-xs text-muted-foreground">
                      {formatValue(instance[f.name])}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <Separator />

        <section>
          <h3 className="mb-2 text-sm font-medium">Method</h3>
          <ul className="space-y-1.5">
            {methods.map((m) => {
              const status = STATUS_INFO[m.status]
              const asal = m.status === 'warisan' || m.status === 'abstract' ? ` dari ${m.definedIn.meta.nama}` : ''
              return (
                <li key={m.name}>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs">{m.name}()</span>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Badge tabIndex={0} variant="outline" className={cn('cursor-help', status.className)}>
                          {status.label}
                          {asal}
                        </Badge>
                      </TooltipTrigger>
                      <TooltipContent side="top">
                        {status.penjelasan}{' '}
                        {m.definedIn === C
                          ? `Ditulis di class ${C.meta.nama}.`
                          : m.status === 'abstract'
                            ? `Dideklarasikan di class ${m.definedIn.meta.nama}.`
                            : `Isinya diambil dari class ${m.definedIn.meta.nama}.`}
                      </TooltipContent>
                    </Tooltip>
                    {instance && m.status !== 'abstract' && (
                      <Button
                        size="xs"
                        variant="outline"
                        className="ml-auto"
                        onClick={() => setOutput((prev) => ({ ...prev, [m.name]: callMethod(instance, m.name) }))}
                      >
                        <Play /> Panggil
                      </Button>
                    )}
                  </div>
                  {output[m.name] && (
                    <p className="mt-1 rounded-md bg-muted px-2 py-1 font-mono text-xs">→ {output[m.name]}</p>
                  )}
                </li>
              )
            })}
          </ul>
        </section>

        {abstract && <AbstractNote C={C} classes={classes} onSelect={onSelect} />}
      </CardContent>
    </Card>
  )
}

function AbstractNote({ C, classes, onSelect }: Omit<ClassDetailProps, 'className'>) {
  const concrete = getConcreteDescendants(C, classes)
  return (
    <div className="rounded-lg border border-dashed p-3 text-sm">
      <p className="text-muted-foreground">
        Class abstract tidak bisa dibuat objeknya (<code className="font-mono text-xs">new {namaKode(C)}()</code> akan
        error). Pilih turunan konkret untuk mencoba method-nya:
      </p>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {concrete.map((k) => (
          <Button key={k.meta.nama} size="xs" variant="secondary" onClick={() => onSelect(k)}>
            {k.meta.nama}
          </Button>
        ))}
      </div>
    </div>
  )
}
