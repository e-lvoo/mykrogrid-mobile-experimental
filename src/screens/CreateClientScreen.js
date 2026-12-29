import React, { useState } from 'react';
import { Alert, Text, TextInput, TouchableOpacity, View } from 'react-native';
import ScreenFrame from '../components/ScreenFrame';

const fieldStyle = { height: 46, borderWidth: 1, borderColor: '#dfe3e8', backgroundColor: '#fff', borderRadius: 8, paddingHorizontal: 12, color: '#182232', fontSize: 14 };

export default function CreateClientScreen({ navigation }) {
  const [values, setValues] = useState({ first: '', last: '', email: '' });
  const [role, setRole] = useState('Client');
  const [grid, setGrid] = useState('Select grid');
  const update = (key, value) => setValues(current => ({ ...current, [key]: value }));
  const field = (label, key, placeholder, keyboardType = 'default') => <View style={{ marginTop: 17 }} key={key}><Text style={{ color: '#313a49', fontSize: 13, fontWeight: '600', marginBottom: 7 }}>{label}</Text><TextInput value={values[key]} onChangeText={value => update(key, value)} placeholder={placeholder} placeholderTextColor="#929aa5" keyboardType={keyboardType} autoCapitalize={keyboardType === 'email-address' ? 'none' : 'words'} style={fieldStyle} /></View>;
  return <ScreenFrame navigation={navigation} title="Create Client" back>
    <View style={{ padding: 16 }}>
      <TouchableOpacity onPress={() => navigation.navigate('Dashboard')} style={{ alignSelf: 'flex-start', paddingVertical: 7 }}><Text style={{ color: '#0B1F3A', fontSize: 13, fontWeight: '600' }}>‹  Back to Dashboard</Text></TouchableOpacity>
      <View style={{ backgroundColor: '#fff', borderWidth: 1, borderColor: '#e5e7eb', borderRadius: 14, padding: 18, marginTop: 10 }}>
        <Text style={{ color: '#182232', fontSize: 20, fontWeight: '700' }}>Register New Client</Text>
        <Text style={{ color: '#747d89', fontSize: 13, lineHeight: 19, marginTop: 6 }}>Fill in the details below to add a new member to your organization.</Text>
        {field('First Name', 'first', 'Enter first name')}
        {field('Last Name', 'last', 'Enter last name')}
        {field('Email Address', 'email', 'Enter email address', 'email-address')}
        <View style={{ marginTop: 17 }}><Text style={{ color: '#313a49', fontSize: 13, fontWeight: '600', marginBottom: 7 }}>Assign Role</Text><TouchableOpacity onPress={() => setRole(role === 'Client' ? 'Admin' : 'Client')} style={{ ...fieldStyle, justifyContent: 'center' }}><Text style={{ color: '#26303e', fontSize: 14 }}>{role}  ⌄</Text></TouchableOpacity></View>
        <View style={{ marginTop: 17 }}><Text style={{ color: '#313a49', fontSize: 13, fontWeight: '600', marginBottom: 7 }}>Assign Grid</Text><TouchableOpacity onPress={() => setGrid(grid === 'Select grid' ? 'LDS UMUAHIA' : 'Select grid')} style={{ ...fieldStyle, justifyContent: 'center' }}><Text style={{ color: grid === 'Select grid' ? '#87909b' : '#26303e', fontSize: 14 }}>{grid}  ⌄</Text></TouchableOpacity></View>
        <View style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: 10, marginTop: 23 }}>
          <TouchableOpacity onPress={() => navigation.navigate('Dashboard')} style={{ height: 42, paddingHorizontal: 17, borderRadius: 8, borderWidth: 1, borderColor: '#dce0e5', justifyContent: 'center' }}><Text style={{ color: '#424b58', fontWeight: '600' }}>Cancel</Text></TouchableOpacity>
          <TouchableOpacity onPress={() => Alert.alert('Client details ready', 'Client registration is not connected to the live service in this replica.')} style={{ height: 42, paddingHorizontal: 17, borderRadius: 8, backgroundColor: '#0B1F3A', justifyContent: 'center' }}><Text style={{ color: '#fff', fontWeight: '600' }}>Create Client</Text></TouchableOpacity>
        </View>
      </View>
    </View>
  </ScreenFrame>;
}
