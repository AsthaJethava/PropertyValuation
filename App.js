import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from './src/screens/LoginScreen';
import Dashboard from './src/screens/Dashboard';
import StartValuation from './src/screens/StartValuation';
import PropertyLocation from './src/screens/PropertyLocation';
import PropertyCategory from './src/screens/PropertyCategory';
import OwnershipUsage from './src/screens/OwnershipUsage';
import ConstructionDetails from './src/screens/ConstructionDetails';
import ValuationSummary from './src/screens/ValuationSummary';
import Attachments from './src/screens/Attachments';
import Profile from './src/screens/Profile';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Dashboard" component={Dashboard} />
        <Stack.Screen name="StartValuation" component={StartValuation} />
        <Stack.Screen name="PropertyLocation" component={PropertyLocation} />
        <Stack.Screen name="PropertyCategory" component={PropertyCategory} />
        <Stack.Screen name="OwnershipUsage" component={OwnershipUsage} />
        <Stack.Screen name="Profile" component={Profile} />
        <Stack.Screen
          name="ConstructionDetails"
          component={ConstructionDetails}
        />
        <Stack.Screen name="ValuationSummary" component={ValuationSummary} />
        <Stack.Screen name="Attachments" component={Attachments} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
