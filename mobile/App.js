import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import HomeScreen from './src/screens/HomeScreen';
import ChatScreen from './src/screens/ChatScreen';
import ScanScreen from './src/screens/ScanScreen';
import RemindersScreen from './src/screens/RemindersScreen';
import LoginScreen from './src/screens/LoginScreen';

const Tab = createBottomTabNavigator();

const COLORS = {
  primary: '#185FA5',
  inactive: '#9ca3af',
};

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem('doribot_user').then(data => {
      if (data) setUser(JSON.parse(data));
      setLoading(false);
    });
  }, []);

  if (loading) return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#185FA5' }}>
      <Text style={{ fontSize: 60 }}>💊</Text>
      <Text style={{ color: 'white', fontSize: 24, fontWeight: '800', marginTop: 12 }}>DoriBot</Text>
    </View>
  );

  if (!user) return <LoginScreen onLogin={setUser} />;

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused }) => {
            const icons = { Home: '🏠', Chat: '🤖', Scan: '📷', Reminders: '⏰' };
            return <Text style={{ fontSize: focused ? 26 : 22 }}>{icons[route.name]}</Text>;
          },
          tabBarActiveTintColor: COLORS.primary,
          tabBarInactiveTintColor: COLORS.inactive,
          tabBarStyle: { paddingBottom: 6, paddingTop: 4, height: 60 },
          headerStyle: { backgroundColor: COLORS.primary },
          headerTintColor: 'white',
          headerTitleStyle: { fontWeight: '700' },
        })}>
        <Tab.Screen name="Home" component={HomeScreen} options={{ tabBarLabel: 'Bosh', title: '💊 DoriBot' }} />
        <Tab.Screen name="Scan" component={ScanScreen} options={{ tabBarLabel: 'Skan', title: 'Dori skaneri' }} />
        <Tab.Screen name="Chat" component={ChatScreen} options={{ tabBarLabel: 'AI', title: '🤖 AI Maslahat' }} />
        <Tab.Screen name="Reminders" component={RemindersScreen} options={{ tabBarLabel: 'Eslatma', title: '⏰ Eslatmalar' }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
