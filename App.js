import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import ScanScreen from './screens/ScanScreen';
import ReportScreen from './screens/ReportScreen';
import ReportDetail from './screens/ReportDetail';
import IssueDetailsScreen from './screens/IssueDetailsScreen';   // ✅ NEW IMPORT

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerShown: false, // default hidden for all
        }}
      >
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Scan" component={ScanScreen} />
        <Stack.Screen name="Report" component={ReportScreen} />

        {/* Report List → Details Screen */}
        <Stack.Screen
          name="ReportDetail"
          component={ReportDetail}
          options={{ headerShown: true, title: 'Report Details' }}
        />

        {/* ⭐ NEW ISSUE DETAILS SCREEN */}
        <Stack.Screen
          name="IssueDetails"
          component={IssueDetailsScreen}
          options={{ headerShown: true, title: 'Issue Details' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
