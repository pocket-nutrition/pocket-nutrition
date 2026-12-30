import { CATEGORIES } from '../data/examples'

interface Props {
  active: string
  onSelect: (id: string) => void
}

export function CategoryFilter({ active, onSelect }: Props) {
  return (
    <div role="group" aria-label="Filter the examples" className="flex flex-wrap gap-2 mb-8">
      {CATEGORIES.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          aria-pressed={active === id}
          onClick={() => onSelect(id)}
          className="pn-filter"
        >
          {label}
        </button>
      ))}
    </div>
  )
}
