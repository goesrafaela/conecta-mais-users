import React, { useEffect } from "react";
import { ImageBackground, StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../src/types";

type Props = NativeStackScreenProps<RootStackParamList, "First">;

const First: React.FC<Props> = ({ navigation }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace("Welcome");
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigation]);
  return (
    <ImageBackground
      source={require("../assets/fundo.png")}
      style={styles.container}
    >
      <Text style={styles.text}>
        Conecta<Text style={styles.txt}>+</Text>
      </Text>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingBottom: 100,
    alignItems: "center",
    justifyContent: "flex-end",
  },
  text: {
    color: "#fff",
    fontSize: 40,
    fontWeight: "600",
  },
  txt: {
    color: "#114660",
  },
});

export default First;
