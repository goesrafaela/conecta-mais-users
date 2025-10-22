import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  SectionList,
  TouchableOpacity,
  Modal,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../src/types";
import CustomButton from "../src/components/CustomButton";

type Props = NativeStackScreenProps<RootStackParamList, "MeusPedidos">;

type Pedido = {
  id: string;
  titulo: string;
  status: "Aguardando Retirada" | "Em Trânsito" | "Concluído";
};

const pedidosMock: Pedido[] = [
  { id: "1", titulo: "Entrega Moto", status: "Aguardando Retirada" },
  { id: "2", titulo: "Entrega Carro", status: "Em Trânsito" },
  { id: "3", titulo: "Entrega Furgão", status: "Concluído" },
  { id: "4", titulo: "Entrega Pequena", status: "Concluído" },
];

const MeusPedidos: React.FC<Props> = ({ navigation }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [pedidoSelecionado, setPedidoSelecionado] = useState<Pedido | null>(
    null
  );

  const abrirModal = (pedido: Pedido) => {
    setPedidoSelecionado(pedido);
    setModalVisible(true);
  };

  const getStatusColor = (status: Pedido["status"]) => {
    switch (status) {
      case "Aguardando Retirada":
        return "#FFA500"; // laranja
      case "Em Trânsito":
        return "#1E90FF"; // azul
      case "Concluído":
        return "#32CD32"; // verde
      default:
        return "#555";
    }
  };

  const renderPedidoItem = ({ item }: { item: Pedido }) => (
    <TouchableOpacity
      style={styles.pedidoItem}
      onPress={() => abrirModal(item)}
    >
      <Text style={styles.pedidoTitulo}>{item.titulo}</Text>
      <View
        style={[
          styles.statusBadge,
          { backgroundColor: getStatusColor(item.status) },
        ]}
      >
        <Text style={styles.statusText}>{item.status}</Text>
      </View>
    </TouchableOpacity>
  );

  const sections = [
    {
      title: "Pedidos em Andamento",
      data: pedidosMock.filter((p) => p.status !== "Concluído"),
    },
    {
      title: "Pedidos Concluídos",
      data: pedidosMock.filter((p) => p.status === "Concluído"),
    },
  ];

  return (
    <View style={styles.container}>
      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        renderItem={renderPedidoItem}
        renderSectionHeader={({ section: { title } }) => (
          <Text style={styles.sectionTitle}>{title}</Text>
        )}
        ListFooterComponent={
          <CustomButton title="Voltar" onPress={() => navigation.goBack()} />
        }
        contentContainerStyle={{ paddingBottom: 20 }}
      />

      {/* Modal de status do pedido */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Status do Pedido</Text>
            {pedidoSelecionado && (
              <>
                <Text style={styles.modalText}>
                  Pedido: {pedidoSelecionado.titulo}
                </Text>
                <Text style={styles.modalText}>
                  Situação: {pedidoSelecionado.status}
                </Text>
              </>
            )}
            <CustomButton
              title="Fechar"
              onPress={() => setModalVisible(false)}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 25,
    backgroundColor: "#fff",
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginVertical: 10,
  },
  pedidoItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    marginBottom: 10,
  },
  pedidoTitulo: {
    fontSize: 16,
    fontWeight: "bold",
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
  },
  statusText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 12,
  },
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
    alignItems: "center",
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
  },
  modalText: {
    fontSize: 16,
    marginBottom: 10,
  },
});

export default MeusPedidos;
