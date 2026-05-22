import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export const MyOrdersScreen = ({ navigation }: any) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Order Logs</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.illustrationWrapper}>
          <Ionicons name="archive-outline" size={80} color="#FF6C44" />
        </View>
        <Text style={styles.title}>Your Order Archives</Text>
        <Text style={styles.subtitle}>
          All past transactions and receipt copies are securely preserved. Select any record to see details.
        </Text>
        
        {/* Mock Entries */}
        <View style={styles.card}>
          <View style={styles.cardRow}>
            <Text style={styles.orderId}>#ORD-5401</Text>
            <Text style={styles.orderPrice}>$66.45</Text>
          </View>
          <Text style={styles.detailsText}>Sakura Sushi Bar • 2 items • Delivered</Text>
          <Text style={styles.dateText}>21 May 2026, 02:40 PM</Text>
        </View>

        <View style={styles.card}>
          <View style={styles.cardRow}>
            <Text style={styles.orderId}>#ORD-1092</Text>
            <Text style={styles.orderPrice}>$22.84</Text>
          </View>
          <Text style={styles.detailsText}>Gourmet Burger Craft • 1 item • Delivered</Text>
          <Text style={styles.dateText}>15 May 2026, 08:15 PM</Text>
        </View>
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
  content: {
    padding: 24,
    alignItems: 'center',
  },
  illustrationWrapper: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#FF6C4410',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    marginTop: 20,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 8,
  },
  subtitle: {
    color: '#64748B',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 32,
  },
  card: {
    width: '100%',
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#334155',
    marginBottom: 16,
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  orderId: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  orderPrice: {
    color: '#FF6C44',
    fontSize: 15,
    fontWeight: '800',
  },
  detailsText: {
    color: '#94A3B8',
    fontSize: 13,
    marginBottom: 4,
  },
  dateText: {
    color: '#64748B',
    fontSize: 11,
  },
});
