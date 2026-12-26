import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const TaskDetailScreen = ({ route }: any) => {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>{route?.name || 'Task Detail Screen'}</Text>
    </View>
  )
}

export default TaskDetailScreen;