import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import Icon from '../components/Icon';
import ScreenFrame from '../components/ScreenFrame';

const audits = [
  ['LDS INSTITUTE CALABAR', 'Etta Agbor Road Calabar Calabar Municipality', 'Cross River', '0', '0'],
  ['LDS UMUAHIA', 'Library Avenue Umu Obasi Umuahia North', 'Abia', '408.9', '38.66'],
  ['LDS PH MISSION HOME - NORTH', 'KM 103, East West road Eliogbolo Obio-Akpor', 'Rivers', '57.33', '17.92'],
  ['LDS NEW BENIN', 'Upper Sakponba Rd Benin Oredo', 'Edo', '150.4', '17.94'],
  ['LDS PH MISSION HOME - SOUTH', '4B Estate road Obia Obio-Akpor', 'Rivers', '266.5', '55.63'],
  ['LDS ATIMBO CALABAR', 'New Airport Road Idim Ita Calabar Municipality', 'Cross River', '0', '0'],
  ['LDS EGBEDA', 'Idimu road Egbeda Alimosho', 'Lagos', '236.85', '51.02'],
];

function donutSegment(startDegrees, endDegrees, color) {
  const center = 110;
  const outer = 98;
  const inner = 72;
  const point = (radius, degrees) => {
    const angle = (degrees - 90) * Math.PI / 180;
    return [center + radius * Math.cos(angle), center + radius * Math.sin(angle)];
  };
  const startOuter = point(outer, startDegrees);
  const endOuter = point(outer, endDegrees);
  const endInner = point(inner, endDegrees);
  const startInner = point(inner, startDegrees);
  const large = endDegrees - startDegrees > 180 ? 1 : 0;
  return <Path fill={color} d={`M ${startOuter[0]} ${startOuter[1]} A ${outer} ${outer} 0 ${large} 1 ${endOuter[0]} ${endOuter[1]} L ${endInner[0]} ${endInner[1]} A ${inner} ${inner} 0 ${large} 0 ${startInner[0]} ${startInner[1]} Z`} />;
}

function AuditStat({ title, value, note, icon, color }) {
  return <View style={{ flex: 1, minWidth: 0, minHeight: 102, backgroundColor: '#fff', borderRadius: 4, borderWidth: 1, borderColor: '#e8e8e8', paddingHorizontal: 10, paddingVertical: 11, justifyContent: 'space-between' }}>
    <Icon name={icon} size={18} color={color} />
    <Text numberOfLines={3} style={{ color: '#737e8e', fontSize: 10, lineHeight: 13, fontWeight: '600', marginTop: 4 }}>{title}</Text>
    <Text style={{ color: '#101827', fontSize: 22, fontWeight: '700', marginTop: 5 }}>{value}</Text>{note ? <Text numberOfLines={2} style={{ color: '#707987', fontSize: 9, marginTop: 2 }}>{note}</Text> : null}
  </View>;
}

