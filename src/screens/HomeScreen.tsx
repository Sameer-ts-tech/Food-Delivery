import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, FlatList, Image, ScrollView, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';

export const MOCK_RESTAURANTS = [
  {
    id: '1',
    name: 'The Artisan Pizza Co.',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500',
    price: '$12',
    rating: 4.8,
    cuisine: 'Italian, Pizza',
    deliveryTime: '15-25 min',
    description: 'Stone-baked artisan pizzas crafted with authentic imported Italian ingredients and fresh hand-pulled mozzarella.',
    menu: [
      { id: '101', name: 'Margherita Classica', price: 14.99, description: 'San Marzano tomato base, fresh buffalo mozzarella, fragrant basil, EVOO', image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=150' },
      { id: '102', name: 'Diablo Pepperoni', price: 17.99, description: 'Spicy Calabrian salami, pepperoni, smoked provolone, hot honey drizzle', image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=150' },
      { id: '103', name: 'Truffle Mushroom', price: 19.99, description: 'Wild porcini, wild cremini, black truffle paste, fontina, baby arugula', image: 'https://images.unsplash.com/photo-1604917621956-10dfa7cce2e7?w=150' },
    ]
  },
  {
    id: '2',
    name: 'Gourmet Burger Craft',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500',
    price: '$10',
    rating: 4.6,
    cuisine: 'Burgers, American',
    deliveryTime: '20-30 min',
    description: 'Thick, juicy hand-pressed grass-fed beef patties served on bespoke toasted brioche buns with homemade sauces.',
    menu: [
      { id: '201', name: 'The Signature Craft', price: 13.49, description: '8oz dry-aged beef, sharp cheddar, caramelized onions, house truffle aioli', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=150' },
      { id: '202', name: 'Smokehouse BBQ Bacon', price: 15.99, description: 'Double hickory bacon, smoked gouda, crispy onion rings, rich BBQ glaze', image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=150' },
      { id: '203', name: 'Avocado Crunch Chicken', price: 14.29, description: 'Crispy southern fried chicken breast, avocado smash, spicy slaw', image: 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?w=150' },
    ]
  },
  {
    id: '3',
    name: 'Sakura Sushi Bar',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500',
    price: '$18',
    rating: 4.9,
    cuisine: 'Japanese, Sushi',
    deliveryTime: '25-35 min',
    description: 'Fresh sashimi grade fish sliced meticulously by master chefs, alongside beautiful customized hand rolls.',
    menu: [
      { id: '301', name: 'Premium Sashimi Platter', price: 28.99, description: '12-piece chef curated daily selection of fresh wild bluefin, salmon, yellowtail', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=150' },
      { id: '302', name: 'Dragon Volcano Roll', price: 18.49, description: 'Spicy crab roll topped with charred eel, fresh avocado, spicy sriracha mayo', image: 'https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=150' },
      { id: '303', name: 'Crunchy Spicy Tuna', price: 15.99, description: 'Minced bluefin tuna, cucumber, tempura flakes, custom house sweet soy', image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=150' },
    ]
  },
  {
    id: '4',
    name: 'Sweet Bliss Dessert Parlor',
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=500',
    price: '$5',
    rating: 4.7,
    cuisine: 'Desserts, Bakeries',
    deliveryTime: '10-20 min',
    description: 'Handcrafted premium donuts, elaborate pastries, and gourmet house-churned gelatos that satisfy sweet cravings.',
    menu: [
      { id: '401', name: 'Gourmet Gelato Trio', price: 8.99, description: 'Three scoops of custom slow-churned Sicilian pistachio, dark chocolate fudge, Madagascar vanilla', image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=150' },
      { id: '402', name: 'Warm Lava Cake', price: 10.49, description: 'Decadent molten dark chocolate center cake, served warm with vanilla bean cream', image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=150' },
      { id: '403', name: 'Red Velvet Cronut', price: 6.99, description: 'Flaky hybrid croissant donut filled with light vanilla bean cream cheese mousse', image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=150' },
    ]
  }
];

const CATEGORIES = [
  { id: '1', name: 'All', icon: 'apps-outline' },
  { id: '2', name: 'Pizza', icon: 'pizza-outline' },
  { id: '3', name: 'Burgers', icon: 'hamburger-outline' },
  { id: '4', name: 'Sushi', icon: 'fish-outline' },
  { id: '5', name: 'Desserts', icon: 'ice-cream-outline' },
];

export const HomeScreen = ({ navigation }: any) => {
  const { user } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredRestaurants = MOCK_RESTAURANTS.filter((r) => {
    const matchesSearch = r.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          r.cuisine.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || 
                            r.cuisine.toLowerCase().includes(selectedCategory.toLowerCase()) ||
                            (selectedCategory === 'Burgers' && r.cuisine.includes('Burgers')) ||
                            (selectedCategory === 'Desserts' && r.cuisine.includes('Desserts'));
    return matchesSearch && matchesCategory;
  });

  const renderRestaurantCard = ({ item }: { item: typeof MOCK_RESTAURANTS[0] }) => (
    <TouchableOpacity
      activeOpacity={0.9}
      style={styles.card}
      onPress={() => {
        // Pass params to Restaurant Detail: name and price as requested!
        navigation.navigate('RestaurantDetail', {
          id: item.id,
          name: item.name,
          price: item.price,
          rating: item.rating,
          image: item.image,
          cuisine: item.cuisine,
          deliveryTime: item.deliveryTime,
          description: item.description,
        });
      }}
    >
      <Image source={{ uri: item.image }} style={styles.cardImage} />
      
      {/* Dynamic Rating Badge */}
      <View style={styles.ratingBadge}>
        <Ionicons name="star" size={12} color="#FFB03A" />
        <Text style={styles.ratingText}>{item.rating}</Text>
      </View>

      <View style={styles.cardContent}>
        <Text style={styles.cardTitle}>{item.name}</Text>
        <Text style={styles.cardCuisine}>{item.cuisine}</Text>
        
        <View style={styles.cardFooter}>
          <View style={styles.cardFooterItem}>
            <Ionicons name="time-outline" size={14} color="#64748B" />
            <Text style={styles.cardFooterText}>{item.deliveryTime}</Text>
          </View>
          
          <View style={styles.cardFooterItem}>
            <Ionicons name="cash-outline" size={14} color="#64748B" />
            <Text style={styles.cardFooterText}>Base: {item.price}</Text>
          </View>

          <View style={[styles.cardFooterItem, styles.freeDelivery]}>
            <Text style={styles.freeDeliveryText}>FREE DELIVERY</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0E1118" />
      
      {/* Top Header Section */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerGreet}>DELIVERING TO</Text>
          <View style={styles.addressWrapper}>
            <Ionicons name="location" size={16} color="#FF6C44" />
            <Text style={styles.headerAddress}>104 Baker Street, London</Text>
            <Ionicons name="chevron-down" size={14} color="#FF6C44" style={{ marginLeft: 4 }} />
          </View>
        </View>
        {/* Avatar link */}
        <TouchableOpacity 
          style={styles.avatarButton}
          onPress={() => navigation.navigate('Profile')}
        >
          <Image source={{ uri: user?.avatarUrl || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150' }} style={styles.avatar} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContainer}>
        {/* Banner Section */}
        <View style={styles.promoBanner}>
          <View style={styles.promoTextContainer}>
            <Text style={styles.promoTitle}>Up to 50% OFF</Text>
            <Text style={styles.promoSubtitle}>On your first 3 gourmet orders today</Text>
            <TouchableOpacity style={styles.promoCTA}>
              <Text style={styles.promoCTAText}>Claim Code: FIRST50</Text>
            </TouchableOpacity>
          </View>
          <Ionicons name="gift-outline" size={80} color="#FF6C4418" style={styles.promoBgIcon} />
        </View>

        {/* Search Bar */}
        <View style={styles.searchWrapper}>
          <Ionicons name="search" size={20} color="#64748B" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search restaurants, cuisines..."
            placeholderTextColor="#64748B"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery ? (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={18} color="#64748B" />
            </TouchableOpacity>
          ) : null}
        </View>

        {/* Category Carousel */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Categories</Text>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryContainer}
        >
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.name;
            return (
              <TouchableOpacity
                key={cat.id}
                onPress={() => setSelectedCategory(cat.name)}
                style={[
                  styles.categoryChip,
                  isSelected && styles.categoryChipSelected,
                ]}
              >
                <Ionicons
                  name={cat.icon as any}
                  size={16}
                  color={isSelected ? '#FFFFFF' : '#FF6C44'}
                  style={{ marginRight: 6 }}
                />
                <Text
                  style={[
                    styles.categoryText,
                    isSelected && styles.categoryTextSelected,
                  ]}
                >
                  {cat.name}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Restaurants Feed */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Featured Restaurants</Text>
          <Text style={styles.sectionMore}>See All</Text>
        </View>

        {filteredRestaurants.length === 0 ? (
          <View style={styles.emptyFeed}>
            <Ionicons name="restaurant-outline" size={48} color="#475569" />
            <Text style={styles.emptyText}>No restaurants found matching your selection.</Text>
          </View>
        ) : (
          <FlatList
            data={filteredRestaurants}
            renderItem={renderRestaurantCard}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            contentContainerStyle={styles.listContainer}
          />
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0E1118',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#1E293B',
  },
  headerGreet: {
    color: '#FF6C44',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  addressWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  headerAddress: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    marginLeft: 4,
  },
  avatarButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#FF6C44',
    overflow: 'hidden',
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  scrollContainer: {
    paddingBottom: 40,
  },
  promoBanner: {
    backgroundColor: '#FF6C4410',
    borderWidth: 1,
    borderColor: '#FF6C4425',
    marginHorizontal: 24,
    marginTop: 20,
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    overflow: 'hidden',
    position: 'relative',
  },
  promoTextContainer: {
    flex: 1,
    zIndex: 1,
  },
  promoTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '900',
  },
  promoSubtitle: {
    color: '#94A3B8',
    fontSize: 13,
    marginTop: 4,
    marginBottom: 12,
  },
  promoCTA: {
    backgroundColor: '#FF6C44',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  promoCTAText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  promoBgIcon: {
    position: 'absolute',
    right: -10,
    bottom: -15,
  },
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    marginHorizontal: 24,
    marginTop: 20,
    borderRadius: 14,
    height: 52,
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
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginTop: 24,
    marginBottom: 14,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
  },
  sectionMore: {
    color: '#FF6C44',
    fontWeight: '600',
    fontSize: 14,
  },
  categoryContainer: {
    paddingHorizontal: 20,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: '#334155',
  },
  categoryChipSelected: {
    backgroundColor: '#FF6C44',
    borderColor: '#FF6C44',
  },
  categoryText: {
    color: '#94A3B8',
    fontSize: 14,
    fontWeight: '600',
  },
  categoryTextSelected: {
    color: '#FFFFFF',
  },
  listContainer: {
    paddingHorizontal: 24,
  },
  card: {
    backgroundColor: '#1E293B',
    borderRadius: 18,
    marginBottom: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#334155',
    position: 'relative',
  },
  cardImage: {
    width: '100%',
    height: 160,
  },
  ratingBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0F172ACC',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  ratingText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
    marginLeft: 4,
  },
  cardContent: {
    padding: 16,
  },
  cardTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 4,
  },
  cardCuisine: {
    color: '#94A3B8',
    fontSize: 13,
    marginBottom: 12,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#334155',
    paddingTop: 12,
  },
  cardFooterItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  cardFooterText: {
    color: '#94A3B8',
    fontSize: 12,
    marginLeft: 4,
    fontWeight: '500',
  },
  freeDelivery: {
    backgroundColor: '#10B98115',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginRight: 0,
    marginLeft: 'auto',
  },
  freeDeliveryText: {
    color: '#10B981',
    fontSize: 9,
    fontWeight: '800',
  },
  emptyFeed: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  emptyText: {
    color: '#64748B',
    textAlign: 'center',
    marginTop: 12,
    fontSize: 14,
  },
});
