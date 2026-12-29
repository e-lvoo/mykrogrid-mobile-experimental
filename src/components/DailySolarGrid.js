import React from 'react';
import { Text, View } from 'react-native';

const values = [187,126,131,149,127,185,165,127,134,139,345,170,60,112,122,135,163,272,256,121,10,188,141,144,315,149,109,141,130,113,208,339,157,0,130,129,173,190,308,183,75,101,8,110,367,213,143,145,137,134,139,182,185,250,126,141,133,171,185,350,148,143,146,134,119,10,19,85,100,109,117,127,102,283,172,108,116,116,122,153,247,134];
const tone = value => { const ratio = value / Math.max(...values); return ratio > .75 ? '#4FAE3A' : ratio > .5 ? '#8FCB75' : ratio > .25 ? '#C8E3B8' : '#E9EBE4'; };

export default function DailySolarGrid() {
  const columns = Math.ceil(values.length / 7);
  return <View accessibilityLabel="Daily solar energy grid from 01 October to 21 December 2026">
    <Text style={{ color: '#657186', fontSize: 12, marginBottom: 12 }}>Daily solar energy · 01 Oct – 21 Dec</Text>
    <View style={{ flexDirection: 'row', gap: 3 }}>{Array.from({ length: columns }, (_, col) => <View key={col} style={{ flex: 1, gap: 3 }}>{Array.from({ length: 7 }, (_, row) => { const value = values[col * 7 + row]; return <View key={row} accessibilityLabel={value === undefined ? undefined : `${value} kilowatt hours`} style={{ aspectRatio: 1, backgroundColor: value === undefined ? 'transparent' : tone(value) }} />; })}</View>)}</View>
  </View>;
}
