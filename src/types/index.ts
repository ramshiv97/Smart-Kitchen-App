// Pantry item type
export interface PantryItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  expiryDate?: string;
}

// Recipe type
export interface Recipe {
  id: string;
  name: string;
  description: string;
  ingredients: string[];
  instructions: string[];
  prepTime: number; // in minutes
  cookTime: number; // in minutes
}

// Navigation types
export type RootTabParamList = {
  Home: undefined;
  Pantry: undefined;
  CookNow: undefined;
  Recipes: undefined;
};
