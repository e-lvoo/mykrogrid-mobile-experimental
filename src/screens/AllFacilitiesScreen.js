import React, { useMemo, useState } from 'react';
import { ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Icon from '../components/Icon';
import ScreenFrame from '../components/ScreenFrame';

export const facilityRows = [
  { id: '40476db6-e8ce-407f-92cd-eac54989fc95', name: 'LDS INSTITUTE CALABAR', address: 'Etta Agbor Road Calabar', region: 'Calabar Municipality Cross River', online: true, alerts: 0, generation: '0', soc: 0, consumption: '0.00' },
  { id: 'um-01', name: 'LDS UMUAHIA', address: 'Library Avenue Umu Obasi', region: 'Umuahia North Abia', online: false, alerts: 1, generation: '0', soc: 0, consumption: '0.00' },
  { id: 'ph-north', name: 'LDS PH MISSION HOME - NORTH', address: 'KM 103, East West road Eliogbolo', region: 'Obio-Akpor Rivers', online: true, alerts: 0, generation: '0', soc: 0, consumption: '0.00' },
  { id: 'benin', name: 'LDS NEW BENIN', address: 'Upper Sakponba Rd Benin', region: 'Oredo Edo', online: true, alerts: 0, generation: '88', soc: 99, consumption: '33.00' },
  { id: 'ph-south', name: 'LDS PH MISSION HOME - SOUTH', address: '4B Estate road Obia', region: 'Obio-Akpor Rivers', online: true, alerts: 0, generation: '0', soc: 0, consumption: '0.00' },
  { id: 'atimbo', name: 'LDS ATIMBO CALABAR', address: 'New Airport Road Idim Ita', region: 'Calabar Municipality Cross River', online: true, alerts: 0, generation: '0', soc: 0, consumption: '0.00' },
  { id: 'egbeda', name: 'LDS EGBEDA', address: 'Idimu road Egbeda', region: 'Alimosho Lagos', online: true, alerts: 0, generation: '106', soc: 99, consumption: '47.00' },
];

function KPI({ label, value, unit }) {
  return <View style={{ width: '48%', minHeight: 66, justifyContent: 'center', paddingHorizontal: 11, marginBottom: 8, borderWidth: 1, borderColor: '#E3E6DE', borderRadius: 4, backgroundColor: '#fff' }}><Text style={{ color: '#657186', fontSize: 10 }}>{label}</Text><Text style={{ color: '#0F1B2D', fontSize: 17, fontWeight: '700', marginTop: 3 }}>{value} <Text style={{ fontSize: 11, fontWeight: '400' }}>{unit}</Text></Text></View>;
}

export default function AllFacilitiesScreen({ navigation }) {
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState(false);
  const [filter, setFilter] = useState('All');
  const [sort, setSort] = useState(false);
  const [summaryOpen, setSummaryOpen] = useState(false);
  const rows = useMemo(() => {
    let value = facilityRows.filter(f => `${f.name} ${f.address} ${f.region}`.toLowerCase().includes(query.toLowerCase()));
    if (filter === 'Online') value = value.filter(f => f.online);
    if (filter === 'Offline') value = value.filter(f => !f.online);
    if (sort) value = [...value].reverse();
    return value;
  }, [query, filter, sort]);
  return <ScreenFrame navigation={navigation} title="All Grids">
    <View style={{ margin: 0, padding: 15, backgroundColor: 'white', borderWidth: 1, borderColor: '#E3E6DE', borderRadius: 4 }}>
      <TouchableOpacity accessibilityRole="button" accessibilityState={{ expanded: summaryOpen }} onPress={() => setSummaryOpen(!summaryOpen)} style={{ minHeight: 36, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <View><Text style={{ color: '#172033', fontSize: 14, fontWeight: '700' }}>Portfolio summary</Text><Text style={{ color: '#727984', fontSize: 11, marginTop: 2 }}>{summaryOpen ? 'Key production and capacity metrics' : '4 metrics · tap to expand'}</Text></View><Icon name={summaryOpen ? 'chevronUp' : 'chevron'} size={18} color="#536175" />
      </TouchableOpacity>
      {summaryOpen ? <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginTop: 12 }}>
        <KPI label="Installed Capacity" value="62134.61" unit="kWp" />
        <KPI label="Daily Production" value="164" unit="kWh" />
        <KPI label="Total Production" value="0" unit="kWh" />
        <KPI label="CO₂ Emissions Avoided" value="1.47" unit="kg" />
      </View> : null}
    </View>
    <View style={{ margin: 0, marginTop: 2, padding: 15, backgroundColor: 'white', borderWidth: 1, borderColor: '#E3E6DE', borderRadius: 4 }}>
      <Text style={{ color: '#172033', fontSize: 17, fontWeight: '700' }}>All Facilities</Text>
      <Text style={{ color: '#727984', fontSize: 12, marginTop: 3, marginBottom: 15 }}>List of grids</Text>
      <View style={{ height: 38, borderWidth: 1, borderColor: '#dedfe2', borderRadius: 9, paddingHorizontal: 11, flexDirection: 'row', alignItems: 'center', gap: 8 }}><Icon name="search" size={17} color="#848b95" /><TextInput value={query} onChangeText={setQuery} placeholder="Search by name, address" placeholderTextColor="#777d87" style={{ flex: 1, height: '100%', fontSize: 14, color: '#222' }} /></View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 9, marginBottom: 24 }}>
        <TouchableOpacity onPress={() => setFilters(!filters)} style={{ height: 34, flex: 1, borderWidth: 1, borderColor: '#e1e2e5', borderRadius: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: '#fafafa' }}><Icon name="filter" size={16} color="#262b33" /><Text style={{ color: '#20242a', fontWeight: '600', fontSize: 13 }}>Filters{filter !== 'All' ? ` · ${filter}` : ''}</Text></TouchableOpacity>
        <TouchableOpacity onPress={() => setSort(!sort)} style={{ width: 34, height: 34, alignItems: 'center', justifyContent: 'center' }}><Icon name="more" size={19} color="#252a32" /></TouchableOpacity>
      </View>
      {filters ? <View style={{ flexDirection: 'row', gap: 8, marginTop: -13, marginBottom: 15 }}>{['All', 'Online', 'Offline'].map(f => <TouchableOpacity key={f} onPress={() => { setFilter(f); setFilters(false); }} style={{ borderRadius: 16, paddingHorizontal: 12, paddingVertical: 7, backgroundColor: f === filter ? '#e9effc' : '#f4f5f7' }}><Text style={{ color: '#0B1F3A', fontSize: 12 }}>{f}</Text></TouchableOpacity>)}</View> : null}
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <View style={{ minWidth: 660, borderWidth: 1, borderColor: '#dfe3e9', borderRadius: 12, overflow: 'hidden', backgroundColor: '#f8fafc' }}>
          <View style={{ height: 42, backgroundColor: '#f0f4fa', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, borderBottomWidth: 1, borderColor: '#d9dfe8' }}>
            <TouchableOpacity onPress={() => setSort(!sort)} style={{ width: 285 }}><Text style={{ color: '#344154', fontSize: 12, fontWeight: '600' }}>Name ↕</Text></TouchableOpacity><Text style={{ width: 100, color: '#344154', fontSize: 12, fontWeight: '600' }}>Alerts</Text><Text style={{ width: 125, color: '#344154', fontSize: 12, fontWeight: '600' }}>Generation (kWh)</Text><Text style={{ width: 105, color: '#344154', fontSize: 12, fontWeight: '600' }}>Battery SOC</Text>
          </View>
          {rows.map(f => <TouchableOpacity key={f.id} onPress={() => navigation.navigate('FacilityDetail', { facilityId: f.id })} style={{ minHeight: 60, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, borderBottomWidth: 1, borderColor: '#dfe3e9' }}>
            <View style={{ width: 285, paddingRight: 12 }}><Text style={{ color: '#172033', fontSize: 14, fontWeight: '600' }}>{f.name}</Text><Text style={{ color: '#66758d', fontSize: 12, marginTop: 3 }}>{f.address}</Text></View>
            <View style={{ width: 100 }}><View style={{ minWidth: f.alerts ? 44 : 34, height: 23, alignSelf: 'flex-start', borderRadius: 13, borderWidth: 1, borderColor: '#d8dfeb', backgroundColor: '#e9eef6', paddingHorizontal: 7, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7 }}><View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: '#344258' }} />{f.alerts ? <Text style={{ color: '#344258', fontSize: 12 }}>{f.alerts}</Text> : null}</View></View>
            <Text style={{ width: 125, color: '#101820', fontSize: 15 }}>{f.generation}</Text><View style={{ width: 105, paddingRight: 5 }}><Text style={{ color: f.soc > 0 ? '#218c50' : '#414752', fontSize: 12, marginBottom: 5 }}>{f.soc}%</Text><View accessibilityLabel={`Battery state of charge ${f.soc}%`} style={{ height: 5, width: '100%', backgroundColor: '#e9edf2', borderRadius: 3, overflow: 'hidden' }}><View style={{ width: `${Math.max(0, Math.min(100, f.soc))}%`, height: '100%', backgroundColor: '#20bd68', borderRadius: 3 }} /></View></View>
          </TouchableOpacity>)}
        </View>
      </ScrollView>
      {rows.length === 0 ? <Text style={{ padding: 20, color: '#777' }}>No facilities found.</Text> : null}
    </View>
  </ScreenFrame>;
}
