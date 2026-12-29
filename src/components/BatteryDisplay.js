import React from 'react';
import { Text, View } from 'react-native';
import Svg, { G, Line } from 'react-native-svg';

export default function BatteryDisplay({ level = 99, runtime = '18h 38m' }) {
  const count = 48;
  return <View accessibilityLabel={`Battery level ${level} percent. Estimated run time ${runtime}`} style={{ backgroundColor: '#0B1F3A', borderRadius: 4, paddingVertical: 20, paddingHorizontal: 18, alignItems: 'center' }}>
    <View style={{ width: 210, height: 210, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={210} height={210} style={{ position: 'absolute' }}>{Array.from({ length: count }, (_, index) => { const angle = index / count * Math.PI * 2 - Math.PI / 2; const x1 = 105 + 77 * Math.cos(angle); const y1 = 105 + 77 * Math.sin(angle); const x2 = 105 + 93 * Math.cos(angle); const y2 = 105 + 93 * Math.sin(angle); const on = index < Math.round(count * level / 100); return <G key={index}>{on ? <Line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#22DCC3" strokeOpacity={0.2} strokeWidth={12} strokeLinecap="round" /> : null}<Line x1={x1} y1={y1} x2={x2} y2={y2} stroke={on ? '#22DCC3' : '#203A5C'} strokeWidth={7} strokeLinecap="round" /></G>; })}</Svg>
      <Text style={{ color: '#fff', fontSize: 46, fontWeight: '300', lineHeight: 53 }}>{level}%</Text>
      <Text style={{ color: '#fff', fontSize: 10, fontWeight: '700', letterSpacing: 2.5, marginTop: 2 }}>BATTERY LEVEL</Text>
    </View>
    <Text style={{ color: '#9FB6D6', fontSize: 12, marginTop: 9 }}>Estimated run time</Text>
    <Text style={{ color: '#fff', fontSize: 34, fontWeight: '300', letterSpacing: -0.5, marginTop: 2 }}>{runtime}</Text>
    <Text style={{ color: '#9FB6D6', fontSize: 12, marginTop: 1 }}>Based on current usage</Text>
  </View>;
}
