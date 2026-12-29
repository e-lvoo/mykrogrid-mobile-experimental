import React, { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import Brand from '../components/Brand';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  return <SafeAreaView edges={['top', 'bottom']} style={{ flex: 1, backgroundColor: '#0B1F3A' }}><LinearGradient colors={['#0B1F3A', '#0B1F3A']} style={{ flex: 1, justifyContent: 'center', padding: 24 }}>
    <View style={{ alignItems: 'center', marginBottom: 35 }}><Brand /></View>
    <View style={{ backgroundColor: 'white', borderRadius: 4, padding: 22, borderWidth: 1, borderColor: '#E3E6DE' }}>
      <Text style={{ color: '#172033', fontSize: 25, fontWeight: '700' }}>Welcome Back</Text>
      <Text style={{ color: '#737b86', marginTop: 8, marginBottom: 24 }}>Sign in to your account to continue</Text>
      <Text style={{ color: '#344054', fontSize: 13, marginBottom: 7 }}>Email Address</Text>
      <TextInput value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" placeholder="Enter your email" style={{ height: 48, borderWidth: 1, borderColor: '#dfe2e7', borderRadius: 4, paddingHorizontal: 13, marginBottom: 16 }} />
      <Text style={{ color: '#344054', fontSize: 13, marginBottom: 7 }}>Password</Text>
      <TextInput value={password} onChangeText={setPassword} secureTextEntry placeholder="Enter your password" style={{ height: 48, borderWidth: 1, borderColor: '#dfe2e7', borderRadius: 4, paddingHorizontal: 13 }} />
      <TouchableOpacity onPress={() => navigation.replace('Dashboard')} style={{ height: 48, borderRadius: 4, alignItems: 'center', justifyContent: 'center', backgroundColor: '#0B1F3A', marginTop: 24 }}><Text style={{ color: 'white', fontWeight: '700' }}>Sign In</Text></TouchableOpacity>
    </View>
  </LinearGradient></SafeAreaView>;
}
