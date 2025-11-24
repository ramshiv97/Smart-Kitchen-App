import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { StatusBar } from 'expo-status-bar';

const HomeScreen: React.FC = () => {
  return (
    <ScrollView style={styles.container}>
      <StatusBar style="auto" />
      <View style={styles.header}>
        <Text style={styles.title}>🍳 Smart Kitchen</Text>
        <Text style={styles.subtitle}>Your personal kitchen assistant</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Welcome!</Text>
        <Text style={styles.cardText}>
          Smart Kitchen helps you manage your pantry, discover recipes, and cook
          delicious meals with what you have.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Quick Actions</Text>
        <Text style={styles.cardText}>📦 Pantry - Manage your ingredients</Text>
        <Text style={styles.cardText}>🍽️ Cook Now - Find recipes you can make</Text>
        <Text style={styles.cardText}>📖 Recipes - Browse all recipes</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Tips</Text>
        <Text style={styles.cardText}>
          • Add ingredients to your pantry to get personalized recipe suggestions
        </Text>
        <Text style={styles.cardText}>
          • Check "Cook Now" to see what you can make with available ingredients
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#4CAF50',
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
  card: {
    backgroundColor: 'white',
    margin: 15,
    padding: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  cardText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 22,
    marginBottom: 5,
  },
});

export default HomeScreen;
