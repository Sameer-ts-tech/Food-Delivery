import React from 'react';
import { StyleSheet, View, Text, Image, TouchableOpacity, ActivityIndicator, Platform, StatusBar } from 'react-native';
import { NavigationContainer, getFocusedRouteNameFromRoute, NavigationIndependentTree } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';

// Context Providers
import { AuthProvider, useAuth } from '../context/AuthContext';
import { CartProvider, useCart } from '../context/CartContext';

// Screens
import { OnboardingScreen } from '../screens/OnboardingScreen';
import { LoginScreen } from '../screens/LoginScreen';
import { RegisterScreen } from '../screens/RegisterScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { RestaurantDetailScreen } from '../screens/RestaurantDetailScreen';
import { CartScreen } from '../screens/CartScreen';
import { SearchScreen } from '../screens/SearchScreen';
import { OrdersScreen } from '../screens/OrdersScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { MyOrdersScreen } from '../screens/MyOrdersScreen';
import { SettingsScreen } from '../screens/SettingsScreen';
import { HelpScreen } from '../screens/HelpScreen';

// Navigators Declarations
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

// --- 1. UNAUTHENTICATED: LOGIN STACK ---
const LoginNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="Onboarding"
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
        animationDuration: 250,
      }}
    >
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
    </Stack.Navigator>
  );
};

// --- 2. RESTAURANT NESTED STACK (Nested inside Home Tab) ---
const RestaurantStackNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        animation: 'slide_from_right',
        animationDuration: 250,
        // Premium Custom Stack Header options as requested
        headerStyle: {
          backgroundColor: '#1E293B', // Beautiful deep header background
        },
        headerTintColor: '#FFFFFF', // Tint color
        headerTitleAlign: 'center',
        headerTitleStyle: {
          fontSize: 16,
        },
        headerBackTitle: 'Back', // Custom back label
        headerBackTitleStyle: {
          fontSize: 14,
        },
      }}
    >
      <Stack.Screen 
        name="Home" 
        component={HomeScreen} 
        options={{ headerShown: false }} // Home screen has its own custom banner header
      />
      <Stack.Screen 
        name="RestaurantDetail" 
        component={RestaurantDetailScreen} 
        options={{
          headerShown: false, // detail screen uses beautiful floating overlay header
        }}
      />
      <Stack.Screen 
        name="Cart" 
        component={CartScreen} 
        options={{
          headerShown: false, // cart screen has custom transaction header
        }}
      />
    </Stack.Navigator>
  );
};

// --- 3. BOTTOM TAB NAVIGATOR ---
const BottomTabNavigator = () => {
  const { cartCount } = useCart();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#FF6C44', // Premium Coral active tint
        tabBarInactiveTintColor: '#94A3B8',
        tabBarShowLabel: true,
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '700',
          marginBottom: 4,
        },
        tabBarStyle: {
          backgroundColor: '#1E293B',
          borderTopColor: '#33415550',
          height: 64,
          paddingTop: 8,
          paddingBottom: 8,
          borderTopWidth: 1,
          elevation: 10,
        },
      })}
    >
      {/* Tab 1: Home (Nests the Restaurant Stack Flow) */}
      <Tab.Screen
        name="HomeStack"
        component={RestaurantStackNavigator}
        options={({ route }) => ({
          tabBarLabel: 'Home',
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons name={focused ? 'restaurant' : 'restaurant-outline'} size={20} color={color} />
          ),
          // HIDE bottom tab bar on RestaurantDetail and Cart screens
          tabBarStyle: ((route) => {
            const routeName = getFocusedRouteNameFromRoute(route) ?? 'Home';
            if (routeName === 'RestaurantDetail' || routeName === 'Cart') {
              return { display: 'none' };
            }
            return {
              backgroundColor: '#1E293B',
              borderTopColor: '#33415550',
              height: 64,
              paddingTop: 8,
              paddingBottom: 8,
              borderTopWidth: 1,
              elevation: 10,
            };
          })(route),
        })}
      />

      {/* Tab 2: Search */}
      <Tab.Screen
        name="Search"
        component={SearchScreen}
        options={{
          tabBarLabel: 'Search',
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons name={focused ? 'search' : 'search-outline'} size={20} color={color} />
          ),
        }}
      />

      {/* Tab 3: Orders (Includes Badge if Cart is NOT empty) */}
      <Tab.Screen
        name="Orders"
        component={OrdersScreen}
        options={{
          tabBarLabel: 'Orders',
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons name={focused ? 'basket' : 'basket-outline'} size={20} color={color} />
          ),
          // Badge on Orders tab when cart is not empty
          tabBarBadge: cartCount > 0 ? cartCount : undefined,
          tabBarBadgeStyle: {
            backgroundColor: '#FF6C44',
            color: '#FFFFFF',
            fontSize: 10,
            fontWeight: '900',
          },
        }}
      />

      {/* Tab 4: Profile */}
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons name={focused ? 'person' : 'person-outline'} size={20} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

