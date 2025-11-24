import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useRecipesState } from '../state';
import { Recipe } from '../types';

const RecipesScreen: React.FC = () => {
  const { recipes } = useRecipesState();

  const renderRecipe = ({ item }: { item: Recipe }) => (
    <TouchableOpacity style={styles.recipeCard}>
      <Text style={styles.recipeName}>{item.name}</Text>
      <Text style={styles.recipeDescription}>{item.description}</Text>
      
      <View style={styles.timeContainer}>
        <Text style={styles.timeText}>🥄 Prep: {item.prepTime} min</Text>
        <Text style={styles.timeText}>🔥 Cook: {item.cookTime} min</Text>
      </View>

      <View style={styles.ingredientsContainer}>
        <Text style={styles.ingredientsLabel}>Ingredients:</Text>
        <Text style={styles.ingredientsList}>
          {item.ingredients.join(', ')}
        </Text>
      </View>

      <View style={styles.instructionsContainer}>
        <Text style={styles.instructionsLabel}>Instructions:</Text>
        {item.instructions.map((instruction, index) => (
          <Text key={index} style={styles.instructionItem}>
            {index + 1}. {instruction}
          </Text>
        ))}
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>📖 Recipes</Text>
        <Text style={styles.subtitle}>{recipes.length} recipes</Text>
      </View>

      <FlatList
        data={recipes}
        keyExtractor={(item) => item.id}
        renderItem={renderRecipe}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No recipes yet!</Text>
            <Text style={styles.emptySubtext}>Add some recipes to get started</Text>
          </View>
        }
      />

      <TouchableOpacity style={styles.addButton}>
        <Text style={styles.addButtonText}>+ Add Recipe</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#9C27B0',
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
  recipeName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  recipeDescription: {
    fontSize: 14,
    color: '#666',
    marginTop: 8,
  },
  timeContainer: {
    flexDirection: 'row',
    marginTop: 10,
    gap: 20,
  },
  timeText: {
    fontSize: 12,
    color: '#999',
  },
  ingredientsContainer: {
    marginTop: 15,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  ingredientsLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  ingredientsList: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  instructionsContainer: {
    marginTop: 15,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  instructionsLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  instructionItem: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
    lineHeight: 20,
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
  },
  addButton: {
    backgroundColor: '#9C27B0',
    margin: 15,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  addButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
  },
});

export default RecipesScreen;
