import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, FlatList, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { MOCK_RESTAURANTS } from './HomeScreen';

export const SearchScreen = ({ navigation }: any) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  const cuisines = ['All', 'Pizza', 'Burgers', 'Sushi', 'Italian', 'Japanese'];

  const filteredRestaurants = MOCK_RESTAURANTS.filter((r) => {
    const matchesSearch = r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          r.cuisine.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = activeFilter === 'All' || r.cuisine.includes(activeFilter);
    return matchesSearch && matchesFilter;
  });

  return (
    <SafeAreaView style={styles.container}>
      {/* Search Header */}
      <View style={styles.header}>
        <View style={styles.searchWrapper}>
          <Ionicons name="search" size={20} color="#64748B" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Type cuisines or dishes..."
            placeholderTextColor="#64748B"
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoFocus
          />
          {searchQuery ? (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={18} color="#64748B" />
            </TouchableOpacity>
          ) : null}
        </View>
      </View>

      {/* Filter Row */}
      <View style={styles.filterRow}>
        {cuisines.map((c) => (
          <TouchableOpacity
            key={c}
            onPress={() => setActiveFilter(c)}
            style={[
              styles.filterChip,
              activeFilter === c && styles.filterChipActive,
            ]}
          >
            <Text style={[
              styles.filterText,
              activeFilter === c && styles.filterTextActive,
            ]}>
              {c}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Results */}
      {filteredRestaurants.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="search-outline" size={48} color="#475569" />
          <Text style={styles.emptyText}>No premium kitchens matched your query.</Text>
        </View>
      ) : (
        <FlatList
          data={filteredRestaurants}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.resultCard}
              onPress={() => {
                navigation.navigate('HomeStack', {
                  screen: 'RestaurantDetail',
                  params: {
                    id: item.id,
                    name: item.name,
                    price: item.price,
                    rating: item.rating,
                    image: item.image,
                    cuisine: item.cuisine,
                    deliveryTime: item.deliveryTime,
                    description: item.description,
                  }
                });
              }}
            >
              <Image source={{ uri: item.image }} style={styles.cardImage} />
              <View style={styles.cardInfo}>
                <Text style={styles.cardName}>{item.name}</Text>
                <Text style={styles.cardCuisine}>{item.cuisine}</Text>
                <View style={styles.cardStats}>
                  <Ionicons name="star" size={14} color="#FFB03A" />
                  <Text style={styles.cardStatText}>{item.rating} • {item.deliveryTime}</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={18} color="#FF6C44" style={styles.arrowIcon} />
            </TouchableOpacity>
          )}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0E1118',
  },
  header: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#1E293B',
  },
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    borderRadius: 14,
    height: 50,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#334155',
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 15,
    fontFamily: 'System',
  },
  filterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#1E293B',
  },
  filterChip: {
    backgroundColor: '#1E293B',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    margin: 4,
    borderWidth: 1,
    borderColor: '#334155',
  },
  filterChipActive: {
    backgroundColor: '#FF6C44',
    borderColor: '#FF6C44',
  },
  filterText: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '600',
  },
  filterTextActive: {
    color: '#FFFFFF',
  },
  listContent: {
    padding: 24,
  },
  resultCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    padding: 12,
    borderRadius: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#334155',
  },
  cardImage: {
    width: 60,
    height: 60,
    borderRadius: 10,
  },
  cardInfo: {
    flex: 1,
    marginLeft: 14,
    justifyContent: 'center',
  },
  cardName: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 2,
  },
  cardCuisine: {
    color: '#94A3B8',
    fontSize: 12,
    marginBottom: 4,
  },
  cardStats: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardStatText: {
    color: '#64748B',
    fontSize: 11,
    fontWeight: '500',
    marginLeft: 4,
  },
  arrowIcon: {
    marginLeft: 8,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  emptyText: {
    color: '#64748B',
    textAlign: 'center',
    marginTop: 12,
    fontSize: 14,
  },
});
