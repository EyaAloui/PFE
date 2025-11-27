import { View, Text, StyleSheet, TouchableOpacity, Image, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../App';
import { useState } from 'react';

const { width, height } = Dimensions.get('window');

type NavigationProp = StackNavigationProp<RootStackParamList, 'Welcome'>;

export default function WelcomeScreen() {
  const navigation = useNavigation<NavigationProp>();
  const [isPressed, setIsPressed] = useState(false);

  const handlePress = () => {
    setIsPressed(true);
    setTimeout(() => {
      navigation.navigate('login');
    }, 200);
  };


  return (
    <TouchableOpacity 
      style={styles.container}
      onPress={handlePress}
      activeOpacity={0.9}
    >
      <View style={styles.content}>
        {/* Logo avec image */}
        <View style={styles.logoContainer}>
          <Image
            source={require('../assets/images/cmeLogo.png')} // Remplacez par le chemin de votre logo
            style={[styles.logoImage, isPressed && styles.logoImagePressed]}
            resizeMode="contain"
          />
          <Text style={styles.logoTitle}>CME Track</Text>
        </View>

        {/* Instruction */}
        <View style={styles.instructionContainer}>
          <Text style={styles.instructionText}>Touchez l'écran pour continuer</Text>
          <View style={styles.arrow}>
            <Text style={styles.arrowText}>↓</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1eeeeff',
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 60,
    paddingHorizontal: 20,
  },
  logoContainer: {
    alignItems: 'center',
    marginTop: height * 0.2,
  },
  logoImage: {
    width: 150,
    height: 150,
    marginBottom: 10, // Réduit de 20 à 10 pour rapprocher le texte
    transform: [{ scale: 1 }],
  },
  logoImagePressed: {
    transform: [{ scale: 0.95 }],
  },
  logoTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: 'rgba(8, 42, 138, 0.97)',
    letterSpacing: 2,
    marginTop: 5, // Ajouté pour un espacement minimal
  },
  instructionContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  instructionText: {
    fontSize: 18,
    color: 'rgba(8, 8, 8, 0.84)',
    marginBottom: 20,
    fontWeight: '300',
  },
  arrow: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(35, 75, 184, 0.3)', // Changé pour correspondre à la couleur du texte
    justifyContent: 'center',
    alignItems: 'center',
  },
  arrowText: {
    fontSize: 24,
    color: 'rgba(35, 75, 184, 0.8)', // Changé pour correspondre à la couleur du texte
  },
});