import React from 'react';
import { Image, View } from 'react-native';

export default function Brand({ compact = false }) {
  const width = compact ? 120 : 196;
  return <View style={{ width, height: width / (600 / 112), justifyContent: 'center' }}>
    <Image source={require('../../assets/logo.png')} accessibilityLabel="MyKroGrid" resizeMode="contain" style={{ width: '100%', height: '100%' }} />
  </View>;
}
