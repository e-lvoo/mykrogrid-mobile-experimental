import React, { useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import Svg, { Defs, Line, Path, Text as SvgText, LinearGradient, Stop } from 'react-native-svg';
import Icon from '../components/Icon';
import ScreenFrame from '../components/ScreenFrame';
import { facilityRows } from './AllFacilitiesScreen';

const tabs = ['Overview', 'Alerts', 'Devices', 'Event Scheduler', 'Assign Grid', 'Sections'];
const template = facilityRows.find((f) => f.name === 'LDS UMUAHIA');

function Panel({ children, style }) {
  return <View style={[{ backgroundColor: '#fff', borderRadius: 4, borderWidth: 1, borderColor: '#e7e8eb', marginBottom: 13, padding: 17 }, style]}>{children}</View>;
}

function MetricCard({ title, value, unit, note, icon, iconBg, iconColor }) {
  return <Panel style={{ width: '48.5%', minHeight: 112, marginBottom: 8, padding: 12, justifyContent: 'center' }}>
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}><Text style={{ color: '#6f7885', fontSize: 10, fontWeight: '600', letterSpacing: 0.35 }}>{title}</Text><View style={{ width: 34, height: 34, borderRadius: 10, backgroundColor: iconBg, alignItems: 'center', justifyContent: 'center' }}><Icon name={icon} size={17} color={iconColor} /></View></View>
    <Text style={{ color: '#161b24', fontSize: 25, fontWeight: '600', marginTop: 8 }}>{value} <Text style={{ color: '#9299a3', fontSize: 12, fontWeight: '400' }}>{unit}</Text></Text>
    {note ? <Text numberOfLines={1} style={{ color: '#667085', fontSize: 11, marginTop: 7 }}>{note}</Text> : null}
  </Panel>;
}

function EmptyGraph({ labels = ['6AM', '9AM', '12PM', '3PM', '6PM', '9PM', '12AM'] }) {
  return <View style={{ height: 210, justifyContent: 'center' }}>
    <Svg width="100%" height="190" viewBox="0 0 320 190">
      {[35,75,115,155].map(y => <Line key={y} x1="31" x2="310" y1={y} y2={y} stroke="#e9ebef" strokeDasharray="3 4" />)}
      <Line x1="31" x2="31" y1="20" y2="155" stroke="#bcc2cb" /><Line x1="31" x2="310" y1="155" y2="155" stroke="#bcc2cb" />
      {labels.map((label, i) => <SvgText key={`${label}-${i}`} x={34 + (i * 270) / Math.max(labels.length - 1, 1)} y="178" fontSize="8" fill="#7a828d">{label}</SvgText>)}
    </Svg>
  </View>;
}

function WeatherProfile() {
  const labels = ['6AM', '9AM', '12PM', '3PM', '6PM', '9PM', '12AM'];
  return <Panel style={{ padding: 20, minHeight: 176 }}>
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}><Text style={{ color: '#151c29', fontSize: 14, fontWeight: '700' }}>Weather</Text><View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}><Icon name="cloudSun" size={22} color="#e8754d" /><Text style={{ color: '#080c12', fontSize: 30, fontWeight: '700' }}>80.6°</Text></View></View>
    <Text style={{ color: '#4d5d77', fontSize: 16, fontWeight: '700', textAlign: 'right', marginTop: 5 }}>Peak generation at 90°</Text>
    <Svg width="100%" height="68" viewBox="0 0 320 68" preserveAspectRatio="none" style={{ marginTop: 5 }}>
      <Defs><LinearGradient id="weatherFill" x1="0" y1="0" x2="0" y2="1"><Stop offset="0" stopColor="#f47734" stopOpacity="0.16" /><Stop offset="1" stopColor="#f47734" stopOpacity="0.015" /></LinearGradient></Defs>
      <Path d="M 8 37 C 35 38 60 38 85 37 C 108 36 123 34 146 34 C 169 34 186 33 205 34 C 228 35 246 37 269 37 C 288 37 302 37 312 37 L 312 61 L 8 61 Z" fill="url(#weatherFill)" />
      <Path d="M 8 37 C 35 38 60 38 85 37 C 108 36 123 34 146 34 C 169 34 186 33 205 34 C 228 35 246 37 269 37 C 288 37 302 37 312 37" fill="none" stroke="#fb6b1b" strokeWidth="2" />
      {labels.map((label, i) => <SvgText key={label} x={8 + i * 50.5} y="66" fontSize="7.5" fill="#5d636d" textAnchor="middle">{label}</SvgText>)}
    </Svg>
  </Panel>;
}

