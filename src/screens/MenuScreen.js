import React, { useEffect, useRef } from 'react';
import { Animated, Dimensions, Easing, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { BlurView } from 'expo-blur';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import Brand from '../components/Brand';
import Icon from '../components/Icon';

const items = [
  ['Dashboard', 'dashboard', 'Dashboard'],
  ['Facility Audit', 'audit', 'FacilityAudit'],
  ['All Facilities', 'grid', 'AllFacilities'],
  ['Resources', 'resources', 'Resources'],
];

export default function MenuScreen({ navigation, route }) {
  const insets = useSafeAreaInsets();
  const drawerWidth = Math.min(Dimensions.get('window').width * 0.84, 410);
  const drawerX = useRef(new Animated.Value(drawerWidth)).current;
  const backdropOpacity = useRef(new Animated.Value(0)).current;
  const currentRoute = route?.params?.activeRoute || 'Dashboard';
  const active = ({ AuditFacility: 'FacilityAudit', FacilityDetail: 'AllFacilities', CreateClient: 'Dashboard', AssignGridToClient: 'Dashboard' })[currentRoute] || currentRoute;
  const openRoute = target => navigation.replace(target);
  useEffect(() => {
    Animated.parallel([
      Animated.timing(drawerX, { toValue: 0, duration: 240, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      Animated.timing(backdropOpacity, { toValue: 1, duration: 190, easing: Easing.out(Easing.quad), useNativeDriver: true }),
    ]).start();
  }, [backdropOpacity, drawerX]);
  return <SafeAreaView edges={[]} style={{ flex: 1, backgroundColor: '#0B1F3A' }}>
    <BlurView intensity={18} tint="dark" blurMethod="dimezisBlurViewSdk31Plus" style={StyleSheet.absoluteFill} />
    <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(5,12,25,0.32)', opacity: backdropOpacity }]} />
    <View style={{ flex: 1, flexDirection: 'row-reverse' }}>
      <Animated.View style={{ width: drawerWidth, transform: [{ translateX: drawerX }] }}>
        <View style={{ flex: 1, backgroundColor: '#F2F3EE', paddingBottom: insets.bottom, overflow: 'hidden' }}>
          <View style={{ minHeight: 132 + insets.top, backgroundColor: '#0B1F3A', paddingHorizontal: 20, paddingTop: insets.top + 22, paddingBottom: 18, justifyContent: 'flex-end' }}>
            <TouchableOpacity accessibilityLabel="Close navigation" onPress={() => navigation.goBack()} style={{ position: 'absolute', right: 12, top: 9, width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}><Text style={{ color: '#d6e1f0', fontSize: 25 }}>×</Text></TouchableOpacity>
            <Brand compact />
            <Text accessibilityRole="header" style={{ color: '#fff', fontSize: 19, fontWeight: '800', marginTop: 15 }}>Navigation</Text>
            <Text style={{ color: '#C4D4EA', fontSize: 12, marginTop: 3 }}>Festrut Estate · Test mode</Text>
          </View>
          <View style={{ margin: 14, padding: 13, backgroundColor: '#fff', borderWidth: 1, borderColor: '#E3E6DE', borderRadius: 4, flexDirection: 'row', alignItems: 'center', gap: 11 }}>
            <View style={{ width: 42, height: 42, borderRadius: 21, backgroundColor: '#e8e8e9', alignItems: 'center', justifyContent: 'center' }}><Icon name="user" size={21} color="#0B1F3A" /></View>
            <View><Text style={{ color: '#0F1B2D', fontSize: 13, fontWeight: '700' }}>Welcome back</Text><Text style={{ color: '#536175', fontSize: 12, marginTop: 2 }}>Demo User</Text></View>
          </View>
          <View style={{ flex: 1, paddingHorizontal: 10, paddingTop: 4 }}>
            {items.map(([label, icon, target]) => {
              const selected = active === target;
              return <TouchableOpacity key={target} accessibilityRole="button" accessibilityState={{ selected }} onPress={() => openRoute(target)} style={{ minHeight: 52, marginBottom: 5, borderRadius: 27, backgroundColor: selected ? '#e8e8e9' : 'transparent', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 17, gap: 13 }}>
                <Icon name={icon} size={20} color={selected ? '#0B1F3A' : '#697386'} />
                <Text style={{ color: selected ? '#0B1F3A' : '#536175', fontSize: 14, fontWeight: selected ? '700' : '500' }}>{label}</Text>
              </TouchableOpacity>;
            })}
          </View>
          <View style={{ backgroundColor: '#fff', paddingHorizontal: 19, paddingTop: 8, borderTopWidth: 1, borderColor: '#E3E6DE' }}>
            {[
              ['bell', 'Notifications', 'Notifications', '#536175'],
              ['user', 'Profile Settings', 'ProfileSettings', '#536175'],
              ['logout', 'Logout', 'Login', '#9b4c52'],
            ].map(([icon, label, target, color]) => <TouchableOpacity key={target} onPress={() => openRoute(target)} style={{ minHeight: 45, flexDirection: 'row', alignItems: 'center', gap: 15 }}><Icon name={icon} size={17} color={color} /><Text style={{ color, fontSize: 13, fontWeight: '600' }}>{label}</Text></TouchableOpacity>)}
          </View>
        </View>
      </Animated.View>
      <TouchableOpacity accessibilityLabel="Close navigation" onPress={() => navigation.goBack()} style={{ flex: 1 }} />
    </View>
  </SafeAreaView>;
}
