import React, { useState, createContext, useContext } from 'react';
import { 
  StyleSheet, Text, View, Image, TouchableOpacity, 
  ScrollView, SafeAreaView, TextInput, Switch, Platform 
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons, Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';

// 1. IMPORT DỮ LIỆU TỪ FILE DATA.JS
import { PRODUCTS } from './data';

const COLORS = {
  primary: '#5C4DB1', 
  green: '#10C67E',
  bgLight: '#F8F9FE',
  textDark: '#1E1E2E',
  textLight: '#8A8D9F',
  yellowBg: '#FFFBE6' 
};

// ==========================================
// 2. TẠO CONTEXT API (Quản lý Đăng nhập)
// ==========================================
const AuthContext = createContext();

// ==========================================
// 3. MÀN HÌNH LOGIN
// ==========================================
function LoginScreen() {
  const { setIsLoggedIn } = useContext(AuthContext);

  return (
    <SafeAreaView style={styles.loginContainer}>
      <View style={styles.loginBox}>
        <Ionicons name="restaurant-outline" size={80} color={COLORS.primary} style={{ alignSelf: 'center', marginBottom: 20 }} />
        <Text style={styles.loginTitle}>Welcome Back!</Text>
        <Text style={styles.loginSub}>Login to order your favorite food</Text>
        
        <TextInput style={styles.inputField} placeholder="Email" keyboardType="email-address" />
        <TextInput style={styles.inputField} placeholder="Password" secureTextEntry={true} />
        
        <TouchableOpacity style={styles.mainBtn} onPress={() => setIsLoggedIn(true)}>
          <Text style={styles.mainBtnText}>Log In</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

// ==========================================
// 4. MÀN HÌNH HOME (Có Search logic)
// ==========================================
function HomeScreen() {
  // State lưu trữ từ khóa tìm kiếm và danh sách hiển thị
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredData, setFilteredData] = useState(PRODUCTS);

  // Hàm xử lý tìm kiếm bằng JavaScript
  const handleSearch = (text) => {
    setSearchQuery(text);
    if (text) {
      const newData = PRODUCTS.filter(item => {
        const itemData = item.name ? item.name.toUpperCase() : ''.toUpperCase();
        const textData = text.toUpperCase();
        return itemData.indexOf(textData) > -1;
      });
      setFilteredData(newData);
    } else {
      setFilteredData(PRODUCTS); // Trả lại toàn bộ nếu xóa ô search
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.topYellowBg} />
        
        <View style={styles.header}>
          <Image source={{ uri: 'https://randomuser.me/api/portraits/men/32.jpg' }} style={styles.avatar} />
          <View style={styles.locationWrap}>
            <Text style={styles.locationLabel}>Your Location</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons name="location" size={16} color={COLORS.primary} />
              <Text style={styles.locationText}>Savar, Dhaka</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.bellBtn}>
            <Feather name="bell" size={20} color={COLORS.textDark} />
          </TouchableOpacity>
        </View>

        {/* THANH TÌM KIẾM CÓ GẮN SỰ KIỆN onChangeText */}
        <View style={styles.searchContainer}>
          <Feather name="search" size={20} color="#FFF" />
          <TextInput 
            style={styles.searchInput} 
            placeholder="Search your food" 
            placeholderTextColor="#D0CFFF"
            value={searchQuery}
            onChangeText={(text) => handleSearch(text)}
          />
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catScroll}>
          <View style={[styles.catBox, { backgroundColor: COLORS.green }]}><Ionicons name="pizza-outline" size={28} color="#FFF" /><Text style={[styles.catText, { color: '#FFF' }]}>PIZZA</Text></View>
          <View style={styles.catBox}><MaterialCommunityIcons name="hamburger" size={28} color={COLORS.textDark} /><Text style={styles.catText}>BURGER</Text></View>
          <View style={styles.catBox}><Ionicons name="wine-outline" size={28} color={COLORS.textDark} /><Text style={styles.catText}>DRINK</Text></View>
        </ScrollView>

        <View style={styles.bannerContainer}>
          <View style={styles.bannerTextWrap}>
            <Text style={styles.bannerTitle}>BURGER</Text>
            <Text style={styles.bannerSub}>Today's Hot offer</Text>
          </View>
          <View style={styles.discountBadge}><Text style={styles.discountText}>10%{'\n'}OFF</Text></View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Popular Items</Text>
          <TouchableOpacity><Text style={styles.viewAll}>View All</Text></TouchableOpacity>
        </View>

        {/* HIỂN THỊ DANH SÁCH DỮ LIỆU TỪ FILE DATA.JS */}
        <View style={styles.popularGrid}>
           {filteredData.length > 0 ? (
             filteredData.map(item => (
               <View key={item.id} style={styles.popularCard}>
                  <Image source={{ uri: item.image }} style={styles.popularImg} />
                  <Text style={styles.popularName}>{item.name}</Text>
               </View>
             ))
           ) : (
             <Text style={{ textAlign: 'center', width: '100%', marginTop: 20, color: '#888' }}>No items found.</Text>
           )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// ==========================================
// 5. CÁC MÀN HÌNH KHÁC (Cart, Profile)
// ==========================================
function CartScreen() {
  return (
    <SafeAreaView style={styles.container}>
       <View style={styles.center}><Text>Shopping Cart Screen</Text></View>
    </SafeAreaView>
  );
}

function InboxScreen() {
  return <SafeAreaView style={styles.container}><View style={styles.center}><Text>Inbox Screen</Text></View></SafeAreaView>;
}

function ProfileScreen() {
  const { setIsLoggedIn } = useContext(AuthContext);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topYellowBg} />
      <View style={styles.pageHeader}>
        <Text style={styles.pageTitle}>Profile</Text>
      </View>

      <View style={styles.profileInfo}>
        <Image source={{ uri: 'https://randomuser.me/api/portraits/men/32.jpg' }} style={styles.profileAvatar} />
        <Text style={styles.profileName}>Rakibul Hasan</Text>
        <Text style={styles.profileEmail}>rakibhbrand@gmail.com</Text>
      </View>

      {/* NÚT LOGOUT XÓA TRẠNG THÁI CONTEXT */}
      <TouchableOpacity style={styles.logoutBtn} onPress={() => setIsLoggedIn(false)}>
        <Text style={styles.mainBtnText}>Log Out</Text>
        <Ionicons name="log-out-outline" size={20} color="#FFF" style={{ marginLeft: 8 }} />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

// ==========================================
// 6. ĐIỀU HƯỚNG BẰNG TABS & STACKS
// ==========================================
const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === 'HOME') iconName = 'home-outline';
          else if (route.name === 'ORDER') iconName = 'bag-outline';
          else if (route.name === 'INBOX') iconName = 'chatbubble-ellipses-outline';
          else if (route.name === 'PROFILE') iconName = 'person-outline';
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: '#A0A0A0',
        tabBarStyle: { height: 60, paddingBottom: 10, paddingTop: 10, backgroundColor: '#FFF' },
      })}
    >
      <Tab.Screen name="HOME" component={HomeScreen} />
      <Tab.Screen name="ORDER" component={CartScreen} />
      <Tab.Screen name="INBOX" component={InboxScreen} />
      <Tab.Screen name="PROFILE" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

