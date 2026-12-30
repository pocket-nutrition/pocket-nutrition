import { useState, useRef, useEffect } from 'react'
import { useSearch } from '../../hooks/useSearch'
import { unpackRecipe, type AddItem } from '../../lib/addItems'
import { foodGroupIcon, shouldToggleSelection } from '../../lib/suggestions'
import type { IngredientSuggestion } from '../../types/api'

interface FoodSearchProps {
  onAdd: (items: AddItem[]) => void
  existingIngredientIds?: Set<string>
}

// Rows shown before the first "Show more", and how many more each click reveals.
const INITIAL_VISIBLE = 6
const SHOW_MORE_STEP = 6

interface ResultThumbnailProps {
  imageUrl?: string | null
  foodGroup?: string | null
}

/**
 * 56px thumbnail, always filled, so every row keeps an aligned slot.
 *
 * The fallback is now the food-group glyph rather than a neutral cutlery outline, and that ordering
 * matters: Open Food Facts supplies a photo for roughly four fifths of its products while the knowledge
 * base has no image field at all. A row drawing only `imageUrl` therefore gave every packaged product a
 * photograph and every curated ingredient the same grey placeholder — which made the industrial result
 * look more authoritative than the reference one, the opposite of the point.
 *
 * The outline stays as the last resort, for the three food groups deliberately left unmapped (`sauce`,
 * `seaweed`, `other`) and for a photo that fails to load. `other` is what the server assigns every
 * product and every recipe, so that branch is well travelled.
 */
function ResultThumbnail({ imageUrl, foodGroup }: ResultThumbnailProps) {
  const [failed, setFailed] = useState(false)
  const icon = foodGroupIcon(foodGroup)

  if (!imageUrl || failed) {
    return (
      <span className="w-14 h-14 rounded-field bg-ground flex items-center justify-center shrink-0">
        {icon ? (
          <span className="text-2xl" aria-hidden="true">{icon}</span>
        ) : (
          <svg className="w-6 h-6 text-ink-ghost" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 3v18M7 3v6a2 2 0 0 0 2 2h0a2 2 0 0 0 2-2V3M9 11v10M17 3c-1.66 0-3 2.24-3 5s1.34 5 3 5m0 0v8" />
          </svg>
        )}
      </span>
    )
  }

  return (
    <img
      src={imageUrl}
      alt=""
      className="w-14 h-14 rounded-field object-cover shrink-0"
      onError={() => setFailed(true)}
      loading="lazy"
    />
  )
}

