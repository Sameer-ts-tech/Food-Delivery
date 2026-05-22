import React from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const MOCK_ORDERS = [
  {
    id: 'ORD-9821',
    restaurantName: 'The Artisan Pizza Co.',
    date: 'Today, 07:14 PM',
    status: 'In Progress',
    statusStep: 2, // 1: Confirmed, 2: Preparing, 3: Out for Delivery, 4: Delivered
    total: 36.96,
    items: '1x Margherita Classica, 1x Diablo Pepperoni',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=150',
  },
  {
    id: 'ORD-5401',
    restaurantName: 'Sakura Sushi Bar',
    date: '21 May 2026, 02:40 PM',
    status: 'Delivered',
    statusStep: 4,
    total: 66.45,
    items: '2x Dragon Volcano Roll, 1x Crunchy Spicy Tuna',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=150',
  },
];

export const OrdersScreen = ({ navigation }: any) => {
  const activeOrder = MOCK_ORDERS[0];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Orders</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContainer}>
        {/* Active Order Progress Tracker */}
        <Text style={styles.sectionTitle}>Active Order Status</Text>
        <View style={styles.trackerCard}>
          <View style={styles.trackerHeader}>
            <View style={styles.activeIconCircle}>
              <Ionicons name="bicycle" size={24} color="#FF6C44" />
            </View>
            <View style={styles.activeInfo}>
              <Text style={styles.activeRestName}>{activeOrder.restaurantName}</Text>
              <Text style={styles.activeDetails}>{activeOrder.id} • {activeOrder.items}</Text>
            </View>
          </View>

          {/* Graphical Step-by-Step Progress Timeline */}
          <View style={styles.timelineContainer}>
            {/* Step 1: Confirmed */}
            <View style={styles.timelineStep}>
              <View style={[styles.timelineNode, activeOrder.statusStep >= 1 ? styles.nodeCompleted : styles.nodePending]}>
                <Ionicons name="receipt-outline" size={14} color="#FFFFFF" />
              </View>
              <Text style={styles.timelineLabel}>Confirmed</Text>
            </View>

            <View style={[styles.timelineLine, activeOrder.statusStep >= 2 ? styles.lineCompleted : styles.linePending]} />

            {/* Step 2: Preparing */}
            <View style={styles.timelineStep}>
              <View style={[styles.timelineNode, activeOrder.statusStep >= 2 ? styles.nodeCompleted : styles.nodePending]}>
                <Ionicons name="flame-outline" size={14} color="#FFFFFF" />
              </View>
              <Text style={styles.timelineLabel}>Preparing</Text>
            </View>

            <View style={[styles.timelineLine, activeOrder.statusStep >= 3 ? styles.lineCompleted : styles.linePending]} />

            {/* Step 3: En Route */}
            <View style={styles.timelineStep}>
              <View style={[styles.timelineNode, activeOrder.statusStep >= 3 ? styles.nodeCompleted : styles.nodePending]}>
                <Ionicons name="bicycle-outline" size={14} color="#FFFFFF" />
              </View>
              <Text style={styles.timelineLabel}>En Route</Text>
            </View>

            <View style={[styles.timelineLine, activeOrder.statusStep >= 4 ? styles.lineCompleted : styles.linePending]} />

            {/* Step 4: Arrived */}
            <View style={styles.timelineStep}>
              <View style={[styles.timelineNode, activeOrder.statusStep >= 4 ? styles.nodeCompleted : styles.nodePending]}>
                <Ionicons name="home-outline" size={14} color="#FFFFFF" />
              </View>
              <Text style={styles.timelineLabel}>Delivered</Text>
            </View>
          </View>

          {/* Time Estimate */}
          <View style={styles.estimateBox}>
            <Ionicons name="time" size={18} color="#FF6C44" />
            <Text style={styles.estimateText}>Estimated Arrival: <Text style={{ color: '#FFFFFF', fontWeight: '800' }}>15-20 mins</Text></Text>
          </View>
        </View>

        {/* Order History */}
        <Text style={styles.sectionTitle}>Order History</Text>
        {MOCK_ORDERS.map((order) => (
          <TouchableOpacity
            key={order.id}
            activeOpacity={0.8}
            style={styles.historyCard}
            onPress={() => {
              // Standard Programmatic Navigation linking
              navigation.navigate('HomeStack', {
                screen: 'Home'
              });
            }}
          >
            <Image source={{ uri: order.image }} style={styles.historyImage} />
            <View style={styles.historyInfo}>
              <View style={styles.historyHeader}>
                <Text style={styles.historyRest}>{order.restaurantName}</Text>
                <View style={[styles.statusBadge, order.status === 'Delivered' ? styles.statusDelivered : styles.statusProgress]}>
                  <Text style={[styles.statusText, order.status === 'Delivered' ? { color: '#10B981' } : { color: '#FFB03A' }]}>
                    {order.status}
                  </Text>
                </View>
              </View>
              <Text style={styles.historyDetails} numberOfLines={1}>{order.items}</Text>
              <Text style={styles.historyDate}>{order.date} • <Text style={{ color: '#FF6C44', fontWeight: '700' }}>${order.total.toFixed(2)}</Text></Text>
            </View>
          </TouchableOpacity>
        ))}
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
    height: 60,
    justifyContent: 'center',
    paddingHorizontal: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#1E293B',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
  },
  scrollContainer: {
    padding: 24,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 16,
    marginTop: 8,
  },
  trackerCard: {
    backgroundColor: '#1E293B',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: '#334155',
    marginBottom: 28,
  },
  trackerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  activeIconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FF6C4415',
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeInfo: {
    marginLeft: 14,
    flex: 1,
  },
  activeRestName: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  activeDetails: {
    color: '#64748B',
    fontSize: 11,
    marginTop: 2,
    fontWeight: '500',
  },
  timelineContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 6,
    marginBottom: 24,
  },
  timelineStep: {
    alignItems: 'center',
    width: 60,
  },
  timelineNode: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  nodeCompleted: {
    backgroundColor: '#FF6C44',
  },
  nodePending: {
    backgroundColor: '#334155',
  },
  timelineLabel: {
    color: '#94A3B8',
    fontSize: 10,
    fontWeight: '600',
  },
  timelineLine: {
    flex: 1,
    height: 3,
    marginTop: -16, // align with nodes
  },
  lineCompleted: {
    backgroundColor: '#FF6C44',
  },
  linePending: {
    backgroundColor: '#334155',
  },
  estimateBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FF6C4410',
    padding: 12,
    borderRadius: 12,
  },
  estimateText: {
    color: '#94A3B8',
    fontSize: 13,
    marginLeft: 8,
    fontWeight: '500',
  },
  historyCard: {
    flexDirection: 'row',
    backgroundColor: '#1E293B',
    padding: 14,
    borderRadius: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#334155',
    alignItems: 'center',
  },
  historyImage: {
    width: 64,
    height: 64,
    borderRadius: 12,
  },
  historyInfo: {
    flex: 1,
    marginLeft: 14,
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  historyRest: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  statusDelivered: {
    backgroundColor: '#10B98115',
  },
  statusProgress: {
    backgroundColor: '#FFB03A15',
  },
  statusText: {
    fontSize: 10,
    fontWeight: '700',
  },
  historyDetails: {
    color: '#64748B',
    fontSize: 12,
    marginBottom: 6,
  },
  historyDate: {
    color: '#94A3B8',
    fontSize: 11,
    fontWeight: '500',
  },
});
