import { roundHalfUp } from './rounding'

/** A sum of one nutrient over several foods, some of which may not know it. */
export interface NutrientSum {
  /** The known values summed, unrounded; null when no food knows the nutrient. */
  total: number | null
  /** Some foods know it and some do not: the real sum is at least `total`. */
  minimum: boolean
}

/** What a screen shows for a value nobody knows. */
export const UNKNOWN = '—'

/**
 * The one rule for a sum of any of the 25 nutrients, the same as in the apps (contracts 3.0.0): exact when
 * every food knows the value, a minimum when one does not, unknown when none does. An unknown is never 0.
 */
export function nutrientSum(values: (number | null)[]): NutrientSum {
  const known = values.filter((v) => v !== null)
  if (known.length === 0 && values.length > 0) return { total: null, minimum: false }
  return { total: known.reduce((s, v) => s + v, 0), minimum: known.length < values.length }
}

/** "≥ 12 g": the text of a sum that is only a minimum; the text alone when it is exact. */
export function minimumText(text: string, minimum: boolean): string {
  return minimum ? `≥\u00a0${text}` : text
}

/** "583 kcal", "≥ 12.4 g" or "—": grams with one decimal, everything else whole. */
export function sumText({ total, minimum }: NutrientSum, unit: string): string {
  if (total === null) return UNKNOWN
  return minimumText(`${unit === 'g' ? total.toFixed(1) : roundHalfUp(total)} ${unit}`, minimum)
}