// --- 4. CUSTOM DRAWER CONTENT ---
const CustomDrawerContent = (props: any) => {
  const { user, logout } = useAuth();

  return (
    <DrawerContentScrollView 
      {...props} 
      contentContainerStyle={styles.drawerScrollContainer}
      style={{ backgroundColor: '#0E1118' }}
    >
      {/* Top User Profile Card Header */}
      <View style={styles.drawerProfileCard}>
        <Image 
          source={{ uri: user?.avatarUrl || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150' }} 
          style={styles.drawerAvatar} 
        />
        <Text style={styles.drawerName}>{user?.name || 'Sarah Jenkins'}</Text>
        <Text style={styles.drawerEmail}>{user?.email || 'sarah.j@gmail.com'}</Text>
        
        {/* Subtle glassmorphic tag */}
        <View style={styles.premiumTag}>
          <Ionicons name="sparkles" size={12} color="#FF6C44" />
          <Text style={styles.premiumText}>GOLD MEMBER</Text>
        </View>
      </View>

      {/* Drawer Screen Links List */}
      <View style={styles.drawerItemsWrapper}>
        <DrawerItemList {...props} />
      </View>

      {/* Logout CTA button */}
      <View style={styles.drawerFooter}>
        <TouchableOpacity 
          activeOpacity={0.8}
          style={styles.drawerLogoutBtn} 
          onPress={async () => {
            await logout();
          }}
        >
          <Ionicons name="log-out-outline" size={20} color="#EF4444" />
          <Text style={styles.drawerLogoutText}>Sign Out Account</Text>
        </TouchableOpacity>
      </View>
    </DrawerContentScrollView>
  );
};

// --- 5. AUTHENTICATED: ROOT DRAWER NAVIGATOR ---
const MainDrawerNavigator = () => {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerActiveTintColor: '#FF6C44',
        drawerInactiveTintColor: '#94A3B8',
        drawerStyle: {
          width: 280,
          backgroundColor: '#0E1118',
        },
        drawerItemStyle: {
          borderRadius: 12,
          marginHorizontal: 12,
          paddingVertical: 4,
        },
        drawerLabelStyle: {
          fontWeight: '700',
          fontSize: 14,
        },
      }}
    >
      {/* Drawer hub 1: Feed bottom tabs */}
      <Drawer.Screen 
        name="MainTabs" 
        component={BottomTabNavigator}
        options={{
          drawerLabel: 'Home Feed',
          drawerIcon: ({ color }) => <Ionicons name="home-outline" size={20} color={color} />,
        }}
      />
      {/* Drawer hub 2: My Orders */}
      <Drawer.Screen 
        name="MyOrders" 
        component={MyOrdersScreen} 
        options={{
          drawerLabel: 'My Orders',
          drawerIcon: ({ color }) => <Ionicons name="receipt-outline" size={20} color={color} />,
        }}
      />
      {/* Drawer hub 3: Settings */}
      <Drawer.Screen 
        name="Settings" 
        component={SettingsScreen} 
        options={{
          drawerLabel: 'Settings',
          drawerIcon: ({ color }) => <Ionicons name="settings-outline" size={20} color={color} />,
        }}
      />
      {/* Drawer hub 4: Help */}
      <Drawer.Screen 
        name="Help" 
        component={HelpScreen} 
        options={{
          drawerLabel: 'Help & Support',
          drawerIcon: ({ color }) => <Ionicons name="help-buoy-outline" size={20} color={color} />,
        }}
      />
    </Drawer.Navigator>
  );
};

