import React from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'react-native';
import { NavigationBar } from 'expo-navigation-bar';
import DashboardScreen from './src/screens/DashboardScreen';
import FacilityAuditScreen from './src/screens/FacilityAuditScreen';
import AuditFacilityScreen from './src/screens/AuditFacilityScreen';
import AllFacilitiesScreen from './src/screens/AllFacilitiesScreen';
import FacilityDetailScreen from './src/screens/FacilityDetailScreen';
import ResourcesScreen from './src/screens/ResourcesScreen';
import MenuScreen from './src/screens/MenuScreen';
import NotificationsScreen from './src/screens/NotificationsScreen';
import ProfileSettingsScreen from './src/screens/ProfileSettingsScreen';
import LoginScreen from './src/screens/LoginScreen';
import CreateClientScreen from './src/screens/CreateClientScreen';
import AssignGridClientScreen from './src/screens/AssignGridClientScreen';

const Stack = createNativeStackNavigator();
const theme = { ...DefaultTheme, colors: { ...DefaultTheme.colors, background: '#F2F3EE' } };

export default function App() {
  return <SafeAreaProvider><StatusBar barStyle="light-content" backgroundColor="#0B1F3A" /><NavigationBar style="dark" /><NavigationContainer theme={theme}><Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false, animation: 'fade', animationDuration: 180, contentStyle: { backgroundColor: '#F2F3EE' } }}>
    <Stack.Screen name="Dashboard" component={DashboardScreen} />
    <Stack.Screen name="FacilityAudit" component={FacilityAuditScreen} />
    <Stack.Screen name="AuditFacility" component={AuditFacilityScreen} />
    <Stack.Screen name="AllFacilities" component={AllFacilitiesScreen} />
    <Stack.Screen name="FacilityDetail" component={FacilityDetailScreen} />
    <Stack.Screen name="Resources" component={ResourcesScreen} />
    <Stack.Screen name="Menu" component={MenuScreen} options={{ presentation: 'transparentModal', animation: 'fade', animationDuration: 220, contentStyle: { backgroundColor: 'transparent' } }} />
    <Stack.Screen name="CreateClient" component={CreateClientScreen} />
    <Stack.Screen name="AssignGridToClient" component={AssignGridClientScreen} />
    <Stack.Screen name="Notifications" component={NotificationsScreen} />
    <Stack.Screen name="ProfileSettings" component={ProfileSettingsScreen} />
    <Stack.Screen name="Login" component={LoginScreen} />
  </Stack.Navigator></NavigationContainer></SafeAreaProvider>;
}
