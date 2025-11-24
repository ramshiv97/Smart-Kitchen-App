# Smart Kitchen App

A React Native Expo app built with TypeScript that helps you manage your kitchen, track pantry ingredients, and discover recipes you can cook with what you have.

## Features

- **Home Screen**: Welcome dashboard with quick actions and tips
- **Pantry Management**: Track your ingredients, quantities, and expiry dates
- **Cook Now**: Discover recipes based on ingredients you have available
- **Recipe Browser**: Browse all recipes with detailed instructions

## Tech Stack

- React Native with Expo
- TypeScript
- React Navigation (Bottom Tabs)
- React Hooks for State Management

## Project Structure

```
Smart-Kitchen-App/
├── App.tsx                 # Main app entry point
├── src/
│   ├── components/        # Reusable UI components
│   ├── navigation/        # Navigation configuration
│   │   └── AppNavigator.tsx
│   ├── screens/           # Screen components
│   │   ├── HomeScreen.tsx
│   │   ├── PantryScreen.tsx
│   │   ├── CookNowScreen.tsx
│   │   └── RecipesScreen.tsx
│   ├── state/             # State management and business logic
│   │   └── index.ts       # Pantry & recipe state, filter functions
│   └── types/             # TypeScript type definitions
│       └── index.ts
├── assets/                # Images and other assets
├── package.json
└── tsconfig.json
```

## Setup & Installation

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (Mac) or Android Emulator (or Expo Go app on your phone)

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/ramshiv97/Smart-Kitchen-App.git
   cd Smart-Kitchen-App
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Run the app**
   - Press `i` to open in iOS Simulator
   - Press `a` to open in Android Emulator
   - Scan the QR code with Expo Go app on your phone

## Available Scripts

- `npm start` - Start the Expo development server
- `npm run android` - Start on Android emulator
- `npm run ios` - Start on iOS simulator
- `npm run web` - Start in web browser

## Core Functionality

### Pantry State Management

```typescript
const { pantryItems, addPantryItem, removePantryItem, updatePantryItem } = usePantryState();
```

### Recipe State Management

```typescript
const { recipes, addRecipe, removeRecipe } = useRecipesState();
```

### Filter Recipes by Available Ingredients

```typescript
import { filterRecipesByAvailableIngredients } from './src/state';

// Returns recipes where all ingredients are available in pantry
const availableRecipes = filterRecipesByAvailableIngredients(recipes, pantryItems);
```

### Get Recipes with Match Percentage

```typescript
import { getRecipesWithMatchPercentage } from './src/state';

// Returns recipes sorted by how many ingredients you have
const recipesWithMatch = getRecipesWithMatchPercentage(recipes, pantryItems);
// Each item contains: { recipe, matchPercentage, missingIngredients }
```

## Types

### PantryItem
```typescript
interface PantryItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  expiryDate?: string;
}
```

### Recipe
```typescript
interface Recipe {
  id: string;
  name: string;
  description: string;
  ingredients: string[];
  instructions: string[];
  prepTime: number;
  cookTime: number;
}
```

## Future Enhancements

- Add persistent storage (AsyncStorage or database)
- Implement user authentication
- Add grocery list feature
- Integrate with recipe APIs
- Add ingredient barcode scanning
- Implement notifications for expiring items
- Add meal planning feature

## License

MIT License

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
