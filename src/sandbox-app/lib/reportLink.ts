const FOOD_DATASET_URL = 'https://community.pocketnutrition.org'

/**
 * Where a report about this food is made: its page on the Food Dataset site, which asks for a Vault account.
 * Null for a food with no page there: a packaged product (`off:` id), or a food without an id.
 */
export function reportUrl(ingredientId: string | null | undefined): string | null {
  if (!ingredientId || ingredientId.includes(':')) return null
  return `${FOOD_DATASET_URL}/ui/ingredients/${encodeURIComponent(ingredientId)}`
}
