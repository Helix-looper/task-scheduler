import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const HabitsScreen = ({ route }: any) => {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>{route?.name || 'Habits Screen'}</Text>
    </View>
  )
}

export default HabitsScreen;
