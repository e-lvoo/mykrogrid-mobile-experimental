import React, { useEffect, useRef } from 'react';
import { Animated, Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const tabs = [
  { route: 'Dashboard', label: 'Home', icon: 'home-outline' },
  { route: 'FacilityAudit', label: 'Audit', icon: 'document-text-outline' },
  { route: 'AllFacilities', label: 'Grids', icon: 'business-outline' },
  { route: 'Resources', label: 'Help', icon: 'help-circle-outline' },
  { route: 'ProfileSettings', label: 'Profile', icon: 'person-outline' },
];

function Item({ selected, icon, label, onPress }) {
  const progress = useRef(new Animated.Value(selected ? 1 : 0)).current;
  useEffect(() => {
    Animated.spring(progress, {
      toValue: selected ? 1 : 0,
      stiffness: 260,
      damping: 28,
      useNativeDriver: false,
    }).start();
  }, [progress, selected]);

  return <Animated.View style={{
    flexBasis: 0,
    flexGrow: progress.interpolate({ inputRange: [0, 1], outputRange: [1, 2.4] }),
    borderRadius: 28,
    backgroundColor: progress.interpolate({ inputRange: [0, 1], outputRange: ['rgba(232,232,234,0)', '#E8E8EA'] }),
  }}>
    <Pressable onPress={onPress} accessibilityRole="tab" accessibilityLabel={label} accessibilityState={{ selected }} style={{ height: 48, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
      <Ionicons name={icon} size={24} color={selected ? '#111111' : '#ffffff'} />
      {selected ? <Animated.View style={{ opacity: progress }}><Text numberOfLines={1} style={{ fontSize: 14, fontWeight: '600', color: '#111111' }}>{label}</Text></Animated.View> : null}
    </Pressable>
  </Animated.View>;
}

export default function BottomNavigation({ navigation, activeRoute }) {
  const bottom = useSafeAreaInsets().bottom;
  return <View pointerEvents="box-none" style={{ position: 'absolute', left: 16, right: 16, bottom: bottom + 4 }}>
    <View accessibilityRole="tablist" style={{ flexDirection: 'row', gap: 2, padding: 8, borderRadius: 40, backgroundColor: '#0b1f3a', shadowColor: '#000000', shadowOpacity: 0.14, shadowRadius: 18, shadowOffset: { width: 0, height: 8 }, elevation: 10 }}>
      {tabs.map((tab) => {
        const selected = activeRoute === tab.route || (tab.route === 'FacilityAudit' && activeRoute === 'AuditFacility') || (tab.route === 'AllFacilities' && activeRoute === 'FacilityDetail');
        return <Item key={tab.route} selected={selected} icon={tab.icon} label={tab.label} onPress={() => navigation.navigate(tab.route)} />;
      })}
    </View>
  </View>;
}
