import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const SettingsScreen = ({ route }: any) => {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>{route?.name || 'Settings Screen'}</Text>
    </View>
  )
}

export default SettingsScreen;
