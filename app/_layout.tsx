import { Stack } from 'expo-router';
import useLandscapeOrientation from '../hooks/useLandscapeOrientation';

export default function RootLayout() {
  // Forcer l'orientation paysage
  useLandscapeOrientation();

  return (
    <Stack>
      <Stack.Screen 
        name="index" 
        options={{ 
          headerShown: false,
        }} 
      />
      <Stack.Screen 
        name="home" 
        options={{ 
          title: 'Tableau de bord',
        }} 
      />

      <Stack.Screen 
        name="dash" 
        options={{ 
          title: 'dashboard',
        }} 
      />
    </Stack>
  );
}