function RootNavigator() {
  const { isLoggedIn } = useContext(AuthContext);
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {isLoggedIn ? (
          <Stack.Screen name="MainTabs" component={MainTabs} />
        ) : (
          <Stack.Screen name="Login" component={LoginScreen} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// ==========================================
// ROOT APP (BỌC CONTEXT PROVIDER)
// ==========================================
export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <AuthContext.Provider value={{ isLoggedIn, setIsLoggedIn }}>
      <RootNavigator />
      <StatusBar style="dark" />
    </AuthContext.Provider>
  );
}

// ==========================================
// CSS STYLESHEET
// ==========================================
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bgLight, paddingTop: Platform.OS === 'android' ? 40 : 0 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  topYellowBg: { position: 'absolute', top: 0, width: '100%', height: 250, backgroundColor: COLORS.yellowBg, borderBottomLeftRadius: 40, borderBottomRightRadius: 40 },
  
  // Login
  loginContainer: { flex: 1, backgroundColor: COLORS.yellowBg, justifyContent: 'center' },
  loginBox: { backgroundColor: '#FFF', margin: 20, padding: 30, borderRadius: 20, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10, elevation: 5 },
  loginTitle: { fontSize: 28, fontWeight: 'bold', color: COLORS.textDark, textAlign: 'center', marginBottom: 10 },
  loginSub: { fontSize: 14, color: COLORS.textLight, textAlign: 'center', marginBottom: 30 },
  inputField: { backgroundColor: '#F0F0F0', padding: 15, borderRadius: 10, marginBottom: 15, fontSize: 16 },
  mainBtn: { backgroundColor: COLORS.primary, paddingVertical: 15, borderRadius: 10, alignItems: 'center', marginTop: 10 },
  mainBtnText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },

  // Home
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, marginTop: 15 },
  avatar: { width: 45, height: 45, borderRadius: 25 },
  locationWrap: { flex: 1, paddingHorizontal: 15 },
  locationLabel: { fontSize: 12, color: COLORS.textLight },
  locationText: { fontSize: 14, fontWeight: 'bold', color: COLORS.textDark, marginLeft: 5 },
  bellBtn: { width: 45, height: 45, backgroundColor: '#FFF', borderRadius: 25, justifyContent: 'center', alignItems: 'center' },
  searchContainer: { flexDirection: 'row', backgroundColor: COLORS.primary, marginHorizontal: 20, marginTop: 25, borderRadius: 15, paddingHorizontal: 15, paddingVertical: 12, alignItems: 'center' },
  searchInput: { flex: 1, marginLeft: 10, color: '#FFF', fontSize: 16 },
  catScroll: { paddingLeft: 20, marginTop: 25, flexGrow: 0, height: 110 },
  catBox: { width: 80, height: 90, backgroundColor: '#FFF', borderRadius: 15, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  catText: { fontSize: 12, fontWeight: 'bold', marginTop: 8, color: COLORS.textDark },
  bannerContainer: { marginHorizontal: 20, marginTop: 25, height: 160, backgroundColor: '#2B2B2B', borderRadius: 20, padding: 20, flexDirection: 'row', justifyContent: 'space-between' },
  bannerTextWrap: { flex: 1, justifyContent: 'center' },
  bannerTitle: { color: '#FFF', fontSize: 24, fontWeight: 'bold' },
  bannerSub: { color: '#FFF', fontSize: 14, marginTop: 5 },
  discountBadge: { backgroundColor: COLORS.primary, width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center' },
  discountText: { color: '#FFF', fontWeight: 'bold', fontSize: 12, textAlign: 'center' },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginTop: 25, alignItems: 'center' },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: COLORS.textDark },
  viewAll: { color: COLORS.textLight, fontSize: 14 },
  
  // Grid sản phẩm
  popularGrid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 20, marginTop: 15, marginBottom: 30, justifyContent: 'space-between' },
  popularCard: { width: '48%', backgroundColor: '#FFF', borderRadius: 15, paddingBottom: 15, marginBottom: 15, overflow: 'hidden' },
  popularImg: { width: '100%', height: 120 },
  popularName: { fontWeight: 'bold', fontSize: 14, color: COLORS.textDark, marginTop: 10, paddingHorizontal: 10 },

  // Profile
  pageHeader: { flexDirection: 'row', justifyContent: 'center', paddingVertical: 15 },
  pageTitle: { fontSize: 20, fontWeight: 'bold', color: COLORS.textDark },
  profileInfo: { alignItems: 'center', marginTop: 20 },
  profileAvatar: { width: 100, height: 100, borderRadius: 50, borderWidth: 3, borderColor: '#FFF' },
  profileName: { fontSize: 20, fontWeight: 'bold', color: COLORS.textDark, marginTop: 15 },
  profileEmail: { fontSize: 14, color: COLORS.textLight, marginTop: 5 },
  logoutBtn: { backgroundColor: COLORS.primary, marginHorizontal: 20, marginTop: 50, paddingVertical: 16, borderRadius: 15, flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
});