// --- 6. ROOT ROUTER CONTROLLER (Handles Auth Switch) ---
const RootNavigator = () => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <View style={styles.splashScreen}>
        <ActivityIndicator size="large" color="#FF6C44" />
        <Text style={styles.splashText}>Preparing Gourmet Experience...</Text>
      </View>
    );
  }

  return isAuthenticated ? <MainDrawerNavigator /> : <LoginNavigator />;
};

// --- 7. APP ROOT & DEEP LINK CONFIG ---
export default function AppLayout() {
  // Deep link configuration
  const linking: any = {
    prefixes: ['foodapp://', 'notes://'],
    config: {
      screens: {
        LoginStack: {
          screens: {
            Onboarding: 'onboarding',
            Login: 'login',
            Register: 'register',
          }
        },
        MainDrawer: {
          screens: {
            MainTabs: {
              screens: {
                HomeStack: {
                  screens: {
                    Home: 'home',
                    RestaurantDetail: 'restaurant/:id', // maps foodapp://restaurant/123 -> restaurant detail
                    Cart: 'cart',
                  }
                },
                Search: 'search',
                Orders: 'orders',
                Profile: 'profile',
              }
            },
            MyOrders: 'my-orders',
            Settings: 'settings',
            Help: 'help',
          }
        }
      }
    }
  };

  return (
    <NavigationIndependentTree>
      <NavigationContainer linking={linking}>
        <AuthProvider>
          <CartProvider>
            <StatusBar barStyle="light-content" backgroundColor="#0E1118" />
            <RootNavigator />
          </CartProvider>
        </AuthProvider>
      </NavigationContainer>
    </NavigationIndependentTree>
  );
}

const styles = StyleSheet.create({
  splashScreen: {
    flex: 1,
    backgroundColor: '#0E1118',
    alignItems: 'center',
    justifyContent: 'center',
  },
  splashText: {
    color: '#94A3B8',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 16,
    letterSpacing: 0.5,
  },
  drawerScrollContainer: {
    flex: 1,
    justifyContent: 'space-between',
    paddingBottom: 40,
  },
  drawerProfileCard: {
    padding: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#1E293B',
    alignItems: 'center',
  },
  drawerAvatar: {
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 2,
    borderColor: '#FF6C44',
    marginBottom: 12,
  },
  drawerName: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 4,
  },
  drawerEmail: {
    color: '#64748B',
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 12,
  },
  premiumTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FF6C4410',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  premiumText: {
    color: '#FF6C44',
    fontSize: 9,
    fontWeight: '800',
    marginLeft: 4,
    letterSpacing: 0.5,
  },
  drawerItemsWrapper: {
    flex: 1,
    paddingTop: 16,
  },
  drawerFooter: {
    paddingHorizontal: 20,
    borderTopWidth: 1,
    borderTopColor: '#1E293B',
    paddingTop: 20,
  },
  drawerLogoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EF444410',
    height: 48,
    borderRadius: 10,
    paddingHorizontal: 16,
  },
  drawerLogoutText: {
    color: '#EF4444',
    fontSize: 14,
    fontWeight: '700',
    marginLeft: 12,
  },
});
