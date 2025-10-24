import React, { useState } from "react";
import {
  Modal,
  StyleSheet,
  Text,
  TextInput,
  View,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../src/types";
import CustomButton from "../src/components/CustomButton";

type Props = NativeStackScreenProps<RootStackParamList, "Transporte">;

const Transporte: React.FC<Props> = ({ navigation }) => {
  const [showModal, setShowModal] = useState(false);
  const [tipoEntrega, setTipoEntrega] = useState<string>("");
  const [enderecoRetirada, setEnderecoRetirada] = useState<string>("");
  const [enderecoEntrega, setEnderecoEntrega] = useState<string>("");
  const [veiculo, setVeiculo] = useState<string>("");
  const [formaPagamento, setFormaPagamento] = useState<string>("");

  const handleConfirmar = async () => {
    if (
      !tipoEntrega ||
      !enderecoRetirada ||
      !enderecoEntrega ||
      !veiculo ||
      !formaPagamento
    ) {
      Alert.alert("Erro", "Preencha todos os campos antes de confirmar.");
      return;
    }

    try {
      const response = await fetch("http://localhost:3000/pedidos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tipoEntrega,
          enderecoRetirada,
          enderecoEntrega,
          veiculo,
          formaPagamento,
          valor: calcularValorEntrega(tipoEntrega),
        }),
      });
      const data = await response.json();
      if (data.success) {
        Alert.alert("Sucesso", "Pedido enviado com sucesso!");
        setShowModal(false);
        navigation.navigate("MeusPedidos");
      } else {
        Alert.alert("Erro", "Não foi possível enviar o pedido.");
      }
    } catch (error) {
      console.error(error);
      Alert.alert("Erro", "Ocorreu um problema ao enviar o pedido.");
    }
  };

  const calcularValorEntrega = (tipo: string) => {
    switch (tipo) {
      case "frágil":
        return 35;
      case "grande":
        return 50;
      case "pequeno":
        return 20;
      default:
        return 0;
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Solicitar Transporte</Text>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Tipo de Entrega</Text>
        <Picker
          selectedValue={tipoEntrega}
          onValueChange={(itemValue) => setTipoEntrega(itemValue)}
          style={styles.picker}
        >
          <Picker.Item label="Selecione" value="" />
          <Picker.Item label="Frágil" value="frágil" />
          <Picker.Item label="Grande" value="grande" />
          <Picker.Item label="Pequeno" value="pequeno" />
        </Picker>
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Endereço de Retirada</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite o endereço de retirada"
          value={enderecoRetirada}
          onChangeText={setEnderecoRetirada}
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Endereço de Entrega</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite o endereço de entrega"
          value={enderecoEntrega}
          onChangeText={setEnderecoEntrega}
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Veículo</Text>
        <Picker
          selectedValue={veiculo}
          onValueChange={(itemValue) => setVeiculo(itemValue)}
          style={styles.picker}
        >
          <Picker.Item label="Selecione" value="" />
          <Picker.Item label="Moto" value="moto" />
          <Picker.Item label="Carro" value="carro" />
          <Picker.Item label="Furgão" value="furgão" />
        </Picker>
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Forma de Pagamento</Text>
        <Picker
          selectedValue={formaPagamento}
          onValueChange={(itemValue) => setFormaPagamento(itemValue)}
          style={styles.picker}
        >
          <Picker.Item label="Selecione" value="" />
          <Picker.Item label="Dinheiro" value="dinheiro" />
          <Picker.Item label="Cartão de Crédito" value="cartao_credito" />
          <Picker.Item label="Pix" value="pix" />
        </Picker>
      </View>

      <CustomButton title="Confirmar" onPress={() => setShowModal(true)} />
      <TouchableOpacity
        style={styles.backbutton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.buttonBack}>Voltar</Text>
      </TouchableOpacity>

      <Modal
        visible={showModal}
        animationType="fade"
        transparent
        onRequestClose={() => setShowModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Confirmar Solicitação</Text>
            <Text style={styles.modalText}>Tipo de Entrega: {tipoEntrega}</Text>
            <Text style={styles.modalText}>
              Endereço de Retirada: {enderecoRetirada}
            </Text>
            <Text style={styles.modalText}>
              Endereço de Entrega: {enderecoEntrega}
            </Text>
            <Text style={styles.modalText}>Veículo: {veiculo}</Text>
            <Text style={styles.modalText}>
              Forma de Pagamento: {formaPagamento}
            </Text>
            <Text style={styles.modalText}>
              Valor estimado: R$ {calcularValorEntrega(tipoEntrega)}
            </Text>

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.modalButton}
                onPress={handleConfirmar}
              >
                <Text style={styles.modalButtonText}>Confirmar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.modalButton}
                onPress={() => setShowModal(false)}
              >
                <Text style={styles.modalButtonText}>Cancelar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 35,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  inputGroup: {
    marginBottom: 15,
  },
  label: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
  },
  picker: {
    height: 50,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalContent: {
    width: "80%",
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 20,
    alignItems: "center",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
  },
  modalText: {
    fontSize: 16,
    marginBottom: 10,
  },
  modalButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
  modalButton: {
    backgroundColor: "#006D84",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginTop: 10,
    flex: 1,
    alignItems: "center",
    marginHorizontal: 5,
  },
  modalButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  backbutton: {
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 12,
    marginBottom: 20,
  },
  buttonBack: {
    color: "#006D84",
    fontWeight: "600",
    fontSize: 15,
  },
});

export default Transporte;
