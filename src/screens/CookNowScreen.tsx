import React, { useMemo } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { usePantryState, useRecipesState, getRecipesWithMatchPercentage } from '../state';
import { Recipe } from '../types';

const CookNowScreen: React.FC = () => {
  const { pantryItems } = usePantryState();
  const { recipes } = useRecipesState();

  const recipesWithMatch = useMemo(
    () => getRecipesWithMatchPercentage(recipes, pantryItems),
    [recipes, pantryItems]
  );

  const canMakeRecipes = recipesWithMatch.filter(r => r.matchPercentage === 100);
  const almostCanMake = recipesWithMatch.filter(
    r => r.matchPercentage >= 50 && r.matchPercentage < 100
  );

  const renderRecipeCard = ({
    item,
  }: {
    item: { recipe: Recipe; matchPercentage: number; missingIngredients: string[] };
  }) => (
    <View style={styles.recipeCard}>
      <View style={styles.recipeHeader}>
        <Text style={styles.recipeName}>{item.recipe.name}</Text>
        <View
          style={[
            styles.matchBadge,
            { backgroundColor: item.matchPercentage === 100 ? '#4CAF50' : '#FF9800' },
          ]}
        >
          <Text style={styles.matchText}>{item.matchPercentage}%</Text>
        </View>
      </View>
      <Text style={styles.recipeDescription}>{item.recipe.description}</Text>
      <Text style={styles.timeText}>
        ⏱️ {item.recipe.prepTime + item.recipe.cookTime} min total
      </Text>
      {item.missingIngredients.length > 0 && (
        <View style={styles.missingContainer}>
          <Text style={styles.missingLabel}>Missing:</Text>
          <Text style={styles.missingItems}>
            {item.missingIngredients.join(', ')}
          </Text>
        </View>
      )}
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🍽️ Cook Now</Text>
        <Text style={styles.subtitle}>Based on your pantry</Text>
      </View>

      <FlatList
        data={[...canMakeRecipes, ...almostCanMake]}
        keyExtractor={(item) => item.recipe.id}
        renderItem={renderRecipeCard}
        contentContainerStyle={styles.listContainer}
        ListHeaderComponent={
          canMakeRecipes.length > 0 ? (
            <Text style={styles.sectionTitle}>
              🎉 You can make {canMakeRecipes.length} recipe(s)!
            </Text>
          ) : null
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No matching recipes found</Text>
            <Text style={styles.emptySubtext}>
              Add more items to your pantry to unlock recipes
            </Text>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#E91E63',
    padding: 30,
    paddingTop: 60,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
  },
  subtitle: {
    fontSize: 16,
    color: 'white',
    marginTop: 5,
    opacity: 0.9,
  },
  listContainer: {
    padding: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 15,
    textAlign: 'center',
  },
  recipeCard: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  recipeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  recipeName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  matchBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
  },
  matchText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  recipeDescription: {
    fontSize: 14,
    color: '#666',
    marginTop: 8,
  },
  timeText: {
    fontSize: 12,
    color: '#999',
    marginTop: 8,
  },
  missingContainer: {
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  missingLabel: {
    fontSize: 12,
    color: '#FF5722',
    fontWeight: 'bold',
  },
  missingItems: {
    fontSize: 12,
    color: '#FF5722',
    marginTop: 4,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingTop: 50,
  },
  emptyText: {
    fontSize: 18,
    color: '#666',
    fontWeight: 'bold',
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
    marginTop: 10,
    textAlign: 'center',
  },
});

export default CookNowScreen;
