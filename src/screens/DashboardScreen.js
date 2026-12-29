import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Svg, { Circle, Line, Path, Text as SvgText } from 'react-native-svg';
import Icon from '../components/Icon';
import BatteryDisplay from '../components/BatteryDisplay';
import DailySolarGrid from '../components/DailySolarGrid';
import BottomNavigation from '../components/BottomNavigation';
import SiteHeader from '../components/SiteHeader';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const BLUE = '#0B1F3A';
const INK = '#101827';
const MUTED = '#667085';
const facilities = [
  { name: 'LDS INSTITUTE CALABAR', status: 'Online', address: 'Etta Agbor Road, Calabar Calabar Municipality Cross River', consumption: '0.00', soc: 0 },
];
const performance = [
  { name: 'LDS EGBEDA', coverage: '92.2%', load: '3410.67', diesel: '7.8%', grade: 'Excellent', bar: 92.2 },
  { name: 'LDS INSTITUTE CALABAR', coverage: '0.0%', load: '0', diesel: '100.0%', grade: 'Needs Attention', bar: 0 },
  { name: 'LDS UMUAHIA', coverage: '0.0%', load: '0', diesel: '100.0%', grade: 'Needs Attention', bar: 0 },
  { name: 'LDS PH MISSION HOME - NORTH', coverage: '0.0%', load: '0', diesel: '100.0%', grade: 'Needs Attention', bar: 0 },
  { name: 'LDS PH MISSION HOME - SOUTH', coverage: '0.0%', load: '0', diesel: '100.0%', grade: 'Needs Attention', bar: 0 },
  { name: 'LDS ATIMBO CALABAR', coverage: '0.0%', load: '0', diesel: '100.0%', grade: 'Needs Attention', bar: 0 },
  { name: 'LDS NEW BENIN', coverage: '-107.2%', load: '2298.33', diesel: '207.2%', grade: 'Needs Attention', bar: 0 },
];

function IconTile({ type, bg }) {
  return <View style={[styles.iconTile, { backgroundColor: bg }]}>
    {type === 'solar' ? <Svg width="54" height="54" viewBox="0 0 54 54">
      <Path d="M25 3 16 25h9l-5 15 20-24H29l4-13Z" fill="white" />
      <Path d="M7 32h39l4 15H3Zm4 4-2 7h7v-7Zm10 0v7h9v-7Zm13 0v7h7l-2-7Z" fill="white" />
      <Line x1="3" y1="49" x2="51" y2="49" stroke="white" strokeWidth="2" />
    </Svg> : type === 'money' ? <Text style={styles.iconText}>$</Text> : <Svg width="54" height="54" viewBox="0 0 54 54">
      <Path d="M46 6C25 7 11 14 10 29c-1 10 6 17 15 16 14-2 19-20 21-39Z" fill="white" />
      <Path d="M13 42c8-10 17-18 27-25" fill="none" stroke="#6386c0" strokeWidth="2.5" />
    </Svg>}
  </View>;
}

