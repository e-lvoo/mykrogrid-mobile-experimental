import React, { useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import Svg, { Line, Path, Text as SvgText } from 'react-native-svg';
import Icon from '../components/Icon';
import ScreenFrame from '../components/ScreenFrame';

const auditTemplate = {
  dailyEnergy: '408.90', nightEnergy: '194.96', peakDemand: '38.66', powerFactor: '0.997',
  solar: '338 panels', solarSub: '186 kW total capacity', inverter: '50 kW', inverterSub: '10% above peak demand',
  battery: '465 kWh storage', batterySub: 'For full night-time coverage', savings: '₦4,293,502.5',
};

function AuditMetric({ title, value, unit, icon }) {
  return <View style={{ width: '48.5%', minHeight: 92, backgroundColor: '#fff', borderRadius: 4, borderWidth: 1, borderColor: '#e8e9eb', marginBottom: 8, padding: 12, justifyContent: 'center' }}>
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}><Icon name={icon} size={16} color='#0B1F3A' /><Text style={{ color: '#6e7887', fontSize: 10, fontWeight: '600', flex: 1 }}>{title}</Text></View>
    <Text style={{ color: '#101827', fontSize: 23, fontWeight: '700', marginTop: 8 }}>{value} <Text style={{ color: '#77808b', fontSize: 12, fontWeight: '400' }}>{unit}</Text></Text>
  </View>;
}

function DetailChart({ title }) {
  return <View style={{ backgroundColor: '#fff', borderRadius: 4, borderWidth: 1, borderColor: '#e8eaed', padding: 15, marginBottom: 15 }}>
    <Text style={{ color: '#172033', fontSize: 13, fontWeight: '700' }}>{title}</Text>
    <Svg width="100%" height="180" viewBox="0 0 320 180" style={{ marginTop: 14 }}>
      {[24, 65, 106, 147].map(y => <Line key={y} x1="35" x2="312" y1={y} y2={y} stroke="#e8ebef" strokeDasharray="3 4" />)}
      <Line x1="35" x2="35" y1="18" y2="147" stroke="#aeb6c0" /><Line x1="35" x2="312" y1="147" y2="147" stroke="#aeb6c0" />
      <Path d="M35 123 C52 118 55 120 68 110 S94 97 106 106 S130 89 142 94 S160 102 173 79 S195 72 207 85 S227 61 239 68 S259 80 272 54 S296 54 312 39" fill="none" stroke="#426dc5" strokeWidth="2" />
      <Path d="M35 133 C52 130 57 135 70 126 S93 118 108 123 S130 114 144 119 S160 123 173 111 S194 106 208 113 S226 98 241 102 S260 110 274 94 S295 91 312 83" fill="none" stroke="#e1a839" strokeWidth="1.7" />
      <SvgText x="50" y="169" fontSize="9" fill="#77808b">Nov 01</SvgText><SvgText x="132" y="169" fontSize="9" fill="#77808b">Nov 10</SvgText><SvgText x="216" y="169" fontSize="9" fill="#77808b">Nov 20</SvgText><SvgText x="285" y="169" fontSize="9" fill="#77808b">Nov 27</SvgText>
    </Svg>
    <View style={{ flexDirection: 'row', gap: 16, marginTop: 4 }}><Text style={{ color: '#515b69', fontSize: 11 }}><Text style={{ color: '#426dc5' }}>●</Text> Phase A</Text><Text style={{ color: '#515b69', fontSize: 11 }}><Text style={{ color: '#e1a839' }}>●</Text> Phase B</Text><Text style={{ color: '#515b69', fontSize: 11 }}><Text style={{ color: '#58ad77' }}>●</Text> Phase C</Text></View>
  </View>;
}