function SystemSize() {
  const items = [
    ['solarPanel', 'Solar panels', '108 · 59.4 kWp', '#27aa56'],
    ['power', 'Inverters', '1 · 30 kW', '#27aa56'],
    ['battery', 'Batteries', '1 · 75 kWh', '#2775c7'],
    ['grid', 'Smart meters', '0 · 0 kWh', '#64748b'],
    ['user', 'Homes', '0 · 0 kWh', '#64748b'],
  ];
  return <Panel style={{ padding: 15 }}>
    <Text style={{ color: '#151c29', fontSize: 17, fontWeight: '700' }}>System Size</Text>
    <View style={{ flexDirection: 'row', backgroundColor: '#f0f6fc', marginTop: 12, paddingVertical: 12, paddingHorizontal: 9, gap: 8 }}>
      {[["Installed Capacity", "30 kWh"], ["Solar Capacity", "59.40 kWp"], ["Battery Capacity", "75 kWh"]].map(([label, value]) => <View key={label} style={{ flex: 1, minWidth: 0 }}><Text numberOfLines={2} style={{ color: '#4b5a70', fontSize: 9, lineHeight: 12, minHeight: 25 }}>{label}</Text><Text numberOfLines={1} adjustsFontSizeToFit style={{ color: '#111827', fontSize: 15, fontWeight: '700', marginTop: 3 }}>{value}</Text></View>)}
    </View>
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginTop: 11 }}>
      {items.map(([icon, title, value, color]) => <View key={title} style={{ width: '48.5%', minHeight: 58, marginBottom: 8, paddingHorizontal: 10, paddingVertical: 9, backgroundColor: '#f8f9fb', flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <Icon name={icon} size={18} color={color} /><View style={{ flex: 1, minWidth: 0 }}><Text style={{ color: '#4b5a70', fontSize: 10 }}>{title}</Text><Text numberOfLines={1} style={{ color: '#111827', fontSize: 11, fontWeight: '700', marginTop: 3 }}>{value}</Text></View>
      </View>)}
    </View>
  </Panel>;
}

function Overview() {
  return <View style={{ paddingHorizontal: 14, paddingTop: 14 }}>
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
    <MetricCard title="SOLAR PRODUCTION" value="0.0" unit="kWh" note="Peak output active" icon="sun" iconBg="#fbf3e1" iconColor="#ba9c49" />
    <MetricCard title="CURRENT LOAD" value="0.0" unit="kWh" note="Live reading" icon="power" iconBg="#f1efff" iconColor="#6459bf" />
    <MetricCard title="BATTERY SOC" value="0" unit="%" icon="battery" iconBg="#e9f7f2" iconColor="#519786" />
    <MetricCard title="SYSTEM STATUS" value="—" unit="" note="no outage projected" icon="chart" iconBg="#f1f3f9" iconColor="#65749d" />
    </View>
    <Panel style={{ padding: 16 }}><Text style={{ color: '#151c29', fontSize: 15, fontWeight: '700' }}>Active Incidents</Text><View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 24 }}><View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: '#d94b9b', alignItems: 'center', justifyContent: 'center', marginRight: 10 }}><Icon name="alert" size={17} color="#fff" /></View><View><Text style={{ color: '#c83c4b', fontSize: 14, fontWeight: '700' }}>1 active alerts</Text><Text style={{ color: '#818996', fontSize: 11, marginTop: 4 }}>22/12/2026 15:12 PM</Text></View></View></Panel>
    <WeatherProfile />
    <Panel style={{ padding: 15 }}>
      <Text style={{ color: '#151c29', fontSize: 17, fontWeight: '700' }}>Solar Energy Generation</Text>
      <TouchableOpacity style={{ alignSelf: 'flex-start', borderWidth: 1, borderColor: '#e1e3e7', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 9, marginTop: 13 }}><Text style={{ color: '#353a43', fontSize: 12 }}>Last 3 Months  ⌄</Text></TouchableOpacity>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginTop: 9 }}>{[['Solar Coverage', '0.0%', '#56a96b'], ['Energy Generated', '0 kWh', '#3369cb'], ['Diesel Cost Avoided', '₦0', '#9955bd']].map(([label, value, color]) => <View key={label} style={{ width: '32%', minHeight: 62, borderRadius: 4, backgroundColor: '#f7f8fa', padding: 8, justifyContent: 'center' }}><Text numberOfLines={2} style={{ color: '#727a85', fontSize: 9 }}>{label}</Text><Text numberOfLines={1} adjustsFontSizeToFit style={{ color, fontSize: 14, fontWeight: '700', marginTop: 4 }}>{value}</Text></View>)}</View>
      <Text style={{ color: '#737b85', fontSize: 10, marginTop: 17 }}>Viewing data for  01 Oct 2026 - 31 Dec 2026</Text><EmptyGraph labels={['01 Oct', '02 Oct', '03 Oct', '04 Oct', '05 Oct', '06 Oct', '07 Oct']} />
    </Panel>
    <Panel style={{ padding: 18 }}><Text style={{ color: '#151c29', fontSize: 17, fontWeight: '700' }}>Power Profile</Text><Text style={{ color: '#4d5663', marginTop: 14, fontSize: 13 }}>22/12/2026</Text><View style={{ flexDirection: 'row', gap: 15, marginTop: 18 }}><Text style={{ color: '#57ad6a', fontSize: 11 }}>● Production (kW)</Text><Text style={{ color: '#4774dc', fontSize: 11 }}>● SOC (%)</Text></View><Text style={{ color: '#e0b425', fontSize: 11, marginTop: 8 }}>● Consumption (kW)</Text><View style={{ height: 130, justifyContent: 'center', alignItems: 'center' }}><Text style={{ color: '#717984', fontSize: 12 }}>No power profile data available for the selected date.</Text></View></Panel>
    <Panel style={{ padding: 18 }}><Text style={{ color: '#151c29', fontSize: 17, fontWeight: '700' }}>Total Load Analysis</Text><Text style={{ color: '#737b86', fontSize: 12, marginTop: 13 }}>December  ·  2026  ·  Bar Chart</Text><View style={{ height: 150, alignItems: 'center', justifyContent: 'center' }}><Text style={{ color: '#717984', fontSize: 12 }}>No load data available for December 2026</Text><Text style={{ color: '#8a919a', fontSize: 11, marginTop: 5 }}>Try selecting a different month or year</Text></View></Panel>
    <SystemSize />
  </View>;
}

