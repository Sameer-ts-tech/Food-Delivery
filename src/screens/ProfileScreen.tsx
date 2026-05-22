import React, { useState } from 'react';
import {
  StyleSheet, View, Text, TouchableOpacity, Image, SafeAreaView,
  ScrollView, Modal, FlatList, Pressable,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';

// Preset avatar options (Unsplash portrait photos)
const AVATAR_OPTIONS = [
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
  'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=150',
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
  'https://images.unsplash.com/photo-1552058544-f2b08422138a?w=150',
];

export const ProfileScreen = ({ navigation }: any) => {
  const { user, logout, updateUser } = useAuth();
  const [avatarModalVisible, setAvatarModalVisible] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleAvatarSelect = async (url: string) => {
    setSaving(true);
    await updateUser({ avatarUrl: url });
    setSaving(false);
    setAvatarModalVisible(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Profile</Text>
        <TouchableOpacity
          style={styles.drawerTrigger}
          onPress={() => navigation.openDrawer()}
        >
          <Ionicons name="menu" size={24} color="#FF6C44" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContainer}>
        {/* User Card */}
        <View style={styles.profileCard}>
          {/* Tappable Avatar */}
          <TouchableOpacity
            style={styles.avatarContainer}
            onPress={() => setAvatarModalVisible(true)}
            activeOpacity={0.85}
          >
            <Image
              source={{ uri: user?.avatarUrl || AVATAR_OPTIONS[0] }}
              style={styles.avatar}
            />
            <View style={styles.avatarEditBadge}>
              <Ionicons name="camera" size={12} color="#FFFFFF" />
            </View>
          </TouchableOpacity>

          <Text style={styles.tapHint}>Tap avatar to change</Text>
          <Text style={styles.userName}>{user?.name || 'Sarah Jenkins'}</Text>
          <Text style={styles.userEmail}>{user?.email || 'sarah.j@gmail.com'}</Text>

          <View style={styles.badgeRow}>
            <View style={styles.badge}>
              <Ionicons name="ribbon" size={14} color="#FFB03A" />
              <Text style={styles.badgeText}>Gourmet Gold</Text>
            </View>
            <View style={[styles.badge, { backgroundColor: '#10B98115' }]}>
              <Ionicons name="flash" size={14} color="#10B981" />
              <Text style={[styles.badgeText, { color: '#10B981' }]}>12 Orders</Text>
            </View>
          </View>
        </View>

        {/* Drawer access card */}
        <View style={styles.drawerPromptCard}>
          <View style={styles.promptHeader}>
            <Ionicons name="grid-outline" size={24} color="#FF6C44" />
            <Text style={styles.promptTitle}>Control Center</Text>
          </View>
          <Text style={styles.promptDesc}>
            Tap below to open your custom sidebar control panel and explore address books, app configurations, support tickets, and account details.
          </Text>
          <TouchableOpacity
            style={styles.openDrawerBtn}
            onPress={() => navigation.openDrawer()}
            activeOpacity={0.8}
          >
            <Text style={styles.openDrawerText}>Open Control Panel</Text>
            <Ionicons name="open-outline" size={16} color="#FFFFFF" style={{ marginLeft: 6 }} />
          </TouchableOpacity>
        </View>

        {/* Quick Links */}
        <Text style={styles.sectionTitle}>Account Quick Links</Text>
        <View style={styles.linksCard}>
          <TouchableOpacity style={styles.linkItem} onPress={() => navigation.navigate('MyOrders')}>
            <View style={styles.linkIconWrapper}>
              <Ionicons name="receipt-outline" size={20} color="#FFB03A" />
            </View>
            <Text style={styles.linkLabel}>Order History &amp; Invoices</Text>
            <Ionicons name="chevron-forward" size={16} color="#64748B" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.linkItem} onPress={() => navigation.navigate('Settings')}>
            <View style={[styles.linkIconWrapper, { backgroundColor: '#10B98110' }]}>
              <Ionicons name="settings-outline" size={20} color="#10B981" />
            </View>
            <Text style={styles.linkLabel}>App Preferences &amp; Privacy</Text>
            <Ionicons name="chevron-forward" size={16} color="#64748B" />
          </TouchableOpacity>

          <TouchableOpacity style={[styles.linkItem, { borderBottomWidth: 0 }]} onPress={() => navigation.navigate('Help')}>
            <View style={[styles.linkIconWrapper, { backgroundColor: '#3B82F610' }]}>
              <Ionicons name="help-buoy-outline" size={20} color="#3B82F6" />
            </View>
            <Text style={styles.linkLabel}>Contact Live Customer Support</Text>
            <Ionicons name="chevron-forward" size={16} color="#64748B" />
          </TouchableOpacity>
        </View>

        {/* Logout */}
        <TouchableOpacity style={styles.logoutBtn} onPress={logout} activeOpacity={0.8}>
          <Ionicons name="log-out-outline" size={20} color="#EF4444" />
          <Text style={styles.logoutText}>Sign Out Account</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* ── Avatar Picker Modal ── */}
      <Modal
        visible={avatarModalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setAvatarModalVisible(false)}
      >
        <Pressable style={styles.modalOverlay} onPress={() => setAvatarModalVisible(false)}>
          <Pressable style={styles.modalSheet} onPress={() => {}}>
            <View style={styles.sheetHandle} />
            <Text style={styles.sheetTitle}>Choose Your Avatar</Text>
            <Text style={styles.sheetSubtitle}>Select a photo — it saves instantly</Text>

            <FlatList
              data={AVATAR_OPTIONS}
              keyExtractor={(item) => item}
              numColumns={4}
              contentContainerStyle={styles.avatarGrid}
              renderItem={({ item }) => {
                const isSelected = user?.avatarUrl === item;
                return (
                  <TouchableOpacity
                    style={[styles.avatarOption, isSelected && styles.avatarOptionSelected]}
                    onPress={() => handleAvatarSelect(item)}
                    activeOpacity={0.8}
                    disabled={saving}
                  >
                    <Image source={{ uri: item }} style={styles.avatarOptionImage} />
                    {isSelected && (
                      <View style={styles.selectedCheck}>
                        <Ionicons name="checkmark-circle" size={20} color="#FF6C44" />
                      </View>
                    )}
                  </TouchableOpacity>
                );
              }}
            />

            <TouchableOpacity
              style={styles.cancelBtn}
              onPress={() => setAvatarModalVisible(false)}
            >
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0E1118' },
  header: {
    height: 60, flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between', paddingHorizontal: 24,
    borderBottomWidth: 1, borderBottomColor: '#1E293B',
  },
  headerTitle: { color: '#FFFFFF', fontSize: 20, fontWeight: '800' },
  drawerTrigger: {
    width: 40, height: 40, borderRadius: 12, backgroundColor: '#1E293B',
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, borderColor: '#33415550',
  },
  scrollContainer: { padding: 24, paddingBottom: 40 },

  profileCard: {
    backgroundColor: '#1E293B', borderRadius: 24, paddingVertical: 28,
    paddingHorizontal: 20, alignItems: 'center',
    borderWidth: 1, borderColor: '#334155', marginBottom: 24,
  },
  avatarContainer: { position: 'relative', marginBottom: 6 },
  avatar: {
    width: 90, height: 90, borderRadius: 45,
    borderWidth: 3, borderColor: '#FF6C44',
  },
  avatarEditBadge: {
    position: 'absolute', bottom: 0, right: 0,
    width: 26, height: 26, borderRadius: 13,
    backgroundColor: '#FF6C44', alignItems: 'center', justifyContent: 'center',
    borderWidth: 2, borderColor: '#1E293B',
  },
  tapHint: { color: '#64748B', fontSize: 11, fontWeight: '500', marginBottom: 10 },
  userName: { color: '#FFFFFF', fontSize: 20, fontWeight: '800', marginBottom: 4 },
  userEmail: { color: '#94A3B8', fontSize: 13, fontWeight: '500', marginBottom: 16 },
  badgeRow: { flexDirection: 'row' },
  badge: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#FFB03A15', paddingHorizontal: 10,
    paddingVertical: 5, borderRadius: 8, marginHorizontal: 4,
  },
  badgeText: { color: '#FFB03A', fontSize: 11, fontWeight: '700', marginLeft: 4 },

  drawerPromptCard: {
    backgroundColor: '#FF6C4410', borderWidth: 1, borderColor: '#FF6C4425',
    borderRadius: 20, padding: 20, marginBottom: 28,
  },
  promptHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  promptTitle: { color: '#FFFFFF', fontSize: 16, fontWeight: '800', marginLeft: 10 },
  promptDesc: { color: '#94A3B8', fontSize: 13, lineHeight: 20, marginBottom: 16 },
  openDrawerBtn: {
    backgroundColor: '#FF6C44', height: 48, borderRadius: 12,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2, shadowRadius: 4, elevation: 4,
  },
  openDrawerText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },

  sectionTitle: { color: '#FFFFFF', fontSize: 16, fontWeight: '800', marginBottom: 14 },
  linksCard: {
    backgroundColor: '#1E293B', borderRadius: 20, paddingHorizontal: 16,
    borderWidth: 1, borderColor: '#334155', marginBottom: 24,
  },
  linkItem: {
    flexDirection: 'row', alignItems: 'center', paddingVertical: 16,
    borderBottomWidth: 1, borderBottomColor: '#33415530',
  },
  linkIconWrapper: {
    width: 36, height: 36, borderRadius: 8, backgroundColor: '#FFB03A10',
    alignItems: 'center', justifyContent: 'center', marginRight: 14,
  },
  linkLabel: { color: '#FFFFFF', fontSize: 14, fontWeight: '600', flex: 1 },
  logoutBtn: {
    flexDirection: 'row', height: 52, borderRadius: 14,
    backgroundColor: '#EF444410', borderWidth: 1, borderColor: '#EF444425',
    alignItems: 'center', justifyContent: 'center',
  },
  logoutText: { color: '#EF4444', fontSize: 15, fontWeight: '700', marginLeft: 8 },

  modalOverlay: {
    flex: 1, backgroundColor: '#00000080',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: '#131B2E', borderTopLeftRadius: 28, borderTopRightRadius: 28,
    paddingTop: 12, paddingBottom: 36, paddingHorizontal: 20,
  },
  sheetHandle: {
    width: 44, height: 4, borderRadius: 2,
    backgroundColor: '#334155', alignSelf: 'center', marginBottom: 20,
  },
  sheetTitle: { color: '#FFFFFF', fontSize: 18, fontWeight: '800', textAlign: 'center' },
  sheetSubtitle: {
    color: '#64748B', fontSize: 13, textAlign: 'center',
    marginTop: 4, marginBottom: 20,
  },
  avatarGrid: { paddingBottom: 8 },
  avatarOption: {
    flex: 1, margin: 6, aspectRatio: 1,
    borderRadius: 16, overflow: 'hidden',
    borderWidth: 2, borderColor: 'transparent',
  },
  avatarOptionSelected: { borderColor: '#FF6C44' },
  avatarOptionImage: { width: '100%', height: '100%' },
  selectedCheck: {
    position: 'absolute', bottom: 4, right: 4,
    backgroundColor: '#131B2E', borderRadius: 10,
  },
  cancelBtn: {
    marginTop: 12, backgroundColor: '#1E293B', borderRadius: 14,
    height: 48, alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, borderColor: '#334155',
  },
  cancelBtnText: { color: '#94A3B8', fontSize: 15, fontWeight: '700' },
});
