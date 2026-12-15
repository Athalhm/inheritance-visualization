import { Badge } from '@/components/ui/badge'
import { getChain, getChildren, isAbstract } from '@/lib/inheritance'
import { cn } from '@/lib/utils'
import type { AnyClass } from '@/models'

interface InheritanceTreeProps {
  root: AnyClass
  classes: readonly AnyClass[]
  selected: AnyClass
  onSelect: (C: AnyClass) => void
}

/** Diagram pohon dari kiri (class paling atas) ke kanan (class turunan). */
export function InheritanceTree({ root, classes, selected, onSelect }: InheritanceTreeProps) {
  const chain = getChain(selected)
  return <TreeNode C={root} classes={classes} selected={selected} chain={chain} onSelect={onSelect} />
}

interface TreeNodeProps extends InheritanceTreeProps {
  C: AnyClass
  chain: AnyClass[]
}

const LINE = 'border-muted-foreground/30'

function TreeNode({ C, classes, selected, chain, onSelect }: Omit<TreeNodeProps, 'root'>) {
  const children = getChildren(C, classes)
  const abstract = isAbstract(C)
  const isSelected = C === selected
  const inChain = chain.includes(C)

  return (
    <div className="flex items-center">
      <button
        type="button"
        onClick={() => onSelect(C)}
        aria-pressed={isSelected}
        className={cn(
          'flex shrink-0 items-center gap-2 rounded-lg border px-3 py-1.5 text-sm whitespace-nowrap transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
          abstract ? 'border-dashed italic' : 'font-medium',
          isSelected
            ? 'border-primary bg-primary text-primary-foreground'
            : inChain
              ? 'border-primary bg-primary/10'
              : 'bg-card hover:bg-muted',
        )}
      >
        {C.meta.nama}
        {abstract && (
          <Badge variant="outline" className={cn('not-italic', isSelected && 'border-primary-foreground/40 text-primary-foreground')}>
            abstract
          </Badge>
        )}
      </button>

      {children.length > 0 && (
        <>
          <span aria-hidden className={cn('w-5 shrink-0 border-t', LINE)} />
          <div className="flex flex-col">
            {children.map((child, i) => {
              const first = i === 0
              const last = i === children.length - 1
              return (
                <div key={child.meta.nama} className="relative py-1 pl-5">
                  {children.length > 1 && (
                    <span
                      aria-hidden
                      className={cn(
                        'absolute left-0 border-l',
                        LINE,
                        first ? 'top-1/2 bottom-0' : last ? 'top-0 bottom-1/2' : 'inset-y-0',
                      )}
                    />
                  )}
                  <span aria-hidden className={cn('absolute top-1/2 left-0 w-5 border-t', LINE)} />
                  <TreeNode C={child} classes={classes} selected={selected} chain={chain} onSelect={onSelect} />
                </div>
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}
