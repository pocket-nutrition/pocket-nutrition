import type { MealIngredient } from '../ingredient-card/IngredientCard'
import type { NutritionalProfileResponse } from '../../types/api'
import { minimumText, nutrientSum, UNKNOWN } from '../../lib/nutrientSum'

// One colour per ingredient, in the order of the meal. The design system has no chart series:
// the first four are the two greens and the two carrots, the next four are the darkest roles left.
const INGREDIENT_COLORS = [
  'var(--action)', 'var(--ok)', 'var(--accent)', 'var(--accent-text)',
  'var(--on-sea)', 'var(--warn)', 'var(--on-plum)', 'var(--text-soft)',
]

interface NutrientRow {
  key: keyof NutritionalProfileResponse
  label: string
  unit: string
}

const NUTRIENT_ROWS: NutrientRow[] = [
  { key: 'energyKcal',      label: 'Energy',        unit: 'kcal' },
  { key: 'proteinG',        label: 'Protein',       unit: 'g'    },
  { key: 'carbohydratesG',  label: 'Carbohydrates', unit: 'g'    },
  { key: 'fatG',            label: 'Fat',           unit: 'g'    },
  { key: 'fiberG',          label: 'Fiber',         unit: 'g'    },
]

interface NutritionPreviewProps {
  ingredients: MealIngredient[]
  nutrition: NutritionalProfileResponse[] | null
  loading: boolean
  hoveredId: string | null
}

export function NutritionPreview({ ingredients, nutrition, loading, hoveredId }: NutritionPreviewProps) {
  if (ingredients.length === 0) return null

  const hasData = nutrition && nutrition.length > 0

  return (
    <div className="mt-2 bg-card border border-line rounded-card p-4">
      <div className="flex items-center justify-between mb-3">
        <p className="text-xs font-semibold text-ink-soft uppercase tracking-wide">Nutrition preview</p>
        {loading && (
          <svg className="w-3.5 h-3.5 animate-spin text-emphasis" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
          </svg>
        )}
      </div>

      {!hasData ? (
        <div className="space-y-2.5">
          {NUTRIENT_ROWS.map((row) => (
            <div key={row.key} className="flex items-center gap-2">
              <span className="w-24 text-xs text-ink-faint shrink-0">{row.label}</span>
              <div className="pn-bar flex-1 animate-pulse" />
            </div>
          ))}
        </div>
      ) : (
        <>
          <div className="space-y-2.5 mb-4">
            {NUTRIENT_ROWS.map((row) => {
              const sum = nutrientSum(nutrition.map((n) => {
                const v = n[row.key]
                return n.available && typeof v === 'number' ? v : null
              }))
              const total = sum.total ?? 0

              return (
                <div key={row.key} className="flex items-center gap-2">
                  <span className="w-24 text-xs text-ink-soft shrink-0">{row.label}</span>
                  <div className="pn-bar flex-1">
                    {nutrition.map((n, idx) => {
                      const v = typeof n[row.key] === 'number' ? (n[row.key] as number) : 0
                      if (!n.available || v <= 0 || total === 0) return null
                      const pct = (v / total) * 100
                      const color = INGREDIENT_COLORS[idx % INGREDIENT_COLORS.length]
                      const ing = ingredients[idx]
                      const dimmed = hoveredId !== null && ing && hoveredId !== ing.id
                      return (
                        <div
                          key={idx}
                          className="pn-bar-seg"
                          style={{
                            // The share of the track left once the gaps between segments are taken.
                            flex: `${pct} 1 0%`,
                            backgroundColor: color,
                            opacity: dimmed ? 0.15 : 1,
                            transition: 'opacity var(--duration-fast)',
                          }}
                        />
                      )
                    })}
                  </div>
                  <span className="pn-value w-20 whitespace-nowrap text-right text-xs shrink-0">
                    {sum.total === null ? UNKNOWN : minimumText(`${total % 1 === 0 ? total : total.toFixed(1)} ${row.unit}`, sum.minimum)}
                  </span>
                </div>
              )
            })}
          </div>

          {/* Legend */}
          <div className="flex flex-wrap gap-x-3 gap-y-1.5">
            {ingredients.map((ing, idx) => {
              const color = INGREDIENT_COLORS[idx % INGREDIENT_COLORS.length]
              const dimmed = hoveredId !== null && hoveredId !== ing.id
              return (
                <div
                  key={ing.id}
                  className="flex items-center gap-1.5"
                  style={{ opacity: dimmed ? 0.3 : 1, transition: 'opacity var(--duration-fast)' }}
                >
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: color }}
                  />
                  <span className="text-xs text-ink-soft truncate max-w-24">{ing.label}</span>
                </div>
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}