function Chart() {
  const width = 1740;
  const left = 56;
  const plotWidth = 1638;
  const top = 28;
  const plotHeight = 190;
  const coverageAnchors = [82, 66, 56, 52, -80, 38, -327, -90, -177, -35, -140, -230, -70, -145, -110, -155, -95, -130, -75, -180, -45, -115, -220, -95];
  const energyAnchors = [34, 48, 19, 36, 80, 63, 47, 17, 24, 22, 28, 24, 35, 29, 39, 30, 37, 31, 44, 36, 42, 34, 48, 53];
  const interpolate = (values, index) => {
    const at = index * (values.length - 1) / 82;
    const start = Math.floor(at);
    const fraction = at - start;
    return values[start] + ((values[Math.min(start + 1, values.length - 1)] - values[start]) * fraction);
  };
  const xFor = (i) => left + (i / 82) * plotWidth;
  const coverageY = (value) => top + ((100 - value) / 428) * plotHeight;
  const energyY = (value) => top + (1 - value / 100) * plotHeight;
  const coveragePath = Array.from({ length: 83 }, (_, i) => `${xFor(i)},${coverageY(interpolate(coverageAnchors, i))}`).join(' ');
  const energyPath = Array.from({ length: 83 }, (_, i) => `${xFor(i)},${energyY(interpolate(energyAnchors, i))}`).join(' ');
  const dates = Array.from({ length: 83 }, (_, i) => {
    const date = new Date(Date.UTC(2026, 9, 1 + i));
    return `${String(date.getUTCDate()).padStart(2, '0')} ${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][date.getUTCMonth()]}`;
  });
  return <ScrollView horizontal showsHorizontalScrollIndicator contentContainerStyle={styles.chartScroll}>
    <Svg width={width} height="326" viewBox={`0 0 ${width} 326`}>
      {[0, 1, 2, 3].map((tick) => { const y = top + (tick / 3) * plotHeight; return <Line key={tick} x1={left} y1={y} x2={left + plotWidth} y2={y} stroke="#e6eaf0" strokeDasharray="3 5" />; })}
      <Line x1={left} y1={top} x2={left} y2={top + plotHeight} stroke="#72bd8a" strokeWidth="1.2" />
      <Line x1={left + plotWidth} y1={top} x2={left + plotWidth} y2={top + plotHeight} stroke="#86a7ed" strokeWidth="1.2" />
      <Line x1={left} y1={top + plotHeight} x2={left + plotWidth} y2={top + plotHeight} stroke="#8c929b" />
      <Path d={`M ${coveragePath.replaceAll(' ', ' L ')}`} fill="none" stroke="#08bd66" strokeWidth="2.5" />
      <Path d={`M ${energyPath.replaceAll(' ', ' L ')}`} fill="none" stroke="#3978f6" strokeWidth="2.5" />
      {Array.from({ length: 12 }, (_, i) => i * 7).map((index) => <Circle key={`point-${index}`} cx={xFor(index)} cy={coverageY(interpolate(coverageAnchors, index))} r="3.5" fill="#fff" stroke="#08bd66" strokeWidth="1.8" />)}
      {dates.map((day, index) => <SvgText key={`${day}-${index}`} x={xFor(index) - 2} y="237" fontSize="9" fill="#59616d" rotation="-45" originX={xFor(index) - 2} originY="237">{day}</SvgText>)}
      {[100, -27.25, -177.25, -327.25].map((value, i) => <SvgText key={`coverage-tick-${value}`} x="3" y={top + (i / 3) * plotHeight + 3} fontSize="10" fill="#5ca979">{value}%</SvgText>)}
      {[600, 450, 300, 150, 0].map((value, i) => <SvgText key={`energy-tick-${value}`} x={left + plotWidth + 6} y={top + (i / 4) * plotHeight + 3} fontSize="10" fill="#6285d1">{value}</SvgText>)}
      <SvgText x="7" y="134" fontSize="10" fill="#5ca979" rotation="-90" originX="7" originY="134">Solar Coverage (%)</SvgText>
      <SvgText x={width - 11} y="134" fontSize="10" fill="#6285d1" rotation="90" originX={width - 11} originY="134">Energy (kWh)</SvgText>
      <SvgText x="290" y="304" fontSize="11" fill="#59616d">Solar Coverage (%)</SvgText>
      <SvgText x="1050" y="304" fontSize="11" fill="#59616d">Energy (kWh)</SvgText>
    </Svg>
  </ScrollView>;
}

function Metric({ title, value, note, color, bg }) {
  return <View style={[styles.metric, { backgroundColor: bg }]}>
    <Text style={styles.metricLabel}>{title}</Text>
    <Text style={[styles.metricValue, { color }]}>{value}</Text>
    <Text style={styles.metricNote}>{note}</Text>
  </View>;
}

function FacilityCard({ item }) {
  return <View style={styles.facilityCard}>
    <Text style={styles.facilityName}>{item.name}</Text>
    <View style={styles.statusLine}><View style={[styles.statusDot, { backgroundColor: item.status === 'Online' ? '#58ba71' : '#ef5350' }]} /><Text style={styles.statusText}>{item.status}</Text>{item.alerts ? <Text style={styles.alertText}>  {item.alerts}</Text> : null}</View>
    <Text style={styles.address}>{item.address}</Text>
    <View style={styles.statLine}><Text style={styles.statLabel}>Today's Consumption</Text><Text style={styles.statValue}>{item.consumption} kWh</Text></View>
    <View style={styles.statLine}><Text style={styles.statLabel}>Battery SOC</Text><Text style={[styles.statValue, { color: item.soc ? '#58b879' : '#d94c55' }]}>{item.soc}%</Text></View>
    <View style={styles.batteryTrack}><View style={[styles.batteryFill, { width: `${item.soc}%` }]} /></View>
  </View>;
}

