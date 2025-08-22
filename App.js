// /App.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DrawerNavigator from './navigation/DrawerNavigator';
import { JobsProvider } from './context/JobsContext';
import { AuthProvider } from './context/AuthContext';   
import LoginScreen from './Screens/LoginScreen'; 

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <AuthProvider>          
      <JobsProvider>
        <NavigationContainer>
          <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="MainDrawer" component={DrawerNavigator} />
            <Stack.Screen name="Login" component={LoginScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      </JobsProvider>
    </AuthProvider>
  );
}


