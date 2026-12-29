import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Brand from './Brand';
import Icon from './Icon';

export default function SiteHeader({ navigation, title, back = false }) {
  const openMenu = () => {
    const state = navigation.getState?.();
    const activeRoute = state?.routes?.[state.index]?.name;
    navigation.navigate('Menu', { activeRoute });
  };
  return <View style={{ backgroundColor: '#0B1F3A', paddingTop: 8, paddingHorizontal: 18, paddingBottom: 17, gap: 9 }}>
    <View style={{ minHeight: 32, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
      <View style={{ minHeight: 42, flexDirection: 'row', alignItems: 'center', minWidth: 110 }}>
        {back ? <TouchableOpacity accessibilityLabel="Back" onPress={() => navigation.goBack()} style={{ width: 30, height: 44, alignItems: 'flex-start', justifyContent: 'center' }}><Text style={{ color: '#fff', fontSize: 27 }}>‹</Text></TouchableOpacity> : null}
        <TouchableOpacity accessibilityLabel="Dashboard" onPress={() => navigation.navigate('Dashboard')} style={{ minHeight: 42, justifyContent: 'center' }}><Brand compact /></TouchableOpacity>
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}>
        <View style={{ width: 25, height: 25, borderRadius: 13, backgroundColor: '#d4e0ef', alignItems: 'center', justifyContent: 'center' }}><Icon name="user" size={15} color="#0B1F3A" /></View>
        <Text numberOfLines={1} style={{ color: '#E6EEF9', fontSize: 11, maxWidth: 83 }}>Demo User</Text>
        <TouchableOpacity accessibilityLabel="Notifications" onPress={() => navigation.navigate('Notifications')} style={{ width: 36, minHeight: 44, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="bell" size={18} color="#d6e1f0" />
          <View style={{ position: 'absolute', top: 4, right: 1, minWidth: 15, height: 15, paddingHorizontal: 3, borderRadius: 8, backgroundColor: '#4FAE3A', alignItems: 'center', justifyContent: 'center' }}><Text style={{ color: '#fff', fontSize: 9, fontWeight: '700' }}>3</Text></View>
        </TouchableOpacity>
        <TouchableOpacity accessibilityLabel="Open navigation" onPress={openMenu} style={{ width: 32, minHeight: 44, alignItems: 'center', justifyContent: 'center' }}><Icon name="menu" size={20} color="#d6e1f0" /></TouchableOpacity>
      </View>
    </View>
    <Text accessibilityRole="header" numberOfLines={1} style={{ color: '#fff', fontSize: 21, fontWeight: '800', letterSpacing: -0.45 }}>{title || 'MyKroGrid'}</Text>
    <Text style={{ color: '#C4D4EA', fontSize: 12 }}>Festrut Estate · Test mode</Text>
  </View>;
}
