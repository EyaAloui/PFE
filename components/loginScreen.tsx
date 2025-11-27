import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Alert,
  ImageBackground,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { api } from "../services/api";
import * as ScreenOrientation from "expo-screen-orientation";

export default function LoginScreen({ navigation }: any) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

const handleLogin = async () => {
  try {
    const response = await api.post("/user/login", {
      username,
      password
    });

    if (response.data.token) {
      console.log("Login success:", response.data);
      navigation.navigate("Home");
    }

  } catch (error) {
    console.log("Erreur login:", error);
    alert(error.response?.data?.message || "Erreur lors de la connexion");
  }
};

  return (
    <View style={styles.container}>
      {/* Image gauche */}
      <ImageBackground
        source={require("../assets/about-01.jpg")}
        style={styles.left}
        resizeMode="cover"
      />

      {/* Formulaire droite */}
      <View style={styles.right}>
        <ScrollView contentContainerStyle={styles.formContainer}>
          <Text style={styles.appTitle}>CME Track</Text>

          {/* Tabs */}
          <View style={styles.tabContainer}>
            <TouchableOpacity style={[styles.tab, styles.activeTab]}>
              <Text style={styles.activeTabText}>Login</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.tab}
              onPress={() => navigation.navigate("Register")}
            >
              <Text style={styles.tabText}>Register</Text>
            </TouchableOpacity>
          </View>

          {/* Email */}
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder="Email"
              value={username}
              onChangeText={setUsername} // ✅ Correction ici
              placeholderTextColor="#999"
            />
          </View>

          {/* Password */}
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder="Password"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
              placeholderTextColor="#999"
            />
          </View>

          {/* Bouton */}
          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={handleLogin}
            disabled={loading}
          >
            <Text style={styles.buttonText}>
              {loading ? "Connexion..." : "Se connecter"}
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </View>
  );
}

const PINK = "#ff6366";
const LIGHT_GREY = "#f2f2f2";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "#fff",
  },
  left: {
    flex: 0.5,
  },
  right: {
    flex: 0.5,
    backgroundColor: "#ffffff",
  },
  formContainer: {
    paddingHorizontal: 40,
    justifyContent: "center",
    minHeight: "100%",
  },
  appTitle: {
    fontSize: 26,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 40,
    color: "#333",
  },
  tabContainer: {
    flexDirection: "row",
    backgroundColor: LIGHT_GREY,
    borderRadius: 25,
    overflow: "hidden",
    marginBottom: 30,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center",
  },
  activeTab: {
    backgroundColor: PINK,
  },
  tabText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#666",
  },
  activeTabText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
  inputWrapper: {
    marginBottom: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    backgroundColor: "#fff",
  },
  button: {
    marginTop: 25,
    paddingVertical: 14,
    borderRadius: 25,
    backgroundColor: PINK,
    alignItems: "center",
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});
