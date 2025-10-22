import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../src/types";

type Props = NativeStackScreenProps<RootStackParamList, "Confirmacao">;

export default function Confirmacao({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>
        Carrega<Text style={styles.logoPlus}>+</Text>
      </Text>

      <Text style={styles.message}>
        Obrigada por se cadastrar {"\n"} Confirme o e-mail que enviamos {"\n"}{" "}
        para ativar sua conta!
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Welcome")}
      >
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1BA5C1",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  logo: {
    fontSize: 32,
    color: "#fff",
    fontWeight: "bold",
    marginBottom: 40,
  },
  logoPlus: {
    color: "#104052",
  },
  message: {
    color: "#fff",
    fontSize: 18,
    textAlign: "center",
    marginBottom: 60,
  },
  button: {
    backgroundColor: "#104052",
    paddingVertical: 14,
    borderRadius: 8,
    width: "60%",
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
