import 'react-native-gesture-handler';
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import WelcomeScreen from '../components/WelcomeScreen';
import HomeScreen from '../components/HomeScreen';
import DashboardScreen from '../components/dashboardScreen';
import LoginScreen from '../components/loginScreen';

// Définir les types pour la navigation
export type RootStackParamList = {
  Welcome: undefined;
  Home: undefined;
  DashboardScreen: undefined;
  login: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Welcome"
        id={undefined}
        screenOptions={{
          headerShown: true,
        }}
      >
        <Stack.Screen 
          name="Welcome" 
          component={WelcomeScreen} 
          options={{ title: 'Accueil' }}
        />
        <Stack.Screen 
          name="login" 
          component={LoginScreen} 
          options={{ title: 'Login' }}
        />
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ title: 'Tableau de bord' }}
        />
        <Stack.Screen
          name="DashboardScreen"
          component={DashboardScreen}
          options={{ title: 'Dashboard' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
