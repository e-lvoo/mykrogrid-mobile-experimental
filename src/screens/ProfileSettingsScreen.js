import React from 'react';
import { Text, View } from 'react-native';
import ScreenFrame from '../components/ScreenFrame';

export default function ProfileSettingsScreen({ navigation }) {
  return <ScreenFrame navigation={navigation} title="Profile Settings" back>
    <View style={{ margin: 18, padding: 20, backgroundColor: 'white', borderRadius: 4, borderWidth: 1, borderColor: '#e7e9ed' }}>
      <Text style={{ color: '#172033', fontSize: 17, fontWeight: '700' }}>Demo User</Text>
      <Text style={{ color: '#747b85', fontSize: 13, marginTop: 5 }}>Account profile</Text>
    </View>
  </ScreenFrame>;
}
