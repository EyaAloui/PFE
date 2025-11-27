// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   StyleSheet,
//   Alert,
//   ImageBackground,
//   ScrollView,
//   TouchableOpacity,
// } from 'react-native';

// let AsyncStorage;
// try {
//   AsyncStorage = require('@react-native-async-storage/async-storage').default;
// } catch (e) {
//   AsyncStorage = null; // facultatif si la dépendance n'est pas installée
// }

// import { api } from '../services/api';
// // si tu veux forcer le mode paysage, décommente :
// // import * as ScreenOrientation from 'expo-screen-orientation';

// export default function LoginScreen({ navigation }) {
//   const [username, setLogin] = useState('');
//   const [password, setPassword] = useState('');
//   const [loading, setLoading] = useState(false);

//   const handleLogin = async () => {
//     if (!username || !password) {
//       Alert.alert('Erreur', 'Veuillez remplir tous les champs');
//       return;
//     }

//     try {
//       setLoading(true);
//       console.log('Tentative de connexion avec:', { username, password });
//       const response = await api.post('/cme/cmeLogin', { username, password });
//       const data = response.data;

//       console.log('Réponse du serveur:', data);

//       if (data && data.token) {
//         // Stocker token si possible
//         if (AsyncStorage) {
//           try {
//             await AsyncStorage.setItem('token', data.token);
//             await AsyncStorage.setItem('user', JSON.stringify(data.user || {}));
//           } catch (e) {
//             console.warn('AsyncStorage non disponible:', e.message);
//           }
//         }
//         Alert.alert('Succès', 'Connexion réussie ✅');
//         // Si `navigation.navigate` existe, l'app l'utilisera, sinon on appelle la fonction passée
//         if (navigation && typeof navigation.navigate === 'function') {
//           navigation.navigate('Home');
//         }
//       } else {
//         Alert.alert('Erreur', 'Identifiants incorrects');
//       }
//     } catch (err) {
//       console.log('Erreur login:', err);
//       console.log('Erreur détails:', err.response ? err.response.data : err.message);
//       Alert.alert('Erreur', err.response?.data?.message || 'Erreur de connexion au serveur');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <View style={styles.container}>
//       {/* Partie gauche : image pleine hauteur */}
//       <ImageBackground
//         source={require('../assets/about-01.jpg')}
//         style={styles.left}
//         resizeMode="cover"
//       />

//       {/* Partie droite : formulaire */}
//       <View style={styles.right}>
//         <ScrollView contentContainerStyle={styles.formContainer}>
//           {/* Titre appli */}
//           <Text style={styles.appTitle}>CME Track</Text>

//           {/* Onglets Login / Register */}
//           <View style={styles.tabContainer}>
//             <TouchableOpacity style={[styles.tab, styles.activeTab]}>
//               <Text style={styles.activeTabText}>Login</Text>
//             </TouchableOpacity>

//             <TouchableOpacity
//               style={styles.tab}
//               onPress={() => navigation && navigation.navigate && navigation.navigate('Register')}
//             >
//               <Text style={styles.tabText}>Register</Text>
//             </TouchableOpacity>
//           </View>

//           {/* Champ email/login */}
//           <View style={styles.inputWrapper}>
//             <TextInput
//               style={styles.input}
//               placeholder="Email"
//               value={username}
//               onChangeText={setLogin}
//               placeholderTextColor="#999"
//               autoCapitalize="none"
//             />
//           </View>

//           {/* Champ password */}
//           <View style={styles.inputWrapper}>
//             <TextInput
//               style={styles.input}
//               placeholder="Password"
//               secureTextEntry
//               value={password}
//               onChangeText={setPassword}
//               placeholderTextColor="#999"
//             />
//           </View>

//           {/* Bouton Se connecter */}
//           <TouchableOpacity
//             style={[styles.button, loading && styles.buttonDisabled]}
//             onPress={handleLogin}
//             disabled={loading}
//           >
//             <Text style={styles.buttonText}>{loading ? 'Connexion...' : 'Se connecter'}</Text>
//           </TouchableOpacity>
//         </ScrollView>
//       </View>
//     </View>
//   );
// }

// const PINK = '#ff6366';
// const LIGHT_GREY = '#f2f2f2';

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     flexDirection: 'row', // split écran en 2 colonnes
//     backgroundColor: '#fff',
//   },
//   left: {
//     flex: 0.5,
//   },
//   right: {
//     flex: 0.5,
//     backgroundColor: '#ffffff',
//   },
//   formContainer: {
//     paddingHorizontal: 40,
//     justifyContent: 'center',
//     minHeight: '100%',
//   },
//   appTitle: {
//     fontSize: 26,
//     fontWeight: '700',
//     textAlign: 'center',
//     marginBottom: 40,
//     color: '#333',
//   },
//   tabContainer: {
//     flexDirection: 'row',
//     backgroundColor: LIGHT_GREY,
//     borderRadius: 25,
//     overflow: 'hidden',
//     marginBottom: 30,
//   },
//   tab: {
//     flex: 1,
//     paddingVertical: 12,
//     alignItems: 'center',
//   },
//   activeTab: {
//     backgroundColor: PINK,
//   },
//   tabText: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#666',
//   },
//   activeTabText: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#fff',
//   },
//   inputWrapper: {
//     marginBottom: 15,
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: '#ddd',
//     borderRadius: 8,
//     paddingHorizontal: 12,
//     paddingVertical: 10,
//     fontSize: 16,
//     backgroundColor: '#fff',
//   },
//   button: {
//     marginTop: 25,
//     paddingVertical: 14,
//     borderRadius: 25,
//     backgroundColor: PINK,
//     alignItems: 'center',
//   },
//   buttonDisabled: {
//     opacity: 0.7,
//   },
//   buttonText: {
//     color: '#fff',
//     fontSize: 16,
//     fontWeight: '700',
//   },
// });
