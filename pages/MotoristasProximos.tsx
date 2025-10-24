import React, { useState, useEffect } from "react";
import { StyleSheet, View, Dimensions, Alert } from "react-native";
import MapView, { Marker } from "react-native-maps";
import * as Location from "expo-location";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../src/types";
import CustomButton from "../src/components/CustomButton";

type Props = NativeStackScreenProps<RootStackParamList, "MotoristasProximos">;

type Motorista = {
  id: string;
  nome: string;
  latitude: number;
  longitude: number;
};

const MotoristasProximos: React.FC<Props> = ({ navigation }) => {
  const [region, setRegion] = useState({
    latitude: -23.55052,
    longitude: -46.633308,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
  });
  const [motoristas, setMotoristas] = useState<Motorista[]>([]);

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        Alert.alert(
          "Permissão Negada",
          "Não foi possível acessar sua localização."
        );
        return;
      }

      const location = await Location.getCurrentPositionAsync({});
      setRegion((prev) => ({
        ...prev,
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      }));

      // Buscar motoristas do backend
      fetchMotoristas();
    })();
  }, []);

  const fetchMotoristas = async () => {
    try {
      const response = await fetch(
        "http://localhost:3000/motoristasDisponiveis"
      );
      const data = await response.json();
      if (data.success) {
        setMotoristas(data.motoristas);
      } else {
        Alert.alert(
          "Erro",
          "Não foi possível carregar motoristas disponíveis."
        );
      }
    } catch (error) {
      console.error(error);
      Alert.alert("Erro", "Erro ao buscar motoristas disponíveis.");
    }
  };

  return (
    <View style={styles.container}>
      <MapView style={styles.map} region={region} showsUserLocation>
        {motoristas.map((m) => (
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
  container: { flex: 1 },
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
