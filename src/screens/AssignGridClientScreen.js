import React, { useMemo, useState } from 'react';
import { Modal, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import Icon from '../components/Icon';
import ScreenFrame from '../components/ScreenFrame';

const grids = ['LDS EGBEDA', 'LDS INSTITUTE CALABAR', 'LDS UMUAHIA', 'LDS PH MISSION HOME - NORTH', 'LDS PH MISSION HOME - SOUTH', 'LDS ATIMBO CALABAR', 'LDS NEW BENIN'];

export default function AssignGridClientScreen({ navigation }) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [gridQuery, setGridQuery] = useState('');
  const [selected, setSelected] = useState([]);
  const [draft, setDraft] = useState([]);
  const visibleGrids = useMemo(() => grids.filter(name => name.toLowerCase().includes(gridQuery.toLowerCase())), [gridQuery]);
  const toggle = (name, list, setter) => setter(list.includes(name) ? list.filter(item => item !== name) : [...list, name]);
  return <ScreenFrame navigation={navigation} title="Assign Grids" back>
    <View style={{ padding: 16 }}>
      <Text style={{ color: '#182232', fontSize: 21, fontWeight: '700' }}>Assign Grids</Text>
      <Text style={{ color: '#737d8a', fontSize: 13, marginTop: 5, marginBottom: 17 }}>Manage organization members and their grid assignments.</Text>
      <View style={{ height: 42, borderWidth: 1, borderColor: '#dfe3e8', borderRadius: 9, backgroundColor: '#fff', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 11, gap: 8 }}><Icon name="search" size={17} color="#808a96" /><TextInput value={query} onChangeText={setQuery} placeholder="Search by name..." placeholderTextColor="#929aa5" style={{ flex: 1, color: '#202833', fontSize: 14 }} /></View>
      <View style={{ backgroundColor: '#fff', borderWidth: 1, borderColor: '#e5e8ec', borderRadius: 12, marginTop: 14, overflow: 'hidden' }}>
        <View style={{ height: 44, backgroundColor: '#f7f9fc', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 13, borderBottomWidth: 1, borderColor: '#e7eaef' }}><Text style={{ width: 34, color: '#697486', fontSize: 11, fontWeight: '700' }}>#</Text><Text style={{ flex: 1, color: '#697486', fontSize: 11, fontWeight: '700' }}>FULL NAME</Text><Text style={{ width: 86, color: '#697486', fontSize: 11, fontWeight: '700' }}>ACTIVE GRIDS</Text><Text style={{ color: '#697486', fontSize: 11, fontWeight: '700' }}>ACTIONS</Text></View>
        {'demo user'.includes(query.toLowerCase()) ? <View style={{ minHeight: 64, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 13 }}><Text style={{ width: 34, color: '#697486', fontSize: 13 }}>1</Text><Text style={{ flex: 1, color: '#202833', fontSize: 13, fontWeight: '600' }}>Demo User</Text><Text style={{ width: 86, color: '#5d6878', fontSize: 13 }}>{selected.length || 7} Grids</Text><TouchableOpacity onPress={() => { setDraft([...selected]); setOpen(true); }} style={{ paddingHorizontal: 9, height: 32, backgroundColor: '#0B1F3A', borderRadius: 7, alignItems: 'center', justifyContent: 'center' }}><Text style={{ color: '#fff', fontSize: 11, fontWeight: '600' }}>Assign Grid</Text></TouchableOpacity></View> : <Text style={{ color: '#78818d', padding: 18, fontSize: 13 }}>No members found.</Text>}
      </View>
    </View>
    <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
      <View style={{ flex: 1, backgroundColor: 'rgba(12,20,34,0.48)', justifyContent: 'center', padding: 22 }}>
        <View style={{ maxHeight: '82%', backgroundColor: '#fff', borderRadius: 14, overflow: 'hidden' }}>
          <View style={{ padding: 17, borderBottomWidth: 1, borderColor: '#e9ebef', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}><View><Text style={{ color: '#182232', fontSize: 17, fontWeight: '700' }}>Manage Grid Access</Text><Text style={{ color: '#7a8390', fontSize: 12, marginTop: 4 }}>Demo User</Text></View><TouchableOpacity accessibilityLabel="Close" onPress={() => setOpen(false)}><Text style={{ color: '#697486', fontSize: 24 }}>×</Text></TouchableOpacity></View>
          <View style={{ margin: 14, height: 40, borderWidth: 1, borderColor: '#dfe3e8', borderRadius: 8, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, gap: 8 }}><Icon name="search" size={16} color="#818b97" /><TextInput value={gridQuery} onChangeText={setGridQuery} placeholder="Search grids..." placeholderTextColor="#929aa5" style={{ flex: 1, color: '#202833', fontSize: 13 }} /></View>
          <ScrollView style={{ paddingHorizontal: 14 }} keyboardShouldPersistTaps="handled">{visibleGrids.map(name => <TouchableOpacity key={name} onPress={() => toggle(name, draft, setDraft)} style={{ minHeight: 48, borderBottomWidth: 1, borderColor: '#f0f1f3', flexDirection: 'row', alignItems: 'center', gap: 10 }}><View style={{ width: 19, height: 19, borderWidth: 1, borderColor: draft.includes(name) ? '#0B1F3A' : '#cbd1d8', borderRadius: 4, backgroundColor: draft.includes(name) ? '#0B1F3A' : '#fff', alignItems: 'center', justifyContent: 'center' }}>{draft.includes(name) ? <Text style={{ color: '#fff', fontSize: 13 }}>✓</Text> : null}</View><Text style={{ flex: 1, color: '#293342', fontSize: 12, fontWeight: '600' }}>{name}</Text><Text style={{ color: '#bd4a4a', fontSize: 10, fontWeight: '600' }}>{selected.includes(name) && !draft.includes(name) ? 'WILL BE UNLINKED' : draft.includes(name) ? 'ACTIVE' : ''}</Text></TouchableOpacity>)}</ScrollView>
          <View style={{ padding: 14, borderTopWidth: 1, borderColor: '#e9ebef', flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', gap: 10 }}><Text style={{ color: '#6d7784', fontSize: 11, marginRight: 'auto' }}>{draft.length} Active</Text><TouchableOpacity onPress={() => setOpen(false)} style={{ height: 38, paddingHorizontal: 13, borderWidth: 1, borderColor: '#dfe3e8', borderRadius: 7, justifyContent: 'center' }}><Text style={{ color: '#4d5765', fontSize: 12 }}>Cancel</Text></TouchableOpacity><TouchableOpacity onPress={() => { setSelected([...draft]); setOpen(false); }} style={{ height: 38, paddingHorizontal: 13, backgroundColor: '#0B1F3A', borderRadius: 7, justifyContent: 'center' }}><Text style={{ color: '#fff', fontSize: 12, fontWeight: '600' }}>Save Changes ({draft.length} Active)</Text></TouchableOpacity></View>
        </View>
      </View>
    </Modal>
  </ScreenFrame>;
}
