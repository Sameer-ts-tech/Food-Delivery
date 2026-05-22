import React from 'react';
import { StyleSheet, View, Text, Image, ScrollView, TouchableOpacity, FlatList, Dimensions, StatusBar, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from '../context/CartContext';
import { MOCK_RESTAURANTS } from './HomeScreen';

const { width } = Dimensions.get('window');

export const RestaurantDetailScreen = ({ route, navigation }: any) => {
  // Read params passed from HomeScreen
  const { id, name, price, rating, image, cuisine, deliveryTime, description } = route.params || {
    id: '1',
    name: 'The Artisan Pizza Co.',
    price: '$12',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500',
    cuisine: 'Italian, Pizza',
    deliveryTime: '15-25 min',
    description: 'Stone-baked artisan pizzas crafted with authentic imported Italian ingredients and fresh hand-pulled mozzarella.',
  };

  const { addToCart, cartItems, cartCount, cartTotal } = useCart();

  // Find the full restaurant object to get the menu
  const restaurant = MOCK_RESTAURANTS.find((r) => r.id === id) || MOCK_RESTAURANTS[0];

  const renderMenuItem = ({ item }: { item: typeof restaurant.menu[0] }) => {
    const cartItem = cartItems.find((ci) => ci.id === item.id);
    const itemQuantity = cartItem ? cartItem.quantity : 0;

    return (
      <View style={styles.menuItemCard}>
        <View style={styles.menuItemInfo}>
          <Text style={styles.menuItemName}>{item.name}</Text>
          <Text style={styles.menuItemDesc} numberOfLines={2}>{item.description}</Text>
          <Text style={styles.menuItemPrice}>${item.price.toFixed(2)}</Text>
        </View>
        <View style={styles.menuItemImageContainer}>
          <Image source={{ uri: item.image }} style={styles.menuItemImage} />
          {itemQuantity > 0 ? (
            <View style={styles.quantityControl}>
              <Text style={styles.quantityText}>{itemQuantity} in Cart</Text>
            </View>
          ) : (
            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.addButton}
              onPress={() => {
                addToCart({
                  id: item.id,
                  name: item.name,
                  price: item.price,
                  image: item.image,
                  restaurantId: id,
                  restaurantName: name,
                });
              }}
            >
              <Ionicons name="add" size={16} color="#FFFFFF" />
              <Text style={styles.addButtonText}>ADD</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      
      {/* Custom Floating In-Screen Header (handles goBack) */}
      <View style={styles.customHeader}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.headerCircleBtn}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={20} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>{name}</Text>
        <TouchableOpacity style={styles.headerCircleBtn} activeOpacity={0.7}>
          <Ionicons name="share-social-outline" size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContainer}>
        {/* Full Banner */}
        <Image source={{ uri: image }} style={styles.bannerImage} />

        <View style={styles.contentCard}>
          {/* Title & Stats */}
          <Text style={styles.title}>{name}</Text>
          <Text style={styles.cuisine}>{cuisine}</Text>

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Ionicons name="star" size={18} color="#FFB03A" />
              <Text style={styles.statValue}>{rating}</Text>
              <Text style={styles.statLabel}>Ratings</Text>
            </View>
            <View style={[styles.statBox, styles.statDivider]}>
              <Ionicons name="time" size={18} color="#FF6C44" />
              <Text style={styles.statValue}>{deliveryTime}</Text>
              <Text style={styles.statLabel}>Delivery</Text>
            </View>
            <View style={styles.statBox}>
              <Ionicons name="wallet" size={18} color="#10B981" />
              <Text style={styles.statValue}>{price}</Text>
              <Text style={styles.statLabel}>Cost Base</Text>
            </View>
          </View>

          {/* Description */}
          <Text style={styles.descTitle}>About</Text>
          <Text style={styles.descText}>{description}</Text>

          {/* Menu Header */}
          <Text style={styles.menuTitle}>Popular Dishes</Text>
          
          <FlatList
            data={restaurant.menu}
            renderItem={renderMenuItem}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            contentContainerStyle={styles.menuList}
          />
        </View>
      </ScrollView>

      {/* Floating Cart Button at the Bottom */}
      {cartCount > 0 && (
        <TouchableOpacity
          activeOpacity={0.9}
          style={styles.cartFloatingButton}
          onPress={() => navigation.navigate('Cart')}
        >
          <View style={styles.cartBadge}>
            <Text style={styles.cartBadgeText}>{cartCount}</Text>
          </View>
          <View style={styles.cartTextWrapper}>
            <Text style={styles.viewCartText}>View Shopping Basket</Text>
            <Text style={styles.cartTotalText}>From {name}</Text>
          </View>
          <Text style={styles.cartFloatingPrice}>${cartTotal.toFixed(2)}</Text>
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0E1118',
  },
  customHeader: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 45 : 20,
    left: 0,
    right: 0,
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    zIndex: 10,
  },
  headerCircleBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#0F172ACC',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#33415550',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
    flex: 1,
    textAlign: 'center',
    marginHorizontal: 12,
    textShadowColor: '#000',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  scrollContainer: {
    paddingBottom: 100,
  },
  bannerImage: {
    width: width,
    height: 240,
  },
  contentCard: {
    backgroundColor: '#0E1118',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    marginTop: -30,
    paddingHorizontal: 24,
    paddingTop: 28,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: '800',
    marginBottom: 6,
  },
  cuisine: {
    color: '#94A3B8',
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 20,
  },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: '#1E293B',
    borderRadius: 20,
    paddingVertical: 16,
    borderWidth: 1,
    borderColor: '#334155',
    marginBottom: 28,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  statDivider: {
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: '#334155',
  },
  statValue: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    marginTop: 6,
  },
  statLabel: {
    color: '#64748B',
    fontSize: 11,
    fontWeight: '600',
    marginTop: 2,
  },
  descTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 8,
  },
  descText: {
    color: '#94A3B8',
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 28,
  },
  menuTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 16,
    borderTopWidth: 1,
    borderTopColor: '#1E293B',
    paddingTop: 24,
  },
  menuList: {
    paddingBottom: 20,
  },
  menuItemCard: {
    flexDirection: 'row',
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#334155',
    alignItems: 'center',
  },
  menuItemInfo: {
    flex: 1,
    marginRight: 16,
  },
  menuItemName: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  menuItemDesc: {
    color: '#64748B',
    fontSize: 12,
    lineHeight: 18,
    marginBottom: 8,
  },
  menuItemPrice: {
    color: '#FF6C44',
    fontSize: 16,
    fontWeight: '800',
  },
  menuItemImageContainer: {
    alignItems: 'center',
    position: 'relative',
  },
  menuItemImage: {
    width: 90,
    height: 90,
    borderRadius: 12,
  },
  addButton: {
    position: 'absolute',
    bottom: -10,
    backgroundColor: '#FF6C44',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
    height: 30,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
    minWidth: 70,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
    marginLeft: 2,
  },
  quantityControl: {
    position: 'absolute',
    bottom: -10,
    backgroundColor: '#10B981',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
    height: 26,
    borderRadius: 13,
    minWidth: 80,
  },
  quantityText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
  },
  cartFloatingButton: {
    position: 'absolute',
    bottom: 24,
    left: 24,
    right: 24,
    backgroundColor: '#FF6C44',
    height: 64,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 8,
  },
  cartBadge: {
    backgroundColor: '#FFFFFF',
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartBadgeText: {
    color: '#FF6C44',
    fontWeight: '800',
    fontSize: 14,
  },
  cartTextWrapper: {
    flex: 1,
    marginLeft: 14,
  },
  viewCartText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
  cartTotalText: {
    color: '#FFFFFFCC',
    fontSize: 11,
    fontWeight: '500',
  },
  cartFloatingPrice: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '900',
  },
});
