import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

const HomeScreen = ({ route, navigation }: any) => {
  return (
    <Button title="Go to Add Task" onPress={() => navigation.navigate('AddTask')}/>
  )
}

export default HomeScreen;
