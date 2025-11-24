import { useState, useCallback } from 'react';
import { PantryItem, Recipe } from '../types';

// Generate a unique ID using timestamp and random string
const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
};

// Helper function to check if ingredient is available in pantry (case-insensitive partial match)
const isIngredientAvailable = (ingredient: string, availableSet: Set<string>): boolean => {
  const lowerIngredient = ingredient.toLowerCase();
  for (const available of availableSet) {
    if (available.includes(lowerIngredient) || lowerIngredient.includes(available)) {
      return true;
    }
  }
  return false;
};

// Initial sample pantry items
const initialPantryItems: PantryItem[] = [
  { id: '1', name: 'Tomatoes', quantity: 5, unit: 'pcs' },
  { id: '2', name: 'Onions', quantity: 3, unit: 'pcs' },
  { id: '3', name: 'Garlic', quantity: 2, unit: 'cloves' },
  { id: '4', name: 'Pasta', quantity: 500, unit: 'g' },
  { id: '5', name: 'Olive Oil', quantity: 1, unit: 'bottle' },
];

// Initial sample recipes
const initialRecipes: Recipe[] = [
  {
    id: '1',
    name: 'Pasta with Tomato Sauce',
    description: 'Simple and delicious pasta with fresh tomato sauce',
    ingredients: ['Pasta', 'Tomatoes', 'Garlic', 'Olive Oil', 'Onions'],
    instructions: [
      'Boil pasta according to package instructions',
      'Sauté garlic and onions in olive oil',
      'Add diced tomatoes and simmer',
      'Mix pasta with sauce and serve',
    ],
    prepTime: 10,
    cookTime: 20,
  },
  {
    id: '2',
    name: 'Garlic Bread',
    description: 'Crispy garlic bread with herbs',
    ingredients: ['Bread', 'Garlic', 'Butter', 'Parsley'],
    instructions: [
      'Mix softened butter with minced garlic',
      'Spread on bread slices',
      'Bake until golden brown',
    ],
    prepTime: 5,
    cookTime: 10,
  },
  {
    id: '3',
    name: 'Tomato Salad',
    description: 'Fresh tomato salad with olive oil dressing',
    ingredients: ['Tomatoes', 'Olive Oil', 'Salt', 'Pepper'],
    instructions: [
      'Slice tomatoes',
      'Drizzle with olive oil',
      'Season with salt and pepper',
    ],
    prepTime: 5,
    cookTime: 0,
  },
];

// Hook for pantry state management
export const usePantryState = () => {
  const [pantryItems, setPantryItems] = useState<PantryItem[]>(initialPantryItems);

  const addPantryItem = useCallback((item: Omit<PantryItem, 'id'>) => {
    const newItem: PantryItem = {
      ...item,
      id: generateId(),
    };
    setPantryItems(prev => [...prev, newItem]);
  }, []);

  const removePantryItem = useCallback((id: string) => {
    setPantryItems(prev => prev.filter(item => item.id !== id));
  }, []);

  const updatePantryItem = useCallback((id: string, updates: Partial<PantryItem>) => {
    setPantryItems(prev =>
      prev.map(item => (item.id === id ? { ...item, ...updates } : item))
    );
  }, []);

  return {
    pantryItems,
    addPantryItem,
    removePantryItem,
    updatePantryItem,
  };
};

// Hook for recipes state management
export const useRecipesState = () => {
  const [recipes, setRecipes] = useState<Recipe[]>(initialRecipes);

  const addRecipe = useCallback((recipe: Omit<Recipe, 'id'>) => {
    const newRecipe: Recipe = {
      ...recipe,
      id: generateId(),
    };
    setRecipes(prev => [...prev, newRecipe]);
  }, []);

  const removeRecipe = useCallback((id: string) => {
    setRecipes(prev => prev.filter(recipe => recipe.id !== id));
  }, []);

  return {
    recipes,
    addRecipe,
    removeRecipe,
  };
};

/**
 * Filters recipes based on available pantry ingredients
 * Returns recipes where all required ingredients are available in the pantry
 */
export const filterRecipesByAvailableIngredients = (
  recipes: Recipe[],
  pantryItems: PantryItem[]
): Recipe[] => {
  const availableSet = new Set(pantryItems.map(item => item.name.toLowerCase()));

  return recipes.filter(recipe => {
    return recipe.ingredients.every(ingredient => 
      isIngredientAvailable(ingredient, availableSet)
    );
  });
};

/**
 * Returns recipes that can be partially made with available ingredients
 * along with the percentage of ingredients available
 */
export const getRecipesWithMatchPercentage = (
  recipes: Recipe[],
  pantryItems: PantryItem[]
): { recipe: Recipe; matchPercentage: number; missingIngredients: string[] }[] => {
  const availableSet = new Set(pantryItems.map(item => item.name.toLowerCase()));

  return recipes.map(recipe => {
    const matchedIngredients = recipe.ingredients.filter(ingredient =>
      isIngredientAvailable(ingredient, availableSet)
    );
    
    const missingIngredients = recipe.ingredients.filter(ingredient => 
      !isIngredientAvailable(ingredient, availableSet)
    );

    return {
      recipe,
      matchPercentage: Math.round((matchedIngredients.length / recipe.ingredients.length) * 100),
      missingIngredients,
    };
  }).sort((a, b) => b.matchPercentage - a.matchPercentage);
};
