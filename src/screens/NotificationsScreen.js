import React from 'react';
import { Text, View } from 'react-native';
import ScreenFrame from '../components/ScreenFrame';

export default function NotificationsScreen({ navigation }) {
  return <ScreenFrame navigation={navigation} title="Notifications" back>
    <View style={{ padding: 20 }}>
      <View style={{ backgroundColor: 'white', borderRadius: 14, borderWidth: 1, borderColor: '#e7e9ed', padding: 16 }}>
        <Text style={{ color: '#172033', fontSize: 15, fontWeight: '700' }}>Notifications</Text>
        <Text style={{ color: '#737b86', fontSize: 13, lineHeight: 20, marginTop: 8 }}>3 unread notifications</Text>
      </View>
    </View>
  </ScreenFrame>;
}
