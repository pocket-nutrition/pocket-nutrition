import { useState } from 'react'
import type { MealIngredient } from '../ingredient-card/IngredientCard'
import type { NutritionalProfileResponse } from '../../types/api'
import { nutrientSum, sumText } from '../../lib/nutrientSum'
import { IngredientInfoPanel } from './IngredientInfoPanel'

interface NutritionResultsProps {
  results: NutritionalProfileResponse[]
  ingredients: MealIngredient[]
  onClose: () => void
}

type ExtraNutrientKey = Extract<
  keyof NutritionalProfileResponse,
  | 'saturatedFatG' | 'monounsaturatedFatG' | 'polyunsaturatedFatG'
  | 'sodiumMg' | 'potassiumMg' | 'calciumMg' | 'ironMg' | 'magnesiumMg'
  | 'phosphorusMg' | 'zincMg' | 'cholesterolMg' | 'waterG' | 'alcoholG'
  | 'vitaminAUg' | 'vitaminCMg' | 'vitaminDUg' | 'vitaminB6Mg' | 'vitaminB12Ug' | 'niacinMg'
>

type NutrientKey =
  | ExtraNutrientKey
  | 'energyKcal' | 'proteinG' | 'fatG' | 'carbohydratesG' | 'fiberG' | 'sugarsG'

// Everything the API returns beyond the always-visible macros (energy/protein/fat/carbs/fiber/sugars).
// Shown only when at least one ingredient actually has a value for it — the source data coverage
// varies a lot between a curated ingredient, an ML prediction and an Open Food Facts product.
const EXTRA_NUTRIENTS: { key: ExtraNutrientKey; label: string; unit: string }[] = [
  { key: 'saturatedFatG', label: 'Saturated fat', unit: 'g' },
  { key: 'monounsaturatedFatG', label: 'Monounsaturated fat', unit: 'g' },
  { key: 'polyunsaturatedFatG', label: 'Polyunsaturated fat', unit: 'g' },
  { key: 'cholesterolMg', label: 'Cholesterol', unit: 'mg' },
  { key: 'sodiumMg', label: 'Sodium', unit: 'mg' },
  { key: 'potassiumMg', label: 'Potassium', unit: 'mg' },
  { key: 'calciumMg', label: 'Calcium', unit: 'mg' },
  { key: 'ironMg', label: 'Iron', unit: 'mg' },
  { key: 'magnesiumMg', label: 'Magnesium', unit: 'mg' },
  { key: 'phosphorusMg', label: 'Phosphorus', unit: 'mg' },
  { key: 'zincMg', label: 'Zinc', unit: 'mg' },
  { key: 'waterG', label: 'Water', unit: 'g' },
  { key: 'vitaminAUg', label: 'Vitamin A', unit: 'µg' },
  { key: 'vitaminCMg', label: 'Vitamin C', unit: 'mg' },
  { key: 'vitaminDUg', label: 'Vitamin D', unit: 'µg' },
  { key: 'vitaminB6Mg', label: 'Vitamin B6', unit: 'mg' },
  { key: 'vitaminB12Ug', label: 'Vitamin B12', unit: 'µg' },
  { key: 'niacinMg', label: 'Niacin (B3)', unit: 'mg' },
  { key: 'alcoholG', label: 'Alcohol', unit: 'g' },
]

function formatAmount(value: number, unit: string) {
  return `${unit === 'g' ? value.toFixed(1) : Math.round(value)} ${unit}`
}

/** The result badge of a confidence. */
function confidenceBadge(c: number) {
  if (c >= 0.8) return 'pn-badge-ok'
  if (c >= 0.6) return 'pn-badge-warn'
  return 'pn-badge-bad'
}

function sourceLabel(s: string) {
  const map: Record<string, string> = {
    cache: 'Cache',
    ml: 'ML',
    off_direct: 'OpenFoodFacts',
    unavailable: 'Unavailable',
  }
  return map[s] ?? s
}