export default function FacilityAuditScreen({ navigation }) {
  return <ScreenFrame navigation={navigation} title="Site Blueprint">
    <View style={{ paddingHorizontal: 0, paddingTop: 2 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
        <Text style={{ color: '#171f30', fontSize: 15, fontWeight: '700' }}>Portfolio overview</Text>
        <Text style={{ color: '#89919c', textAlign: 'right', fontSize: 11, lineHeight: 15 }}>Last updated{'\n'}Dec 22 2026</Text>
      </View>
      <View style={{ flexDirection: 'row', gap: 8, marginBottom: 4 }}>
        <AuditStat title="Total Facilities" value="7" icon="grid" color="#0B1F3A" />
        <AuditStat title="Solar Installed" value="6" icon="solar" color="#db9a77" />
        <AuditStat title="Facilities to Review" value="6" note="New data" icon="alert" color="#db3c48" />
      </View>

      <View style={{ backgroundColor: '#fff', borderRadius: 4, borderWidth: 1, borderColor: '#e7e8ea', marginTop: 8, marginBottom: 12, overflow: 'hidden' }}>
        <View style={{ paddingHorizontal: 16, paddingTop: 23, paddingBottom: 15 }}><Text style={{ color: '#151c29', fontWeight: '700', fontSize: 15 }}>All Facilities</Text><Text style={{ color: '#717985', fontSize: 12, marginTop: 3 }}>Click any row to view detailed site-level audit</Text></View>
        <ScrollView horizontal showsHorizontalScrollIndicator contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 9 }}>
          <View style={{ width: 885 }}>
            <View style={{ height: 42, flexDirection: 'row', alignItems: 'center', borderTopWidth: 1, borderBottomWidth: 1, borderColor: '#d9dee6' }}>
              {[['Facility Name', 190], ['Location', 245], ['State', 100], ['Solar', 80], ['Estimated Demand', 125], ['Peak Power Requirement', 145]].map(([label, width]) => <Text key={label} style={{ width, color: '#4c5b72', fontSize: 13, fontWeight: '600' }}>{label}</Text>)}
            </View>
            {audits.map((row) => <TouchableOpacity key={row[0]} accessibilityRole="button" accessibilityLabel={`${row[0]}, ${row[1]}, ${row[2]}, solar ${row[3]}, estimated demand ${row[4]}, peak power requirement ${row[5]}`} onPress={() => navigation.navigate('AuditFacility', { facilityName: row[0] })} style={{ minHeight: 57, flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderColor: '#d9dee6' }}>
              <Text numberOfLines={2} style={{ width: 190, paddingRight: 10, color: '#172033', fontSize: 13, fontWeight: '600' }}>{row[0]}</Text><Text numberOfLines={2} style={{ width: 245, paddingRight: 10, color: '#40526e', fontSize: 13 }}>{row[1]}</Text><Text style={{ width: 100, color: '#40526e', fontSize: 13 }}>{row[2]}</Text><View style={{ width: 80 }}><View style={{ width: 24, height: 24, borderRadius: 12, backgroundColor: '#d5f7e3', alignItems: 'center', justifyContent: 'center' }}><Icon name="check" size={15} color="#08a85a" strokeWidth={2.6} /></View></View><Text style={{ width: 125, color: '#40526e', fontSize: 13 }}>{row[3]}</Text><Text style={{ width: 145, color: '#40526e', fontSize: 13 }}>{row[4]}</Text>
            </TouchableOpacity>)}
          </View>
        </ScrollView>
      </View>

      <View style={{ backgroundColor: 'white', borderWidth: 1, borderColor: '#e7e8eb', borderRadius: 4, padding: 15, marginBottom: 12 }}>
        <Text style={{ color: '#151c29', fontSize: 20, fontWeight: '700' }}>Energy Mix Overview</Text>
        <View style={{ alignItems: 'center', paddingTop: 38, paddingBottom: 24 }}>
          <View style={{ width: 220, height: 220, alignItems: 'center', justifyContent: 'center' }}>
            <Svg width="220" height="220" viewBox="0 0 220 220">{donutSegment(-42, 9, '#58a873')}{donutSegment(13, 218, '#6d6c6a')}{donutSegment(222, 320, '#c9d4e5')}</Svg>
            <View style={{ position: 'absolute', alignItems: 'center' }}><Text style={{ color: '#101a31', fontSize: 35, fontWeight: '700' }}>7</Text><Text style={{ color: '#627794', fontSize: 14 }}>Facilities</Text></View>
          </View>
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'center', flexWrap: 'wrap', columnGap: 17, rowGap: 10 }}>
          {[["#58a873", "Solar Energy"], ["#6d6c6a", "Diesel Energy"], ["#dce3ed", "No Data Available"]].map(([color, label]) => <View key={label} style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}><View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: color }} /><Text style={{ color: '#455975', fontSize: 11, fontWeight: '600' }}>{label}</Text></View>)}
        </View>
        <Text style={{ color: '#8197b7', fontSize: 11, lineHeight: 17, textAlign: 'center', marginTop: 15 }}>Includes all facilities, including diesel-only sites and locations with partial or missing monitoring data.</Text>
        <Text style={{ color: '#151c29', fontSize: 16, fontWeight: '700', marginTop: 42 }}>Summary</Text>
        <Text style={{ color: '#344a68', fontSize: 14, lineHeight: 23, marginTop: 11 }}>Your portfolio includes <Text style={{ fontWeight: '700' }}>7 facilities</Text> with a mix of solar-enabled and diesel-powered sites. Currently, <Text style={{ fontWeight: '700' }}>1 facilities use solar</Text>, while <Text style={{ fontWeight: '700' }}>6 facilities remain diesel-dependent</Text>.</Text>
        <Text style={{ color: '#151c29', fontSize: 15, fontWeight: '700', marginTop: 25 }}>Portfolio Insights</Text>
        {['14 %  of facilities have adopted solar', '86 %  still rely on diesel', '29 %  have missing or incomplete data'].map(t => <Text key={t} style={{ color: '#344a68', fontSize: 13, lineHeight: 24 }}>•  {t}</Text>)}
        <Text style={{ color: '#151c29', fontSize: 15, fontWeight: '700', marginTop: 22 }}>Understanding the Chart</Text>
        <Text style={{ color: '#4d5663', fontSize: 13, lineHeight: 20, marginTop: 9 }}>The donut chart reflects the primary energy source for each audited facility, categorized by:</Text>
        {['Solar energy usage', 'Diesel dependence', 'Sites with no available data'].map(t => <Text key={t} style={{ color: '#4d5663', fontSize: 13, lineHeight: 24 }}>•  {t}</Text>)}
      </View>
    </View>
  </ScreenFrame>;
}