export default function DashboardScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [period, setPeriod] = useState('Last 3 Months');
  const [sort, setSort] = useState('Rank (Best to Worst)');
  const [quick, setQuick] = useState(false);
  const [showSolarGrid, setShowSolarGrid] = useState(false);
  return <SafeAreaView edges={['top']} style={[styles.safe, { backgroundColor: BLUE }]}>
    <SiteHeader navigation={navigation} title="Site manager" />
    <ScrollView style={styles.page} contentContainerStyle={[styles.content, { paddingBottom: 76 + insets.bottom + 16 }]} showsVerticalScrollIndicator={false}>
      <View style={{ paddingHorizontal: 16, paddingTop: 14 }}>
        <Text style={styles.welcome}>Welcome back, Demo User</Text>
        <View style={styles.quickMenuAnchor}>
        <TouchableOpacity accessibilityRole="button" accessibilityState={{ expanded: quick }} style={styles.quickButton} onPress={() => setQuick(!quick)}><Icon name="plus" size={18} color="#fff" /><Text style={styles.quickLabel}>Quick Actions</Text><Icon name={quick ? 'chevronUp' : 'chevron'} size={15} color="#fff" /></TouchableOpacity>
        {quick ? <View style={styles.quickPanel}>
          <Text style={styles.quickPanelTitle}>ACTIONS</Text>
          <TouchableOpacity accessibilityRole="button" style={styles.quickActionRow} onPress={() => { setQuick(false); navigation.navigate('CreateClient'); }}>
            <View style={[styles.quickActionIcon, { backgroundColor: '#effbf7' }]}><Icon name="userPlus" size={18} color="#0c9d80" /></View>
            <View style={styles.quickActionCopy}><Text style={styles.quickActionTitle}>Create Client</Text><Text numberOfLines={1} style={styles.quickActionSubtitle}>Register a new client account</Text></View>
          </TouchableOpacity>
          <TouchableOpacity accessibilityRole="button" style={styles.quickActionRow} onPress={() => { setQuick(false); navigation.navigate('AssignGridToClient'); }}>
            <View style={[styles.quickActionIcon, { backgroundColor: '#f5f0ff' }]}><Icon name="link" size={18} color="#873bff" /></View>
            <View style={styles.quickActionCopy}><Text style={styles.quickActionTitle}>Assign Grid to Client</Text><Text numberOfLines={1} style={styles.quickActionSubtitle}>Link an existing grid to a client</Text></View>
          </TouchableOpacity>
        </View> : null}
        </View>
        <View style={styles.overviewStats}>
          <View style={styles.overviewKpi}><Icon name="grid" size={19} color="#0B1F3A" /><Text style={styles.overviewValue}>7</Text><Text numberOfLines={2} style={styles.overviewLabel}>Number of Sites</Text></View>
          <View style={styles.overviewKpi}><Icon name="cash" size={19} color="#0B1F3A" /><Text numberOfLines={1} adjustsFontSizeToFit style={styles.overviewValue}>₦622.29</Text><Text numberOfLines={2} style={styles.overviewLabel}>Total Savings</Text></View>
          <View style={styles.overviewKpi}><Icon name="leaf" size={19} color="#4FAE3A" /><Text numberOfLines={1} adjustsFontSizeToFit style={styles.overviewValue}>1.47 kg</Text><Text numberOfLines={2} style={styles.overviewLabel}>CO₂ Emissions Avoided</Text></View>
        </View>
      </View>

      <View style={{ marginHorizontal: 12, marginTop: 14, marginBottom: 4 }}><BatteryDisplay /></View>

      <View style={[styles.section, styles.usageSection]}>
        <Text style={styles.sectionTitle}>Usage Overview Across.</Text>
        <Text style={styles.sectionSubtitle}>all grid sites.</Text>
        <View style={styles.usageMetrics}>
          <View style={styles.usageMetric}><Text style={styles.usageLabel}>Total Energy Generated</Text><Text style={styles.usageValue}>80.06 MWh</Text></View>
          <View style={styles.usageMetric}><Text style={styles.usageLabel}>Installed Solar Capacity</Text><Text style={styles.usageValue}>62134.61 kWp</Text></View>
          <View style={styles.usageMetric}><Text style={styles.usageLabel}>Battery Capacity</Text><Text style={styles.usageValue}>725 kWh</Text></View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Solar Energy Generation</Text>
        <TouchableOpacity style={styles.select} onPress={() => setPeriod(period === 'Last 3 Months' ? 'Last Month' : 'Last 3 Months')}><Text style={styles.selectText}>{period}</Text><Text style={styles.selectArrow}>⌄</Text></TouchableOpacity>
        <View style={styles.solarMetricGrid}>
          <Metric title="Solar Coverage" value="-11.5%" note="Selected period" color="#59a96b" bg="#f3fcf5" />
          <Metric title="Energy Generated" value="6,423.67 kWh" note="Selected period" color="#3468d7" bg="#f5f8fc" />
          <Metric title="Diesel Cost Avoided" value="₦767,710.2" note="Selected period" color="#8f49ca" bg="#fcf8ff" />
        </View>
        <Text style={styles.dateText}>Viewing data for  01 Oct 2026 - 22 Dec 2026</Text>
        <Chart />
        <TouchableOpacity accessibilityRole="button" accessibilityState={{ expanded: showSolarGrid }} onPress={() => setShowSolarGrid(!showSolarGrid)} style={{ minHeight: 46, marginTop: 8, paddingHorizontal: 12, borderWidth: 1, borderColor: '#E3E6DE', borderRadius: 4, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Text style={{ color: '#536175', fontSize: 12, fontWeight: '600' }}>Daily solar energy · 01 Oct – 21 Dec</Text><Icon name={showSolarGrid ? 'chevronUp' : 'chevron'} size={17} color="#536175" />
        </TouchableOpacity>
        {showSolarGrid ? <View style={{ marginTop: 12 }}><DailySolarGrid /></View> : null}
      </View>

      <FacilityCard item={facilities[0]} />

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Facility Performance Comparison</Text>
        <Text style={styles.sectionSubtitle}>Portfolio-level insights across all facilities</Text>
        <TouchableOpacity style={styles.select} onPress={() => setPeriod(period === 'Last 3 Months' ? 'Last Month' : 'Last 3 Months')}><Text style={styles.selectText}>{period}</Text><Text style={styles.selectArrow}>⌄</Text></TouchableOpacity>
        <View style={styles.insightGrid}>
          <View style={[styles.insightCard, { backgroundColor: '#f0fbf3' }]}><Text style={styles.insightLabel}>TOP PERFORMERS</Text><Text style={[styles.insightValue, { color: '#398c4c' }]}>1 <Text style={styles.insightNote}>of 7 sites</Text></Text></View>
          <View style={[styles.insightCard, { backgroundColor: '#eef5fc' }]}><Text style={styles.insightLabel}>AVERAGE SOLAR USAGE</Text><Text style={[styles.insightValue, { color: '#0B1F3A' }]}>-2.15% <Text style={styles.insightNote}>selected period</Text></Text></View>
          <View style={[styles.insightCard, { backgroundColor: '#fffdeb' }]}><Text style={styles.insightLabel}>HIGH DIESEL</Text><Text style={[styles.insightValue, { color: '#a87819' }]}>6 <Text style={styles.insightNote}>of 7 sites</Text></Text></View>
        </View>
        <View style={styles.tableHeadWrap}><Text style={styles.facilityCount}>7 Facilities</Text><TouchableOpacity style={styles.select} onPress={() => setSort(sort === 'Rank (Best to Worst)' ? 'Name (A to Z)' : 'Rank (Best to Worst)')}><Text style={styles.selectText}>↕  {sort}</Text><Text style={styles.selectArrow}>⌄</Text></TouchableOpacity></View>
        <ScrollView horizontal showsHorizontalScrollIndicator contentContainerStyle={{ paddingBottom: 2 }}>
          <View style={styles.table}>
            <View style={styles.tableHeader}><Text style={styles.headerFacility}>FACILITY</Text><Text style={styles.headerCoverage}>SOLAR COVERAGE %</Text><Text style={styles.headerLoad}>AVG LOAD{'\n'}(MONTHLY)</Text><Text style={styles.headerDiesel}>DIESEL RELIANCE %</Text><Text style={styles.headerGrade}>GRADE</Text></View>
            {performance.map(row => <View style={styles.tableRow} key={row.name}>
              <Text style={styles.tableName}>{row.name}</Text>
              <View style={styles.coverageCell}><Text style={[styles.coverageValue, { color: row.bar >= 80 ? '#09b85b' : '#ed352f' }]}>{row.coverage}</Text><View style={styles.coverageTrack}><View style={[styles.coverageFill, { width: `${Math.min(Math.max(row.bar, 0), 100)}%`, backgroundColor: row.bar >= 80 ? '#09bd60' : '#e7edf4' }]} /></View></View>
              <Text style={styles.tableNumber}>{row.load}</Text>
              <Text style={[styles.tableNumber, { color: row.bar >= 80 ? '#09b85b' : '#eb342e' }]}>{row.diesel}</Text>
              <View style={styles.gradeCell}><View style={[styles.gradeIcon, { backgroundColor: row.grade === 'Excellent' ? '#e9f8ef' : '#fff1e9' }]}><Icon name={row.grade === 'Excellent' ? 'check' : 'alert'} size={14} color={row.grade === 'Excellent' ? '#0aa95a' : '#e98928'} /></View><Text numberOfLines={2} style={[styles.gradeText, { color: row.grade === 'Excellent' ? '#138e4f' : '#d75a36' }]}>{row.grade}</Text></View>
            </View>)}
          </View>
        </ScrollView>
        <View style={styles.legend}>
          <Text style={styles.legendTitle}>PERFORMANCE INDICATORS:</Text>
          <Text style={styles.legendLabel}>Solar Usage:</Text>
          <View style={styles.legendRow}><View style={[styles.legendDot, { backgroundColor: '#0abe66' }]} /><Text style={styles.legendLine}>≥ 80% (Excellent)</Text></View>
          <View style={styles.legendRow}><View style={[styles.legendDot, { backgroundColor: '#f3a314' }]} /><Text style={styles.legendLine}>55-79% (Moderate)</Text></View>
          <View style={styles.legendRow}><View style={[styles.legendDot, { backgroundColor: '#f1444d' }]} /><Text style={styles.legendLine}>&lt; 54% (Needs Improvement)</Text></View>
          <Text style={[styles.legendLabel, { marginTop: 28 }]}>Diesel Reliance:</Text>
          <View style={styles.legendRow}><Icon name="diesel" size={18} color="#09b661" /><Text style={styles.legendLine}>Low (&lt; 30%)</Text></View>
          <View style={styles.legendRow}><Icon name="diesel" size={18} color="#f2a116" /><Text style={styles.legendLine}>Medium (30–50%)</Text></View>
          <View style={styles.legendRow}><Icon name="diesel" size={18} color="#f1444d" /><Text style={styles.legendLine}>High (&gt; 50%)</Text></View>
        </View>
      </View>
    </ScrollView>
    <BottomNavigation navigation={navigation} activeRoute="Dashboard" />
  </SafeAreaView>;
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F2F3EE' }, page: { flex: 1, backgroundColor: '#F2F3EE' }, content: { paddingBottom: 96 },
  welcome: { color: '#536175', fontSize: 13, fontWeight: '500' }, quickMenuAnchor: { position: 'relative', zIndex: 10, elevation: 10, alignSelf: 'flex-start' }, quickButton: { marginTop: 10, flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', height: 40, minWidth: 170, paddingHorizontal: 14, gap: 9, borderRadius: 4, backgroundColor: '#0B1F3A' }, quickLabel: { color: 'white', fontSize: 14, fontWeight: '600', flex: 1 }, quickPanel: { position: 'absolute', zIndex: 11, elevation: 12, top: 48, left: 0, width: 280, maxWidth: 300, backgroundColor: '#fff', borderRadius: 8, borderWidth: 1, borderColor: '#E3E6DE', paddingTop: 10, paddingBottom: 5, shadowColor: '#0d1d38', shadowOpacity: 0.18, shadowRadius: 12, shadowOffset: { width: 0, height: 5 }, overflow: 'hidden' }, quickPanelTitle: { height: 24, paddingHorizontal: 13, color: '#93a0b1', fontSize: 9, letterSpacing: 1.1, fontWeight: '700' }, quickActionRow: { minHeight: 55, paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center', gap: 11 }, quickActionIcon: { width: 28, height: 28, borderRadius: 10, alignItems: 'center', justifyContent: 'center' }, quickActionCopy: { flex: 1, minWidth: 0 }, quickActionTitle: { color: '#172033', fontSize: 13, fontWeight: '700' }, quickActionSubtitle: { color: '#8a94a3', fontSize: 10, marginTop: 3 },
  overviewStats: { marginTop: 14, backgroundColor: '#fff', borderWidth: 1, borderColor: '#E3E6DE', borderRadius: 4, paddingHorizontal: 10, paddingVertical: 13, flexDirection: 'row', alignItems: 'flex-start' }, overviewKpi: { flex: 1, minWidth: 0, alignItems: 'center', gap: 5, paddingHorizontal: 4 }, overviewLabel: { color: '#536175', fontSize: 10, lineHeight: 13, textAlign: 'center' }, overviewValue: { color: '#0F1B2D', fontSize: 15, fontWeight: '700', marginTop: 1 },
  section: { marginHorizontal: 12, marginTop: 8, marginBottom: 12, padding: 17, backgroundColor: 'white', borderRadius: 4, borderWidth: 1, borderColor: '#E3E6DE', shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 3, elevation: 1 }, usageSection: { marginTop: 8, paddingTop: 18, minHeight: 0 }, sectionTitle: { color: INK, fontSize: 18, fontWeight: '700', lineHeight: 24 }, sectionSubtitle: { color: '#69717d', fontSize: 13, marginTop: 3 }, usageMetrics: { backgroundColor: '#f1f7fb', borderRadius: 4, marginTop: 14, paddingHorizontal: 11, paddingVertical: 13, flexDirection: 'row', gap: 10 }, usageMetric: { flex: 1, minWidth: 0, gap: 4 }, usageLabel: { color: '#707780', fontSize: 10, lineHeight: 13 }, usageValue: { color: '#111827', fontSize: 15, fontWeight: '700' },
  select: { minHeight: 38, paddingHorizontal: 12, borderWidth: 1, borderColor: '#dedede', borderRadius: 9, alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', marginTop: 16, marginBottom: 22, gap: 13, backgroundColor: 'white' }, selectText: { color: '#24262a', fontSize: 14 }, selectArrow: { color: '#8d9299', fontSize: 17 }, solarMetricGrid: { flexDirection: 'row', justifyContent: 'space-between', gap: 7 }, metric: { width: '32%', minHeight: 78, borderRadius: 4, borderWidth: 1, borderColor: '#e4e8ed', justifyContent: 'center', paddingHorizontal: 8, marginBottom: 8, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 3, elevation: 1 }, metricLabel: { color: '#747a82', fontSize: 9, lineHeight: 12 }, metricValue: { fontSize: 12, fontWeight: '700', marginTop: 5 }, metricNote: { color: '#747a82', fontSize: 8, marginTop: 3 }, dateText: { color: '#747a82', fontSize: 12, marginTop: 12, marginBottom: 12 }, chartScroll: { paddingBottom: 6 },
  facilityCard: { marginHorizontal: 8, marginTop: 0, marginBottom: 16, padding: 16, backgroundColor: 'white', borderRadius: 4, borderWidth: 1, borderColor: '#e6e6e6', shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 3, elevation: 1 }, facilityName: { color: INK, fontSize: 17, fontWeight: '700' }, statusLine: { flexDirection: 'row', alignItems: 'center', marginTop: 10 }, statusDot: { width: 8, height: 8, borderRadius: 4, marginRight: 8 }, statusText: { color: '#747a82', fontSize: 13 }, alertText: { color: '#df4c55', fontSize: 11 }, address: { color: '#747a82', fontSize: 13, lineHeight: 19, marginTop: 16, marginBottom: 8 }, statLine: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 }, statLabel: { color: '#747a82', fontSize: 13 }, statValue: { color: '#161a22', fontSize: 13, fontWeight: '700' }, batteryTrack: { height: 8, borderRadius: 5, backgroundColor: '#d4d5d6', marginTop: 10, overflow: 'hidden' }, batteryFill: { height: '100%', backgroundColor: '#58b879' },
  insightGrid: { flexDirection: 'row', justifyContent: 'space-between', gap: 7 }, insightCard: { flex: 1, minWidth: 0, minHeight: 82, borderRadius: 4, justifyContent: 'center', paddingHorizontal: 8 }, insightLabel: { color: '#515d6c', fontSize: 8, lineHeight: 11, fontWeight: '700', letterSpacing: 0.2 }, insightValue: { fontSize: 18, fontWeight: '700', marginTop: 5 }, insightNote: { color: '#667085', fontSize: 9, fontWeight: '400' }, tableHeadWrap: { marginTop: 16, paddingTop: 0, paddingBottom: 14, borderBottomWidth: 1, borderColor: '#e2e4e8' }, facilityCount: { color: '#555d6a', fontSize: 13, fontWeight: '700', marginBottom: 10 }, table: { width: 715, borderWidth: 1, borderColor: '#eaedf1', backgroundColor: 'white', shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 2, elevation: 1 }, tableHeader: { height: 81, backgroundColor: '#f7f9fc', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 23, borderBottomWidth: 1, borderColor: '#eceef1' }, headerFacility: { width: 142, color: '#586f91', fontSize: 10, fontWeight: '700', letterSpacing: 0.5 }, headerCoverage: { width: 172, color: '#586f91', fontSize: 10, fontWeight: '700', letterSpacing: 0.5 }, headerLoad: { width: 105, color: '#586f91', fontSize: 10, fontWeight: '700', letterSpacing: 0.5, lineHeight: 16 }, headerDiesel: { width: 145, color: '#586f91', fontSize: 10, fontWeight: '700', letterSpacing: 0.5 }, headerGrade: { width: 140, color: '#586f91', fontSize: 10, fontWeight: '700', letterSpacing: 0.5 }, tableRow: { minHeight: 82, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 23, borderBottomWidth: 1, borderColor: '#f1f1f1' }, tableName: { width: 142, paddingRight: 12, color: '#172033', fontSize: 13, fontWeight: '700', lineHeight: 22 }, coverageCell: { width: 172, justifyContent: 'center', paddingRight: 14 }, coverageValue: { fontSize: 13, fontWeight: '600' }, coverageTrack: { height: 8, backgroundColor: '#edf1f5', borderRadius: 5, marginTop: 6, overflow: 'hidden', width: '100%' }, coverageFill: { height: 8, backgroundColor: '#55bf68', borderRadius: 5 }, tableNumber: { width: 105, color: '#677d9d', fontSize: 13 }, gradeCell: { width: 140, flexDirection: 'row', alignItems: 'center', gap: 7 }, gradeIcon: { width: 24, height: 24, borderRadius: 12, alignItems: 'center', justifyContent: 'center' }, gradeText: { fontSize: 11, fontWeight: '600', flex: 1 },
  legend: { marginTop: 32, borderTopWidth: 1, borderColor: '#e5e5e5', paddingTop: 28, paddingBottom: 14 }, legendTitle: { color: '#5f7594', fontSize: 10, fontWeight: '700', letterSpacing: 0.8, marginBottom: 18 }, legendLabel: { color: '#374b66', fontSize: 12, fontWeight: '700', marginBottom: 12 }, legendRow: { minHeight: 24, flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 2 }, legendDot: { width: 12, height: 12, borderRadius: 6 }, legendLine: { color: '#445a78', fontSize: 11 },
});
