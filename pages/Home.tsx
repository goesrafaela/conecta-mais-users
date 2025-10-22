import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Modal } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../src/types";
import CustomButton from "../src/components/CustomButton";
import { getUser, removeUser } from "../src/storage/userStorage";
import MeusPedidos from "./MeusPedidos";

type Props = NativeStackScreenProps<RootStackParamList, "Home">;

export default function Home({ navigation }: Props) {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [userName, setUserName] = useState<string>("Usuário");

  useEffect(() => {
    async function loadUser() {
      const user = await getUser();
      if (user?.nome) setUserName(user.nome);
    }
    loadUser();
  }, []);

  const handleLogout = async () => {
    await removeUser();
    navigation.replace("Welcome");
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>
          Carrega<Text style={styles.logoPlus}>+</Text>
        </Text>

        <TouchableOpacity onPress={() => setShowUserMenu(true)}>
          <Ionicons name="person-circle-outline" size={30} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Saudação dinâmica */}
      <Text style={styles.welcome}>Olá, {userName} 👋</Text>
      <Text style={styles.subtitle}>Escolha como deseja continuar</Text>

      {/* Botões principais */}
      <View style={styles.buttonsContainer}>
        <CustomButton
          title="🚚 Solicitar Transporte"
          onPress={() => navigation.navigate("Transporte")}
        />
        <CustomButton
          title="📦 Meus Pedidos"
          onPress={() => navigation.navigate("MeusPedidos")}
        />
        <CustomButton
          title="🚗 Motoristas Próximos"
          onPress={() => navigation.navigate("MotoristasProximos")}
        />
      </View>

      {/* Modal de perfil */}
      <Modal visible={showUserMenu} animationType="fade" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Perfil do Usuário</Text>

            <TouchableOpacity
              style={styles.modalButton}
              onPress={() => {
                setShowUserMenu(false);
                navigation.navigate("Config");
              }}
            >
              <Ionicons name="settings-outline" size={20} color="#fff" />
              <Text style={styles.modalButtonText}>Configurações</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.modalButton} onPress={handleLogout}>
              <Ionicons name="log-out-outline" size={20} color="#fff" />
              <Text style={styles.modalButtonText}>Sair</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.modalButton, { backgroundColor: "#ccc" }]}
              onPress={() => setShowUserMenu(false)}
            >
              <Text style={[styles.modalButtonText, { color: "#000" }]}>
                Fechar
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1BA5C1",
    paddingHorizontal: 24,
    paddingTop: 60,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logo: { fontSize: 28, fontWeight: "bold", color: "#fff" },
  logoPlus: { color: "#104052" },
  welcome: { fontSize: 22, color: "#fff", fontWeight: "600", marginTop: 40 },
  subtitle: { color: "#e0f0f0", fontSize: 14, marginBottom: 40 },
  buttonsContainer: { gap: 20 },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#1BA5C1",
    width: "75%",
    borderRadius: 16,
    padding: 24,
    alignItems: "center",
  },
  modalTitle: {
    fontSize: 20,
    color: "#fff",
    fontWeight: "bold",
    marginBottom: 20,
  },
  modalButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: "#104052",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    width: "100%",
    justifyContent: "center",
    marginBottom: 10,
  },
  modalButtonText: { color: "#fff", fontSize: 16, fontWeight: "500" },
});
