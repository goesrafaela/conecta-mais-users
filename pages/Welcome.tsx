import React, { useState } from "react";
import {
  ImageBackground,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Modal,
  TextInput,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../src/types";
import CustomButton from "../src/components/CustomButton";

type Props = NativeStackScreenProps<RootStackParamList, "Welcome">;

const Welcome: React.FC<Props> = ({ navigation }) => {
  const [showModal, setShowModal] = useState(false);
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const handleLogin = () => {
    console.log("Email:", email);
    console.log("Senha:", senha);
    // lógica de autenticação
    setShowModal(false);

    navigation.navigate("Home");
  };

  return (
    <ImageBackground
      source={require("../assets/fundo.png")}
      style={styles.container}
      resizeMode="cover"
    >
      {/* Modal semi-transparente */}
      <Modal
        visible={showModal}
        animationType="fade"
        transparent
        onRequestClose={() => setShowModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Entrar</Text>

            {/* Campo de e-mail */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>E-mail</Text>
              <TextInput
                style={styles.input}
                placeholder="Digite seu e-mail"
                placeholderTextColor="#999"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
              />
            </View>

            {/* Campo de senha */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Senha</Text>
              <TextInput
                style={styles.input}
                placeholder="Digite sua senha"
                placeholderTextColor="#999"
                secureTextEntry
                value={senha}
                onChangeText={setSenha}
              />
            </View>

            {/* Botão exclusivo de login */}
            <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
              <Text style={styles.loginButtonText}>Entrar</Text>
            </TouchableOpacity>

            {/* Botão de fechar */}
            <CustomButton
              title="Fechar"
              outlined
              onPress={() => setShowModal(false)}
            />
          </View>
        </View>
      </Modal>

      {/* Card inferior (aparece quando o modal está fechado) */}
      {!showModal && (
        <View style={styles.card}>
          <Text style={styles.title}>
            Boas <Text style={styles.titleHighlight}>Vindas</Text>
          </Text>

          <CustomButton title="Entrar" onPress={() => setShowModal(true)} />

          <TouchableOpacity onPress={() => navigation.navigate("Cad")}>
            <Text style={styles.linkText}>
              Não tem uma conta?{" "}
              <Text style={styles.linkHighlight}>Clique aqui.</Text>
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
    backgroundColor: "#1BA5C1",
  },
  card: {
    width: "100%",
    backgroundColor: "#1BA5C1",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 50,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 20,
    textAlign: "center",
    flexWrap: "wrap",
  },
  titleHighlight: {
    color: "#00394d",
  },
  linkText: {
    color: "#e0f0f0",
    fontSize: 14,
    marginTop: 16,
    textAlign: "center",
  },
  linkHighlight: {
    color: "#00394d",
    fontWeight: "bold",
  },

  // --- Modal styles ---
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    width: "85%",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 24,
    alignItems: "stretch",
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#006D84",
    marginBottom: 20,
    textAlign: "center",
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    color: "#006D84",
    fontWeight: "bold",
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: "#333",
  },
  loginButton: {
    backgroundColor: "#006D84",
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 12,
    marginBottom: 20,
  },
  loginButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
});

export default Welcome;
