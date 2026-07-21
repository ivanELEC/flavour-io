import type { Ingredient } from './Ingredient.ts'

export interface FlavourFamily {
  key: string
  name: string
  colour: string
  description: string
  ingredients: Array<Ingredient>
}