export default function AuditFacilityScreen({ navigation, route }) {
  const facilityName = route?.params?.facilityName || 'LDS UMUAHIA';
  const [facilityMenu, setFacilityMenu] = useState(false);
  return <ScreenFrame navigation={navigation} title={facilityName} scroll={false} back>
    <ScrollView style={{ flex: 1, backgroundColor: '#F2F3EE' }} contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 17, paddingBottom: 32 }} showsVerticalScrollIndicator={false}>
      <Text style={{ color: '#151c29', fontSize: 22, lineHeight: 31, fontWeight: '700', marginTop: 4 }}>Audit Overview - {facilityName.replace('LDS ', 'LDS ')}</Text>
      <Text style={{ color: '#697382', fontSize: 13, lineHeight: 20, marginTop: 2, marginBottom: 12 }}>Data-driven energy usage audit and recommended system sizing</Text>

      <View style={{ backgroundColor: '#fff', borderRadius: 4, borderWidth: 1, borderColor: '#e6e8ea', padding: 18, marginBottom: 12 }}>
        <Text style={{ color: '#667181', fontSize: 11, marginBottom: 6 }}>Facility</Text>
        <TouchableOpacity onPress={() => setFacilityMenu(!facilityMenu)} style={{ height: 40, borderWidth: 1, borderColor: '#e0e2e5', borderRadius: 11, paddingHorizontal: 12, alignItems: 'center', flexDirection: 'row', gap: 10 }}><Icon name="search" size={17} color="#9ba3ae" /><View style={{ flex: 1 }}><Text style={{ color: '#182230', fontSize: 13 }}>{facilityName}</Text><Text style={{ color: '#78818c', fontSize: 9 }}>{facilityName} Stake Center</Text></View><Icon name="chevron" size={16} color="#9ba3ae" /></TouchableOpacity>
        {facilityMenu ? <View style={{ marginTop: 6, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10, backgroundColor: '#f7f8fa' }}><Text style={{ color: '#4f5a68', fontSize: 11 }}>{facilityName} Stake Center</Text></View> : null}
        <Text style={{ color: '#667181', fontSize: 11, marginTop: 18, marginBottom: 6 }}>Data Source</Text>
        <View style={{ height: 48, backgroundColor: '#dcf2df', borderWidth: 1, borderColor: '#91c99a', borderRadius: 11, justifyContent: 'center', paddingHorizontal: 10 }}><Text style={{ color: '#527e59', fontSize: 14 }}>Meter Installed</Text></View>
      </View>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 5 }}>
        <AuditMetric title="DAILY ENERGY" value={auditTemplate.dailyEnergy} unit="kWh/day" icon="solar" />
        <AuditMetric title="NIGHT ENERGY" value={auditTemplate.nightEnergy} unit="kWh/night" icon="battery" />
        <AuditMetric title="PEAK DEMAND" value={auditTemplate.peakDemand} unit="kW" icon="power" />
        <AuditMetric title="POWER FACTOR" value={auditTemplate.powerFactor} unit="Good" icon="chart" />
      </View>

      <Text style={{ color: '#151c29', fontSize: 18, fontWeight: '700', marginTop: 12, marginBottom: 12 }}>Detailed Power Analysis</Text>
      <DetailChart title="ACTIVE POWER (KW)" />
      <DetailChart title="TOTAL ACTIVE POWER (KVA)" />
      <DetailChart title="POWER FACTOR" />

      <Text style={{ color: '#151c29', fontSize: 18, fontWeight: '700', marginTop: 8, marginBottom: 12 }}>Recommended System Sizing</Text>
      {[
        ['SOLAR PANELS', auditTemplate.solar, auditTemplate.solarSub, 'solar'],
        ['INVERTER CAPACITY', auditTemplate.inverter, auditTemplate.inverterSub, 'power'],
        ['BATTERY STORAGE', auditTemplate.battery, auditTemplate.batterySub, 'battery'],
      ].map(([label, value, note, icon]) => <View key={label} style={{ backgroundColor: '#fff', borderRadius: 4, borderWidth: 1, borderColor: '#e7e8eb', marginBottom: 12, padding: 17, minHeight: 100 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 9 }}><Icon name={icon} size={18} color="#0B1F3A" /><Text style={{ color: '#616b79', fontSize: 11, fontWeight: '700' }}>{label}</Text></View>
        <Text style={{ color: '#172033', fontSize: 18, fontWeight: '700', marginTop: 12 }}>{value}</Text><Text style={{ color: '#727c89', fontSize: 12, marginTop: 3 }}>{note}</Text>
      </View>)}
      <View style={{ backgroundColor: '#fff', borderRadius: 4, borderWidth: 1, borderColor: '#e7e8eb', padding: 17, marginTop: 2 }}>
        <Text style={{ color: '#172033', fontSize: 16, fontWeight: '700' }}>Estimated Diesel Savings</Text><Text style={{ color: '#727c89', fontSize: 10, fontWeight: '700', marginTop: 19 }}>PROJECTED MONTHLY SAVINGS</Text><Text style={{ color: '#29944b', fontSize: 22, fontWeight: '700', marginTop: 5 }}>{auditTemplate.savings}</Text>
        <Text style={{ color: '#777f89', fontSize: 11, lineHeight: 17, marginTop: 18 }}>Disclaimer: Financial projections are estimates only and should not be used for investment decisions without detailed analysis. Consult with financial and technical advisors for project-specific evaluations.</Text>
      </View>
    </ScrollView>
  </ScreenFrame>;
}
