// App.js
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { View, StyleSheet } from 'react-native';
import RingkasanScreen from './screens/RingkasanScreen';
import PertemuanScreen from './screens/PertemuanScreen';
import JadwalScreen from './screens/JadwalScreen';
import { colors } from './styles/neomorphicStyles';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarIcon: ({ focused, color, size }) => {
              let iconName;
              if (route.name === 'Ringkasan') {
                iconName = focused ? 'book' : 'book-outline';
              } else if (route.name === 'Pertemuan') {
                iconName = focused ? 'calendar' : 'calendar-outline';
              } else if (route.name === 'Jadwal') {
                iconName = focused ? 'time' : 'time-outline';
              }
              return <Ionicons name={iconName} size={size} color={color} />;
            },
            tabBarActiveTintColor: colors.accent,
            tabBarInactiveTintColor: colors.textSecondary,
            tabBarStyle: {
              backgroundColor: colors.background,
              borderTopWidth: 0,
              height: 60,
              paddingBottom: 8,
              paddingTop: 8,
              elevation: 8,
              shadowColor: colors.shadowDark,
              shadowOffset: { width: 0, height: -4 },
              shadowOpacity: 0.15,
              shadowRadius: 10,
            },
            headerStyle: {
              backgroundColor: colors.background,
              elevation: 4,
              shadowColor: colors.shadowDark,
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 4,
            },
            headerTitleStyle: {
              color: colors.textPrimary,
              fontWeight: 'bold',
            },
          })}
        >
          <Tab.Screen 
            name="Ringkasan" 
            component={RingkasanScreen}
            options={{ title: '📚 Ringkasan' }}
          />
          <Tab.Screen 
            name="Pertemuan" 
            component={PertemuanScreen}
            options={{ title: '📖 Pertemuan' }}
          />
          <Tab.Screen 
            name="Jadwal" 
            component={JadwalScreen}
            options={{ title: '📅 Jadwal' }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
});