export default function FacilityDetailScreen({ navigation, route }) {
  const selected = facilityRows.find((f) => f.id === route?.params?.facilityId) || template;
  const name = selected?.name || template.name;
  const [tab, setTab] = useState('Overview');
  const [sectionCreated, setSectionCreated] = useState(false);
  return <ScreenFrame navigation={navigation} title="Site manager" scroll={false}>
    <View style={{ backgroundColor: '#0B1F3A', paddingTop: 5, paddingBottom: 10, elevation: 4, shadowColor: '#000', shadowOpacity: 0.12, shadowRadius: 5 }}>
      <View style={{ height: 45, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 26 }}>
        <TouchableOpacity accessibilityLabel="Back to facilities" onPress={() => navigation.goBack()} style={{ width: 42, height: 40, justifyContent: 'center' }}><Text style={{ color: '#fff', fontSize: 25 }}>‹</Text></TouchableOpacity>
        <Text numberOfLines={1} style={{ color: '#fff', fontSize: 16, fontWeight: '600', marginLeft: 8, flexShrink: 1 }}>{name}</Text>
        <View style={{ backgroundColor: '#d84f52', paddingHorizontal: 9, paddingVertical: 3, borderRadius: 12, marginLeft: 8 }}><Text style={{ color: '#fff', fontSize: 10, fontWeight: '600' }}>Offline</Text></View>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 26 }}>
        {tabs.map((label) => <TouchableOpacity key={label} onPress={() => setTab(label)} style={{ minHeight: 47, paddingHorizontal: label === 'Event Scheduler' ? 12 : 7, marginRight: 9, justifyContent: 'center', borderBottomWidth: tab === label ? 2 : 0, borderBottomColor: '#fff' }}><Text style={{ color: tab === label ? '#fff' : '#9eafd1', fontSize: 12, fontWeight: tab === label ? '600' : '400' }}>{label}</Text></TouchableOpacity>)}
      </ScrollView>
    </View>
    <ScrollView style={{ flex: 1, backgroundColor: '#f8f8f8' }} contentContainerStyle={{ paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
      {tab === 'Overview' ? <Overview /> : null}
      {tab === 'Alerts' ? <View style={{ padding: 16, paddingTop: 18 }}><Text style={{ color: '#151c29', fontSize: 18, fontWeight: '700' }}>Alerts</Text><Text style={{ color: '#737b86', fontSize: 13, marginTop: 4 }}>Real-time system alerts and incidents.</Text><Panel style={{ marginTop: 16, minHeight: 190, justifyContent: 'center' }}><View style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: 8 }}><Text style={{ color: '#ad4e57', backgroundColor: '#fbecef', paddingHorizontal: 10, paddingVertical: 4, fontSize: 10, borderRadius: 12 }}>CRITICAL</Text><Text style={{ color: '#aa6a28', backgroundColor: '#fcf2e2', paddingHorizontal: 10, paddingVertical: 4, fontSize: 10, borderRadius: 12 }}>PENDING</Text></View><Text style={{ color: '#202631', fontSize: 13, marginTop: 18 }}>All battery packs are not reporting SOC data.</Text><Text style={{ color: '#747c86', fontSize: 11, marginTop: 10 }}>Type: BATTERY_LOW</Text><Text style={{ color: '#747c86', fontSize: 11, marginTop: 9 }}>9 months ago</Text></Panel></View> : null}
      {tab === 'Devices' ? <View style={{ padding: 12, paddingTop: 17 }}><Text style={{ color: '#1f2630', fontSize: 15, fontWeight: '700', marginBottom: 13 }}>INVERTERS (0)</Text>{[['Inverters','No inverter data available'],['Generation Per Inverter','No generation data available'],['Batteries','No batteries found'],['Inverter Battery Performance','No battery data available']].map(([title, empty])=><Panel key={title} style={{ minHeight: 155 }}><View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}><Icon name="power" size={17} color="#416bd0" /><Text style={{ color: '#151c29', fontSize: 15, fontWeight: '700' }}>{title}</Text></View><Text style={{ color: '#79818d', fontSize: 12, marginTop: 31 }}>{empty}</Text>{title === 'Batteries' ? <Text style={{ color: '#838b95', fontSize: 11, marginTop: 12 }}>0 TOTAL BATTERIES     0.0 % AVERAGE CHARGE</Text> : null}</Panel>)}</View> : null}
      {tab === 'Event Scheduler' ? <View style={{ padding: 12, paddingTop: 12 }}><Panel><Text style={{ color: '#151c29', fontSize: 17, fontWeight: '700' }}>Event Readiness Forecast</Text><Text style={{ color: '#737b86', fontSize: 12, marginTop: 8 }}>24-hour predictive analysis for scheduled events</Text><Text style={{ color: '#151c29', fontSize: 20, fontWeight: '700', marginTop: 24 }}>Scheduled Events</Text><Text style={{ color: '#737b86', fontSize: 12, marginTop: 4 }}>24 events scheduled · Click to view forecast</Text><View style={{ backgroundColor: '#fff', borderWidth: 1, borderColor: '#e8e9ec', borderRadius: 14, marginTop: 17, padding: 16 }}><Text style={{ color: '#202833', fontSize: 14, fontWeight: '700' }}>◷  Event Schedule</Text>{[['Event Date','22/12/2026'],['Start Time','09:00'],['End Time','17:00']].map(([label,value])=><View key={label} style={{ marginTop: 16 }}><Text style={{ color: '#4e5866', fontSize: 12, marginBottom: 6 }}>{label}</Text><View style={{ height: 39, borderRadius: 9, borderWidth: 1, borderColor: '#e4e6e8', justifyContent: 'center', paddingHorizontal: 12 }}><Text style={{ color: '#6f7885', fontSize: 14 }}>{value}</Text></View></View>)}<View style={{ backgroundColor: '#f6f7f9', borderRadius: 9, padding: 12, marginTop: 14 }}><Text style={{ color: '#4d5663', fontSize: 12 }}>Scheduled for 12/22/2026 · 09:00 – 17:00</Text><Text style={{ color: '#717a86', fontSize: 11, marginTop: 5 }}>Duration: 8 hours</Text></View><TouchableOpacity disabled style={{ marginTop: 12, height: 42, backgroundColor: '#8fa7d2', borderRadius: 9, alignItems: 'center', justifyContent: 'center' }}><Text style={{ color: '#fff', fontSize: 13 }}>Apply Schedule</Text></TouchableOpacity></View></Panel><Panel><Text style={{ color: '#151c29', fontSize: 16, fontWeight: '700' }}>24-Hour Forecast · 24 data points</Text><EmptyGraph labels={['0','4','8','12','16','20','23']} /><Text style={{ color: '#747d89', fontSize: 11 }}>Power (kW)   ·   Battery SOC (%)</Text></Panel></View> : null}
      {tab === 'Assign Grid' ? <View style={{ padding: 16, paddingTop: 18 }}><Text style={{ color: '#151c29', fontSize: 20, fontWeight: '700' }}>Assign Grids</Text><View style={{ height: 38, borderWidth: 1, borderColor: '#e1e3e6', borderRadius: 9, marginTop: 16, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 11, gap: 8 }}><Icon name="search" size={16} color="#8a929d" /><Text style={{ color: '#818994', fontSize: 13 }}>Search by name...</Text></View><Panel style={{ marginTop: 23, padding: 0, overflow: 'hidden' }}><View style={{ height: 49, flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderColor: '#e8e9ec', paddingHorizontal: 14 }}><Text style={{ width: 35, color: '#252b34', fontWeight: '600', fontSize: 12 }}>#</Text><Text style={{ flex: 1, color: '#252b34', fontWeight: '600', fontSize: 12 }}>Full Name</Text><Text style={{ flex: 1, color: '#252b34', fontWeight: '600', fontSize: 12 }}>Active Grids</Text><Text style={{ color: '#252b34', fontWeight: '600', fontSize: 12 }}>Actions</Text></View><View style={{ minHeight: 68, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14 }}><Text style={{ width: 35, color: '#4e5662', fontSize: 12 }}>1</Text><Text style={{ flex: 1, color: '#1c2431', fontSize: 12, fontWeight: '600' }}>Demo User</Text><Text style={{ flex: 1, color: '#0B1F3A', fontSize: 11, backgroundColor: '#eef3fb', overflow: 'hidden', borderRadius: 12, paddingHorizontal: 8, paddingVertical: 4, marginRight: 6 }}>7 Grids</Text><TouchableOpacity style={{ height: 34, borderRadius: 8, paddingHorizontal: 10, backgroundColor: '#479d75', flexDirection: 'row', alignItems: 'center', gap: 5 }}><Icon name="user" size={14} color="#fff" /><Text style={{ color: '#fff', fontSize: 11 }}>Assign Grid</Text></TouchableOpacity></View></Panel></View> : null}
      {tab === 'Sections' ? <View style={{ flex: 1 }}><TouchableOpacity onPress={() => setSectionCreated(!sectionCreated)} style={{ alignSelf: 'flex-end', marginTop: 8, marginRight: 8, height: 40, paddingHorizontal: 14, borderRadius: 18, flexDirection: 'row', alignItems: 'center', backgroundColor: '#0B1F3A', gap: 7 }}><Text style={{ color: '#fff', fontSize: 20 }}>＋</Text><Text style={{ color: '#fff', fontSize: 13, fontWeight: '600' }}>New section</Text></TouchableOpacity>{sectionCreated ? <Panel style={{ marginHorizontal: 16, marginTop: 14 }}><Text style={{ color: '#6d7785', fontSize: 12 }}>Create a section to get started.</Text><TouchableOpacity onPress={() => setSectionCreated(false)} style={{ alignSelf: 'flex-end', marginTop: 12 }}><Text style={{ color: '#0B1F3A', fontSize: 13 }}>Cancel</Text></TouchableOpacity></Panel> : <View style={{ flex: 1, minHeight: 270, alignItems: 'center', justifyContent: 'center' }}><Text style={{ color: '#535b67', fontSize: 13 }}>No sections yet</Text><Text style={{ color: '#9299a2', fontSize: 12, marginTop: 5 }}>Create a section to get started.</Text></View>}</View> : null}
    </ScrollView>
  </ScreenFrame>;
}