export function FoodSearch({ onAdd, existingIngredientIds = new Set() }: FoodSearchProps) {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE)
  const { suggestions, termCount, loading, error } = useSearch(query)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLUListElement>(null)

  useEffect(() => {
    setOpen(query.trim().length > 0)
    setSelectedIds(new Set())
    setVisibleCount(INITIAL_VISIBLE)
  }, [query])

  function closeAndRefocus() {
    setQuery('')
    setOpen(false)
    inputRef.current?.focus()
  }

  function handleToggle(s: IngredientSuggestion) {
    // The branch order was inline arithmetic here until the predicate moved to lib/suggestions, where a
    // test and the two native clients can reach it. Recipes still short-circuit first because they need
    // unpackRecipe rather than a plain add — `shouldToggleSelection` says whether to toggle, not how to
    // add — but the *decision* is now the shared one.
    if (!shouldToggleSelection(termCount, s.productType)) {
      if (s.productType === 'recipe') {
        onAdd(unpackRecipe(s))
        setSelectedIds(new Set())
      } else {
        onAdd([{ suggestion: s }])
      }
      closeAndRefocus()
      return
    }
    setSelectedIds(prev => {
      const next = new Set(prev)
      if (next.has(s.ingredientId)) next.delete(s.ingredientId)
      else next.add(s.ingredientId)
      return next
    })
  }

  function handleConfirm() {
    const selected = suggestions.filter(s => selectedIds.has(s.ingredientId))
    if (selected.length > 0) onAdd(selected.map(s => ({ suggestion: s })))
    setSelectedIds(new Set())
    setQuery('')
    setOpen(false)
    inputRef.current?.focus()
  }

  function handleCancel() {
    setSelectedIds(new Set())
    setOpen(false)
    setQuery('')
    inputRef.current?.focus()
  }

  function handleBlur(e: React.FocusEvent) {
    if (!listRef.current?.contains(e.relatedTarget as Node)) {
      if (selectedIds.size > 0) return
      setOpen(false)
    }
  }

  return (
    <div className="relative">
      {/* While rows are ticked the field keeps the outline and the glow it has under focus: the
          shared block reads both from these two properties. */}
      <div className={`pn-search transition-all ${
        selectedIds.size > 0
          ? '[--pn-search-line:var(--action-hover)] [--pn-search-relief:0_0_0_3px_var(--glow)]'
          : ''
      }`}>
        <svg className="pn-search-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
        </svg>
        <input
          ref={inputRef}
          type="text"
          value={query}
          readOnly={selectedIds.size > 0}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => { if (query.trim().length > 0) setOpen(true) }}
          onBlur={handleBlur}
          placeholder="Add one or more ingredients… (rice chicken apple)"
          // 16 px, above the size of the shared field: under it, iOS zooms the page on focus.
          className={`pn-search-input text-base! transition-opacity ${
            selectedIds.size > 0 ? 'cursor-default select-none opacity-60' : ''
          }`}
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
        />
        {loading && (
          <svg className="w-4 h-4 text-emphasis animate-spin shrink-0" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
          </svg>
        )}
      </div>

      {open && (
        <ul
          ref={listRef}
          className="absolute z-50 mt-1 left-1/2 -translate-x-1/2 min-w-full w-[min(34rem,calc(100vw-2rem))] bg-card border border-line rounded-card shadow-popover overflow-hidden max-h-80 overflow-y-auto"
        >
          {error && (
            <li className="px-4 py-3 text-sm text-bad">{error}</li>
          )}
          {!error && suggestions.length === 0 && !loading && (
            <li className="px-4 py-3 text-sm text-ink-faint">No results</li>
          )}
          {suggestions.slice(0, visibleCount).map((s) => {
            const checked = selectedIds.has(s.ingredientId)
            const isMulti = termCount > 1
            if (s.productType === 'recipe') {
              const components = s.recipeComponents ?? []
              return (
                <li key={s.ingredientId}>
                  <button
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => handleToggle(s)}
                    className="w-full text-left px-4 py-3 transition-colors flex items-center gap-3 group bg-tint hover:bg-ok-soft active:bg-ok-soft border-l-4 border-ok"
                  >
                    <span className="w-14 h-14 rounded-field bg-card border border-line flex items-center justify-center shrink-0 text-2xl">
                      🍲
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className="block text-sm font-semibold text-ink truncate">
                        Recipe: {s.label}
                      </span>
                      <span className="block text-xs text-ink-soft truncate">
                        {components.map((c) => c.ingredient.label).join(', ')}
                      </span>
                    </span>
                    <span className="pn-badge pn-badge-sm">
                      {components.length} ingredients
                    </span>
                  </button>
                </li>
              )
            }
            return (
              <li key={s.ingredientId}>
                <button
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => handleToggle(s)}
                  className={`w-full text-left px-4 py-3 transition-colors flex items-center gap-3 group ${
                    checked ? 'bg-tint' : 'hover:bg-wash active:bg-wash-strong'
                  }`}
                >
                  {isMulti && (
                    <span
                      className={`shrink-0 w-4 h-4 rounded-chip border flex items-center justify-center transition-colors ${
                        checked
                          ? 'bg-action border-action'
                          : 'border-line-strong group-hover:border-action-hover'
                      }`}
                    >
                      {checked && (
                        <svg className="w-2.5 h-2.5 text-on-action" fill="none" viewBox="0 0 10 10" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M1.5 5l2.5 2.5 4.5-4.5" />
                        </svg>
                      )}
                    </span>
                  )}
                  <ResultThumbnail imageUrl={s.imageUrl} foodGroup={s.foodGroup} />
                  <span className="flex-1 min-w-0">
                    <span className={`block text-sm font-medium truncate ${checked ? 'text-action' : 'text-ink'}`}>
                      {s.label}
                    </span>
                    {/* The brand is what tells two products sharing a name apart, and the reason the
                        deduplication key now includes it. Curated ingredients have none, so the line
                        simply does not render for them. */}
                    {s.brand && (
                      <span className="block text-xs text-ink-soft truncate">{s.brand}</span>
                    )}
                  </span>
                  {existingIngredientIds.has(s.ingredientId) && (
                    <span className="pn-badge pn-badge-sm pn-badge-warn">
                      Already added
                    </span>
                  )}
                  {s.productType === 'off_product' && (
                    <span className="pn-badge pn-badge-sm">
                      Product
                    </span>
                  )}
                  {s.productType !== 'off_product' && (
                    <span className={`pn-badge pn-badge-sm uppercase ${s.lang === 'fr' ? 'pn-badge-ok' : ''}`}>{s.lang}</span>
                  )}
                </button>
              </li>
            )
          })}
          {suggestions.length > visibleCount && (
            <li>
              <button
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => setVisibleCount((c) => c + SHOW_MORE_STEP)}
                className="w-full px-4 py-2.5 text-sm font-medium text-action hover:bg-wash active:bg-wash-strong transition-colors flex items-center justify-center gap-1"
              >
                Show more
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </li>
          )}
          {selectedIds.size > 0 && (
            <li className="sticky bottom-0 border-t border-line bg-card px-3 py-2.5 flex gap-2">
              <button
                onMouseDown={(e) => e.preventDefault()}
                onClick={handleCancel}
                className="rounded-capsule border border-line px-3 py-2 text-sm font-medium text-ink-soft hover:bg-wash active:bg-wash-strong transition-colors shrink-0"
              >
                Cancel
              </button>
              <button
                onMouseDown={(e) => e.preventDefault()}
                onClick={handleConfirm}
                className="flex-1 rounded-capsule bg-action py-2 text-sm font-semibold text-on-action hover:bg-action-hover active:bg-action-hover transition-colors"
              >
                Add ({selectedIds.size})
              </button>
            </li>
          )}
        </ul>
      )}
    </div>
  )
}
