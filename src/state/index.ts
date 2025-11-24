import { useState, useCallback } from 'react';
import { PantryItem, Recipe } from '../types';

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
      id: Date.now().toString(),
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
      id: Date.now().toString(),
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
  const availableIngredients = pantryItems.map(item => 
    item.name.toLowerCase()
  );

  return recipes.filter(recipe => {
    const requiredIngredients = recipe.ingredients.map(ing => ing.toLowerCase());
    return requiredIngredients.every(ingredient =>
      availableIngredients.some(available => 
        available.includes(ingredient) || ingredient.includes(available)
      )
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
  const availableIngredients = pantryItems.map(item => 
    item.name.toLowerCase()
  );

  return recipes.map(recipe => {
    const requiredIngredients = recipe.ingredients.map(ing => ing.toLowerCase());
    const matchedIngredients = requiredIngredients.filter(ingredient =>
      availableIngredients.some(available => 
        available.includes(ingredient) || ingredient.includes(available)
      )
    );
    
    const missingIngredients = recipe.ingredients.filter(ing => 
      !availableIngredients.some(available => 
        available.includes(ing.toLowerCase()) || ing.toLowerCase().includes(available)
      )
    );

    return {
      recipe,
      matchPercentage: Math.round((matchedIngredients.length / requiredIngredients.length) * 100),
      missingIngredients,
    };
  }).sort((a, b) => b.matchPercentage - a.matchPercentage);
};
