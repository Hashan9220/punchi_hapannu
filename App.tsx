import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Screens
import Home from './src/pages/Home';
import GradeSelect from './src/pages/GradeSelect';
import LevelSelect from './src/pages/LevelSelect';
import Quiz from './src/pages/Quiz';

import Results from './src/pages/Results';
import DailyChallenge from './src/pages/DailyChallenge';
import Achievements from './src/pages/Achievements';
import ParentDashboard from './src/pages/ParentDashboard';
import Settings from './src/pages/Settings';

const Stack = createNativeStackNavigator();

function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator  screenOptions={{ headerShown: false }} initialRouteName="Home">

        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Grades" component={GradeSelect} />
        <Stack.Screen name="LevelSelect" component={LevelSelect} />
        <Stack.Screen name="Quiz" component={Quiz} />
        <Stack.Screen name="Results" component={Results} />
        <Stack.Screen name="DailyChallenge" component={DailyChallenge} />
        <Stack.Screen name="Achievements" component={Achievements} />
        <Stack.Screen name="Dashboard" component={ParentDashboard} />
        <Stack.Screen name="Settings" component={Settings} />

      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;