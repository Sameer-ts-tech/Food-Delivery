import React, { useState } from 'react';
import { StyleSheet, View, Text, ScrollView, Image, TouchableOpacity, ActivityIndicator, Modal, Dimensions, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from '../context/CartContext';

const { width, height } = Dimensions.get('window');

export const CartScreen = ({ navigation }: any) => {
  const { cartItems, addToCart, removeFromCart, clearCart, cartTotal, cartCount } = useCart();
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const deliveryFee = cartCount > 0 ? 3.99 : 0.0;
  const serviceFee = cartCount > 0 ? 0.99 : 0.0;
  const grandTotal = cartTotal + deliveryFee + serviceFee;

  const handlePlaceOrder = () => {
    setIsPlacingOrder(true);
    // Simulate order placement API
    setTimeout(() => {
      setIsPlacingOrder(false);
      setShowSuccessModal(true);
    }, 1800);
  };

  const handleSuccessClose = () => {
    setShowSuccessModal(false);
    clearCart();
    // Programmatic Navigation: Go to Orders Tab in the parent navigator
    navigation.navigate('Orders');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Basket</Text>
        <TouchableOpacity onPress={clearCart} disabled={cartCount === 0} style={styles.clearButton}>
          <Text style={[styles.clearText, cartCount === 0 && { color: '#475569' }]}>Clear</Text>
        </TouchableOpacity>
      </View>

      {cartCount === 0 ? (
        <View style={styles.emptyContainer}>
          <View style={styles.emptyIconCircle}>
            <Ionicons name="cart-outline" size={60} color="#FF6C44" />
          </View>
          <Text style={styles.emptyTitle}>Your basket is empty</Text>
          <Text style={styles.emptySubtitle}>Browse our premium selection of top culinary hubs to fill your plate.</Text>
          <TouchableOpacity
            style={styles.browseButton}
            onPress={() => navigation.navigate('Home')}
          >
            <Text style={styles.browseButtonText}>Browse Restaurants</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContainer}>
            {/* Restaurant Info */}
            <View style={styles.restaurantCard}>
              <Ionicons name="restaurant" size={20} color="#FF6C44" />
              <View style={styles.restaurantInfo}>
                <Text style={styles.restaurantName}>{cartItems[0]?.restaurantName}</Text>
                <Text style={styles.restaurantLoc}>Preparing freshly crafted meals</Text>
              </View>
            </View>

            {/* Cart Items List */}
            <Text style={styles.sectionTitle}>Items Ordered</Text>
            {cartItems.map((item) => (
              <View key={item.id} style={styles.cartItem}>
                <Image source={{ uri: item.image }} style={styles.itemImage} />
                <View style={styles.itemDetails}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemPrice}>${(item.price * item.quantity).toFixed(2)}</Text>
                </View>
                
                {/* Quantity Selector */}
                <View style={styles.quantityContainer}>
                  <TouchableOpacity
                    onPress={() => removeFromCart(item.id)}
                    style={styles.qtyBtn}
                  >
                    <Ionicons name="remove" size={16} color="#FFFFFF" />
                  </TouchableOpacity>
                  <Text style={styles.qtyText}>{item.quantity}</Text>
                  <TouchableOpacity
                    onPress={() => addToCart(item)}
                    style={styles.qtyBtn}
                  >
                    <Ionicons name="add" size={16} color="#FFFFFF" />
                  </TouchableOpacity>
                </View>
              </View>
            ))}

            {/* Bill Summary */}
            <Text style={styles.sectionTitle}>Bill Detail</Text>
            <View style={styles.billCard}>
              <View style={styles.billRow}>
                <Text style={styles.billLabel}>Subtotal</Text>
                <Text style={styles.billValue}>${cartTotal.toFixed(2)}</Text>
              </View>
              <View style={styles.billRow}>
                <Text style={styles.billLabel}>Gourmet Delivery Partner Fee</Text>
                <Text style={styles.billValue}>${deliveryFee.toFixed(2)}</Text>
              </View>
              <View style={styles.billRow}>
                <Text style={styles.billLabel}>Platform Service Fee</Text>
                <Text style={styles.billValue}>${serviceFee.toFixed(2)}</Text>
              </View>
              <View style={[styles.billRow, styles.totalRow]}>
                <Text style={styles.totalLabel}>Total Bill</Text>
                <Text style={styles.totalValue}>${grandTotal.toFixed(2)}</Text>
              </View>
            </View>

            {/* Premium Note */}
            <View style={styles.noteCard}>
              <Ionicons name="shield-checkmark" size={20} color="#10B981" />
              <Text style={styles.noteText}>Piping hot delivery guarantee. Your meal will be sealed professionally and delivered with sanitized, clean hands.</Text>
            </View>
          </ScrollView>

          {/* Place Order Footer */}
          <View style={styles.footer}>
            <TouchableOpacity
              activeOpacity={0.85}
              style={styles.placeOrderBtn}
              onPress={handlePlaceOrder}
              disabled={isPlacingOrder}
            >
              {isPlacingOrder ? (
                <ActivityIndicator color="#FFFFFF" size="small" />
              ) : (
                <>
                  <View style={styles.btnPriceContainer}>
                    <Text style={styles.btnPrice}>${grandTotal.toFixed(2)}</Text>
                    <Text style={styles.btnTotalLabel}>GRAND TOTAL</Text>
                  </View>
                  <View style={styles.btnActionContainer}>
                    <Text style={styles.btnActionText}>Place Order</Text>
                    <Ionicons name="chevron-forward" size={18} color="#FFFFFF" />
                  </View>
                </>
              )}
            </TouchableOpacity>
          </View>
        </>
      )}

      {/* Success Modal */}
      <Modal
        visible={showSuccessModal}
        transparent
        animationType="fade"
      >
        <View style={styles.modalBg}>
          <View style={styles.modalContent}>
            <View style={styles.successCircle}>
              <Ionicons name="checkmark-done" size={54} color="#10B981" />
            </View>
            <Text style={styles.modalTitle}>Order Confirmed!</Text>
            <Text style={styles.modalSubtitle}>Your order has been successfully placed with {cartItems[0]?.restaurantName} and will arrive shortly.</Text>
            
            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.modalBtn}
              onPress={handleSuccessClose}
            >
              <Text style={styles.modalBtnText}>Track Order Status</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0E1118',
  },
  header: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#1E293B',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#1E293B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
  },
  clearButton: {
    padding: 6,
  },
  clearText: {
    color: '#FF6C44',
    fontWeight: '700',
    fontSize: 14,
  },
  scrollContainer: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 120,
  },
  restaurantCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FF6C4410',
    borderWidth: 1,
    borderColor: '#FF6C4425',
    padding: 16,
    borderRadius: 16,
    marginBottom: 24,
  },
  restaurantInfo: {
    marginLeft: 12,
  },
  restaurantName: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  restaurantLoc: {
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 2,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 14,
  },
  cartItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#334155',
  },
  itemImage: {
    width: 60,
    height: 60,
    borderRadius: 10,
  },
  itemDetails: {
    flex: 1,
    marginLeft: 12,
    marginRight: 10,
  },
  itemName: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 4,
  },
  itemPrice: {
    color: '#FF6C44',
    fontSize: 13,
    fontWeight: '800',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0F172A',
    borderRadius: 10,
    padding: 4,
    borderWidth: 1,
    borderColor: '#334155',
  },
  qtyBtn: {
    width: 28,
    height: 28,
    borderRadius: 6,
    backgroundColor: '#1E293B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    paddingHorizontal: 10,
  },
  billCard: {
    backgroundColor: '#1E293B',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#334155',
    marginBottom: 20,
  },
  billRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  billLabel: {
    color: '#94A3B8',
    fontSize: 13,
    fontWeight: '500',
  },
  billValue: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: '#334155',
    paddingTop: 14,
    marginTop: 6,
    marginBottom: 0,
  },
  totalLabel: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
  totalValue: {
    color: '#FF6C44',
    fontSize: 18,
    fontWeight: '900',
  },
  noteCard: {
    flexDirection: 'row',
    backgroundColor: '#10B98110',
    borderWidth: 1,
    borderColor: '#10B98125',
    padding: 14,
    borderRadius: 14,
    alignItems: 'flex-start',
  },
  noteText: {
    color: '#10B981',
    fontSize: 12,
    lineHeight: 18,
    marginLeft: 10,
    flex: 1,
    fontWeight: '500',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#0E1118',
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: Platform.OS === 'ios' ? 34 : 20,
    borderTopWidth: 1,
    borderTopColor: '#1E293B',
  },
  placeOrderBtn: {
    backgroundColor: '#FF6C44',
    height: 60,
    borderRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 5,
  },
  btnPriceContainer: {
    alignItems: 'flex-start',
  },
  btnPrice: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '900',
  },
  btnTotalLabel: {
    color: '#FFFFFF80',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1,
  },
  btnActionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  btnActionText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
    marginRight: 6,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  emptyIconCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#FF6C4410',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  emptyTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 10,
  },
  emptySubtitle: {
    color: '#64748B',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 32,
  },
  browseButton: {
    backgroundColor: '#FF6C44',
    paddingHorizontal: 28,
    height: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  browseButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  modalBg: {
    flex: 1,
    backgroundColor: '#000000CC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalContent: {
    backgroundColor: '#1E293B',
    width: width - 48,
    borderRadius: 24,
    padding: 32,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#334155',
  },
  successCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#10B98115',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 10,
  },
  modalSubtitle: {
    color: '#94A3B8',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 28,
  },
  modalBtn: {
    backgroundColor: '#FF6C44',
    width: '100%',
    height: 52,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
