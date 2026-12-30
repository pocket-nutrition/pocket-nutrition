import { useEffect, useId, useRef } from 'react'
import type { MealIngredient } from '../ingredient-card/IngredientCard'
import type { NutritionalProfileResponse } from '../../types/api'
import { portionWeight } from '../../lib/cookingTransforms'
import { roundHalfUp } from '../../lib/rounding'
import { unitLabel } from '../../lib/units'
import { nutrientSum, sumText } from '../../lib/nutrientSum'
import { reportUrl } from '../../lib/reportLink'

interface IngredientInfoPanelProps {
  ingredient: MealIngredient | null
  result: NutritionalProfileResponse
  onClose: () => void
}

/** What is known about one food of the results, and where to report a value that looks wrong. */
export function IngredientInfoPanel({ ingredient, result, onClose }: IngredientInfoPanelProps) {
  const uid = useId()
  const dialogRef = useRef<HTMLDivElement>(null)
  const report = reportUrl(ingredient?.ingredientId)

  // Move focus into the dialog on open and trap Tab within it (WCAG 2.4.3 / 2.1.2).
  useEffect(() => {
    const node = dialogRef.current
    node?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
        return
      }
      if (e.key !== 'Tab' || !node) return
      const focusable = Array.from(
        node.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => !el.hasAttribute('disabled') && el.offsetParent !== null)
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement as HTMLElement | null
      if (e.shiftKey && (active === first || active === node)) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && active === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  const subtitle = `${Math.round(result.confidence * 100)}% · ${result.source} · ${result.cookingMethod} · weighed ${
        result.measuredState === 'raw' ? 'raw' : 'cooked'
      }`

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-scrim p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${uid}-title`}
        tabIndex={-1}
        className="bg-card w-full sm:max-w-md max-h-[90vh] overflow-y-auto rounded-t-card sm:rounded-card p-5 flex flex-col gap-4 outline-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 id={`${uid}-title`} className="font-sans text-base font-semibold text-ink">
              {result.name}
            </h2>
            <p className="text-xs text-ink-faint">{subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="shrink-0 text-ink-faint hover:text-ink text-2xl leading-none"
          >
            ×
          </button>
        </div>

        {/* Current known values */}
        <div className="bg-ground-soft rounded-field p-3 text-xs text-ink-soft grid grid-cols-2 gap-y-1 gap-x-3">
          {ingredient && (
            <>
              <span className="text-ink-faint">Reference weight</span>
              <span>{roundHalfUp(portionWeight(ingredient, 1))} g</span>
              <span className="text-ink-faint">Display unit</span>
              <span>{ingredient.displayUnit}</span>
              <span className="text-ink-faint">Units</span>
              <span>
                {ingredient.servingUnits.length
                  ? ingredient.servingUnits.map((u) => unitLabel(u)).join(', ')
                  : 'none'}
              </span>
            </>
          )}
          {result.available && (
            <>
              <span className="text-ink-faint">Energy</span>
              <span>{sumText(nutrientSum([result.energyKcal]), 'kcal')}</span>
            </>
          )}
        </div>

        {report && (
          <div className="flex flex-col gap-2">
            <p className="text-xs text-ink-soft">Does a value look wrong? Report it on the page of this food.</p>
            <a
              href={report}
              target="_blank"
              rel="noreferrer"
              className="rounded-capsule bg-action hover:bg-action-hover text-on-action text-sm font-medium text-center py-2.5 transition-colors"
            >
              Open the food’s page ↗
            </a>
          </div>
        )}
      </div>
    </div>
  )
}