export function NutritionResults({ results, ingredients, onClose }: NutritionResultsProps) {
  // Index of the result whose info/report panel is open (results[i] ↔ ingredients[i]).
  const [panelIndex, setPanelIndex] = useState<number | null>(null)

  const total = (key: NutrientKey, unit: string) =>
    sumText(nutrientSum(results.map((r) => (r.available ? r[key] : null))), unit)
  // An extra nutrient no food knows is left out of the breakdown rather than listed as a dash.
  const totalExtras = EXTRA_NUTRIENTS.filter(({ key }) => results.some((r) => r.available && r[key] !== null))

  return (
    <div className="flex flex-col gap-4">
      {/* Totals banner */}
      <div className="pn-total p-4">
        <p className="pn-total-label text-xs font-semibold uppercase tracking-widest mb-3">Meal total</p>
        <div className="grid grid-cols-2 gap-y-2 gap-x-4">
          <Macro label="Energy" value={total('energyKcal', 'kcal')} large />
          <Macro label="Protein" value={total('proteinG', 'g')} />
          <Macro label="Fat" value={total('fatG', 'g')} />
          <Macro label="Carbohydrates" value={total('carbohydratesG', 'g')} />
        </div>

        <div className="pn-total-label grid grid-cols-2 gap-y-1 gap-x-4 mt-3 pt-3 border-t border-on-band/15 text-xs">
          <span>Fiber: {total('fiberG', 'g')}</span>
          <span>Sugars: {total('sugarsG', 'g')}</span>
        </div>

        {totalExtras.length > 0 && (
          <details className="mt-3 pt-3 border-t border-on-band/15">
            <summary className="pn-total-label text-xs font-medium cursor-pointer list-none flex items-center gap-1">
              Full nutrient breakdown
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </summary>
            <div className="pn-total-label grid grid-cols-2 gap-y-1 gap-x-4 mt-2 text-xs">
              {totalExtras.map(({ key, label, unit }) => (
                <span key={key}>{label}: {total(key, unit)}</span>
              ))}
            </div>
          </details>
        )}
      </div>

      {/* Per-ingredient breakdown */}
      <div className="flex flex-col gap-3">
        {results.map((r, i) => (
          <div key={i} className="bg-card border border-line rounded-card p-4">
            <div className="flex items-start justify-between gap-2 mb-2">
              <span className="text-sm font-semibold text-ink flex-1 leading-snug">{r.name}</span>
              <div className="flex items-center gap-1.5 shrink-0">
                <span className={`pn-badge ${confidenceBadge(r.confidence)}`}>
                  {Math.round(r.confidence * 100)}%
                </span>
                <span className="text-xs text-ink-faint">{sourceLabel(r.source)}</span>
                <button
                  type="button"
                  onClick={() => setPanelIndex(i)}
                  aria-label={`Info and report for ${r.name}`}
                  className="text-ink-ghost hover:text-action transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M12 2a10 10 0 100 20A10 10 0 0012 2z" />
                  </svg>
                </button>
              </div>
            </div>

            {!r.available ? (
              <p className="text-xs text-bad">Data unavailable for this ingredient.</p>
            ) : (
              <div className="grid grid-cols-2 gap-y-1 gap-x-4 text-xs text-ink-soft">
                <span>{sumText(nutrientSum([r.energyKcal]), 'kcal')}</span>
                <span>P: {sumText(nutrientSum([r.proteinG]), 'g')}</span>
                <span>F: {sumText(nutrientSum([r.fatG]), 'g')}</span>
                <span>C: {sumText(nutrientSum([r.carbohydratesG]), 'g')}</span>
                {r.fiberG != null && <span>Fiber: {r.fiberG.toFixed(1)} g</span>}
                {r.sugarsG != null && <span>Sugars: {r.sugarsG.toFixed(1)} g</span>}
              </div>
            )}

            <p className="text-xs text-ink-faint mt-2">
              {r.quantity} {r.unit} · {r.cookingMethod} · weighed {r.measuredState === 'raw' ? 'raw' : 'cooked'}
            </p>

            {r.available && (() => {
              const extras = EXTRA_NUTRIENTS.filter(({ key }) => r[key] != null)
              if (extras.length === 0) return null
              return (
                <details className="mt-2 pt-2 border-t border-line">
                  <summary className="text-xs font-medium text-ink-soft cursor-pointer list-none flex items-center gap-1">
                    More nutrients
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>
                  <div className="grid grid-cols-2 gap-y-1 gap-x-4 mt-2 text-xs text-ink-soft">
                    {extras.map(({ key, label, unit }) => (
                      <span key={key}>{label}: {formatAmount(r[key] as number, unit)}</span>
                    ))}
                  </div>
                </details>
              )
            })()}
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={onClose}
        className="w-full py-3 border border-line rounded-capsule text-sm text-ink-soft hover:bg-wash transition-colors font-medium"
      >
        Edit meal
      </button>

      {panelIndex !== null && results[panelIndex] && (
        <IngredientInfoPanel
          ingredient={ingredients[panelIndex] ?? null}
          result={results[panelIndex]}
          onClose={() => setPanelIndex(null)}
        />
      )}
    </div>
  )
}

function Macro({ label, value, large }: { label: string; value: string; large?: boolean }) {
  return (
    <div>
      <p className="pn-total-label text-xs">{label}</p>
      <p className={`pn-total-value ${large ? 'text-lg' : 'text-sm'}`}>{value}</p>
    </div>
  )
}

