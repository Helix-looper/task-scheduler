import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const AddTaskScreen = ({ route }: any) => {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>{route?.name || 'Add Task Screen'}</Text>
    </View>
  )
}

export default AddTaskScreen;
