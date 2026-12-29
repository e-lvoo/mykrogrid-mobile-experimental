import React from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import SiteHeader from './SiteHeader';
import BottomNavigation from './BottomNavigation';

export default function ScreenFrame({ navigation, title, children, scroll = true, back = false, flatHeader = false }) {
  const insets = useSafeAreaInsets();
  const state = navigation.getState?.();
  const activeRoute = state?.routes?.[state.index]?.name || 'Dashboard';
  const body = scroll
    ? <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 16, paddingBottom: 76 + insets.bottom + 16, gap: 12 }} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">{children}</ScrollView>
    : <View style={{ flex: 1, paddingBottom: 76 + insets.bottom }}>{children}</View>;
  return <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: '#0B1F3A' }}>
    <View style={{ flex: 1, backgroundColor: '#F2F3EE' }}>
      <SiteHeader navigation={navigation} title={title} back={back} flatBottom={flatHeader} />
      {body}
      <BottomNavigation navigation={navigation} activeRoute={activeRoute} />
      <View pointerEvents="none" style={{ position: 'absolute', bottom: 0, height: Math.max(insets.bottom, 0), left: 0, right: 0, backgroundColor: 'transparent' }} />
    </View>
  </SafeAreaView>;
}
