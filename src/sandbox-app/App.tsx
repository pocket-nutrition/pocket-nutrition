import { useState } from 'react'
import '../styles/tailwind-tools.css'
import { MealBuilder } from './components/meal-builder/MealBuilder'
import { NutritionResults } from './components/results/NutritionResults'
import { useNutrition } from './hooks/useNutrition'
import type { MealIngredient } from './components/ingredient-card/IngredientCard'
import type { FoodItemRequest } from './types/api'

type AppState = 'building' | 'results'

export default function App() {
  const [screen, setScreen] = useState<AppState>('building')
  const [ingredients, setIngredients] = useState<MealIngredient[]>([])
  const { results, loading, error, predict, reset } = useNutrition()

  async function handleSubmit() {
    const items: FoodItemRequest[] = ingredients.map((ing) => ({
      name: ing.label,
      quantity: ing.quantity,
      unit: ing.unit,
      cookingMethod: ing.cookingMethod,
      measuredState: ing.measuredState,
      ingredientId: ing.ingredientId,
    }))
    await predict(items)
    setScreen('results')
  }

  function handleEdit() {
    setScreen('building')
  }

  function handleReset() {
    setIngredients([])
    reset()
    setScreen('building')
  }

  return (
    <div className="pn-calculator">
      <main className="max-w-lg mx-auto px-4 max-[600px]:px-(--site-gutter-phone) pt-(--site-top) pb-(--site-bottom)">
        <h1 className="pn-title">Calculator</h1>
        <p className="pn-lead">
          Add what you ate, set each portion and how it was cooked, and get its nutrition.
        </p>

        {/* ── Meal builder ────────────────────────────────────── */}
        {screen === 'building' && (
          <>
            <h2 className="font-sans text-base font-semibold text-ink mb-3">Build your meal</h2>
            <MealBuilder
              ingredients={ingredients}
              onChange={setIngredients}
              onSubmit={handleSubmit}
              loading={loading}
            />
          </>
        )}

        {/* ── Results ─────────────────────────────────────────── */}
        {screen === 'results' && (
          <>
            {loading && (
              <div className="flex items-center gap-3 bg-card border border-line rounded-card p-6 text-ink-soft text-sm">
                <svg className="w-5 h-5 animate-spin text-emphasis" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                </svg>
                Analyzing…
              </div>
            )}

            {error && !loading && (
              <div className="pn-notice pn-notice-bad">
                Error: {error}
                <button onClick={handleReset} className="pn-notice-link ml-3 text-xs">Retry</button>
              </div>
            )}

            {results && !loading && (
              <>
                <NutritionResults results={results} ingredients={ingredients} onClose={handleEdit} />
                <div className="mt-6 text-center">
                  <button
                    onClick={handleReset}
                    className="px-6 py-3 bg-action hover:bg-action-hover text-on-action text-sm font-semibold rounded-capsule transition-colors"
                  >
                    Calculate another meal
                  </button>
                </div>
              </>
            )}
          </>
        )}

      </main>
    </div>
  )
}
