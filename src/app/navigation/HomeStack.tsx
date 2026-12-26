import { createNativeStackNavigator } from '@react-navigation/native-stack';
const Stack = createNativeStackNavigator();
import HomeScreen from '../../features/tasks/screens/HomeScreen';
import AddTaskScreen from '../../features/tasks/screens/AddTaskScreen';
import TaskDetailScreen from '../../features/tasks/screens/TaskDetailScreen';
import FocusScreen from '../../features/focus/screens/FocusScreen';

export default function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="AddTask" component={AddTaskScreen} />
      <Stack.Screen name="TaskDetail" component={TaskDetailScreen} />
      <Stack.Screen name="Focus" component={FocusScreen} />
    </Stack.Navigator>
  )
}