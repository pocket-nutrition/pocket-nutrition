import type { CookingMethod } from '../types/api'

export interface CookingMeta {
  method: CookingMethod
  label: string
  emoji: string
  dropBg: string
  dropRing: string
}

export const COOKING_META: CookingMeta[] = [
  { method: 'raw',     label: 'Raw',     emoji: '🌿', dropBg: 'bg-cook-raw',     dropRing: 'ring-on-cook-raw/40' },
  { method: 'boiled',  label: 'Boiled',  emoji: '💧', dropBg: 'bg-cook-boiled',  dropRing: 'ring-on-cook-boiled/40' },
  { method: 'steamed', label: 'Steamed', emoji: '♨️', dropBg: 'bg-cook-steamed', dropRing: 'ring-on-cook-steamed/40' },
  { method: 'grilled', label: 'Grilled', emoji: '🔥', dropBg: 'bg-cook-grilled', dropRing: 'ring-on-cook-grilled/40' },
  { method: 'roasted', label: 'Roasted', emoji: '🫕', dropBg: 'bg-cook-roasted', dropRing: 'ring-on-cook-roasted/40' },
  { method: 'fried',   label: 'Fried',   emoji: '🍳', dropBg: 'bg-cook-fried',   dropRing: 'ring-on-cook-fried/40' },
]

export function getCookingMeta(method: CookingMethod): CookingMeta {
  return COOKING_META.find((m) => m.method === method) ?? COOKING_META[0]
}
