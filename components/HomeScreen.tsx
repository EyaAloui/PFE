import React, { useState, useEffect, useRef } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image, Animated, Dimensions } from "react-native";
import DashboardScreen from '././dashboardScreen';
export default function HomeScreen() {
  const [counter, setCounter] = useState("LIBRE");
  const [running, setRunning] = useState(false);
  const [time, setTime] = useState("");

  const screenWidth = Dimensions.get("window").width;
  const scrollX = useRef(new Animated.Value(screenWidth)).current;
const [showDashboard, setShowDashboard] = useState(false); // ✅ Hook toujours appelé

  if (showDashboard) {
    // Affiche directement le DashboardScreen
    return <DashboardScreen />;
  }
  useEffect(() => {
    const clock = setInterval(() => {
      const now = new Date();
      setTime(now.toLocaleTimeString());
    }, 1000);
    return () => clearInterval(clock);
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (running) {
      let value = 0.900;
      setCounter(value.toFixed(3));

      interval = setInterval(() => {
        value += 0.64;
        setCounter(value.toFixed(3));
      }, 2000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [running]);

  // Animation texte défilant
  useEffect(() => {
    const animate = () => {
      scrollX.setValue(screenWidth);
      Animated.timing(scrollX, {
        toValue: -500,
        duration: 10000,
        useNativeDriver: true,
      }).start(() => animate());
    };
    animate();
  }, [scrollX, screenWidth]);

  return (
    <View style={styles.container}>
      {/* Partie gauche : compteur */}
      <View style={styles.left}>
        <View style={styles.header}>
          <Image
           source={require('../assets/images/cmeLogo.png')}
            style={styles.logo}
          />
          <View style={styles.marqueeWrapper}>
            <Animated.Text
              style={[{ transform: [{ translateX: scrollX }] } as any]}
            >
              🚖 Bienvenue dans notre service de taxi intelligent 🚖
            </Animated.Text>
          </View>
          <Text style={styles.time}>{time}</Text>
        </View>

        <Text style={styles.city}>Ville : Tunis</Text>
        <Text style={styles.chapeau}>N° Chapeau : 04/01 0545</Text>

        <Text style={styles.counter}>{counter}</Text>

        {/* Boutons : START, PAUSE, STOP, MAP sur la même ligne */}
<View style={[styles.btnRow, { marginTop: 30 }]}> 
  <TouchableOpacity style={styles.start} onPress={() => setRunning(true)}>
    <Text style={styles.btnText}>START</Text>
  </TouchableOpacity>

  <TouchableOpacity style={styles.pause} onPress={() => setRunning(false)}>
    <Text style={styles.btnText}>PAUSE</Text>
  </TouchableOpacity>

  <TouchableOpacity
    style={styles.stop}
    onPress={() => {
      setRunning(false);
      setCounter("LIBRE");
    }}
  >
    <Text style={styles.btnText}>STOP</Text>
  </TouchableOpacity>

  <TouchableOpacity style={styles.map}>
    <Text style={styles.btnText}>MAP</Text>
  </TouchableOpacity>
</View>
      </View>

      {/* Partie droite : infos client + véhicule */}
      <View style={styles.right}>
        <View style={styles.infoBox}>
          {/* Infos client */}
          <View style={styles.infoSection}>
            <Image
             source={require('../assets/images/face3.jpg')} 
              style={styles.avatar}
            />
            <Text style={styles.info}>Nom: Dupont</Text>
            <Text style={styles.info}>Prénom: Ali</Text>
            <Text style={styles.info}>N° Permis: 123456</Text>
          </View>

            {/* Séparateur horizontal */}
    <View style={styles.separator} />

          {/* Infos véhicule */}
          <View style={styles.infoSection}>
            <Image
             source={require('../assets/images/22.png')} 
              style={styles.vehicle}
            />
            <Text style={styles.info}>Matricule: 123 TU 4567</Text>
            <Text style={styles.info}>N° Chapeau: 04/01 0545</Text>
            <Text style={styles.info}>Propriétaire: Société CME</Text>
          </View>
        </View>
   <TouchableOpacity
        style={styles.detailsBtn}
        onPress={() => setShowDashboard(true)}  // <- ici
      >
          <Text style={{ color: "#fff", fontWeight: "bold" }}>MORE DETAILS</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, flexDirection: "row", backgroundColor: "#fff", padding: 10 },

  // Partie gauche
  left: {
    flex: 0.7,
    backgroundColor: "#f5f5f5",
    padding: 10,
    borderRadius: 10,
    marginRight: 5,
    alignItems: "center",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    marginBottom: 10,
  },
  logo: { width: 150, height: 80, resizeMode: "contain", marginRight: 5 },
  marqueeWrapper: { flex: 1, overflow: "hidden", height: 20 },
  marquee: { fontSize: 14, color: "#d35400", fontWeight: "bold", position: "absolute" },
  time: { fontSize: 16, fontWeight: "bold", marginLeft: 5 },
  city: { fontSize: 16, fontWeight: "bold", marginBottom: 5 },
  chapeau: { fontSize: 14, marginBottom: 10 },
  counter: { fontSize: 60, fontWeight: "bold", color: "#d35400", marginVertical: 20 },
btnRow: { 
  flexDirection: "row", 
  justifyContent: "space-between", 
  width: "70%", 
},  start: { flex: 1, backgroundColor: "green", padding: 10, borderRadius: 8, marginRight: 5, alignItems: "center" },
  pause: { flex: 1, backgroundColor: "blue", padding: 10, borderRadius: 8, marginLeft: 5, alignItems: "center" },
  stop: { flex: 1, backgroundColor: "red", padding: 10, borderRadius: 8, marginRight: 5, alignItems: "center" },
  map: { flex: 1, backgroundColor: "#777", padding: 10, borderRadius: 8, marginLeft: 5, alignItems: "center" },
  btnText: { color: "#fff", fontWeight: "bold" },

  // Partie droite
right: {
  flex: 0.3,
  backgroundColor: "#FFA500",
  padding: 10,
  borderRadius: 10,
  marginLeft: 5,
  justifyContent: "center",   // centre verticalement
  alignItems: "center",       // centre horizontalement
},

infoBox: {
  flexDirection: "column",
  alignItems: "center",       // centre horizontalement le contenu
  justifyContent: "center",   // centre verticalement à l'intérieur de infoBox si nécessaire
},

infoSection: {
  alignItems: "center",       // centre le texte et image dans chaque section
  marginBottom: 15,
},
  separator: { height: 2, backgroundColor: "#000", width: "100%", marginVertical: 5 },
  avatar: { width: 80, height: 80, borderRadius: 40, marginBottom: 10 },
  vehicle: { width: 100, height: 60, marginBottom: 10 },
  info: { fontSize: 14, color: "#000", marginBottom: 3 },
  detailsBtn: { backgroundColor: "#00AEEF", padding: 12, borderRadius: 8, alignItems: "center", marginTop: 10 },
});
