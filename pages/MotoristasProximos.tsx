import React, { useState, useEffect } from "react";
import { StyleSheet, View, Dimensions, Text } from "react-native";
import MapView, { Marker } from "react-native-maps";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../src/types";
import CustomButton from "../src/components/CustomButton";

const motoristasMock = [
  { id: "1", nome: "João", latitude: -23.55052, longitude: -46.633308 },
  { id: "2", nome: "Maria", latitude: -23.551, longitude: -46.634 },
  { id: "3", nome: "Carlos", latitude: -23.552, longitude: -46.632 },
];

type Props = NativeStackScreenProps<RootStackParamList, "MotoristasProximos">;

const MotoristasProximos: React.FC<Props> = ({ navigation }) => {
  const [region, setRegion] = useState({
    latitude: -23.55052,
    longitude: -46.633308,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
  });

  useEffect(() => {
    // navigator.geolocation.getCurrentPosition(...)
  }, []);

  return (
    <View style={styles.container}>
      <MapView style={styles.map} initialRegion={region}>
        {motoristasMock.map((m) => (
          <Marker
            key={m.id}
            coordinate={{ latitude: m.latitude, longitude: m.longitude }}
            title={m.nome}
            description="Motorista disponível"
          />
        ))}
      </MapView>

      <View style={styles.footer}>
        <CustomButton title="Voltar" onPress={() => navigation.goBack()} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width: Dimensions.get("window").width,
    height: Dimensions.get("window").height,
  },
  footer: {
    position: "absolute",
    bottom: 20,
    width: "100%",
    alignItems: "center",
    paddingHorizontal: 20,
  },
});

export default MotoristasProximos;
