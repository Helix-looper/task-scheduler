import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const FocusScreen = ({ route }: any) => {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>{route?.name || 'Focus Screen'}</Text>
    </View>
  )
}

export default FocusScreen;
