import { Modal, View, Text, StyleSheet, TouchableOpacity, TextInput } from "react-native";

interface Props {
  visible: boolean;
  title: string;
  description?: string;

  type: "confirm" | "edit";

  inputValue?: string;
  onChangeText?: (text: string) => void;

  onConfirm: () => void;
  onCancel: () => void;
}

export default function CustomModal({
  visible,
  title,
  description,
  type,
  inputValue,
  onChangeText,
  onConfirm,
  onCancel
}: Props) {
  return (
    <Modal transparent animationType="fade" visible={visible}>
      <View style={styles.overlay}>
        <View style={styles.container}>

          <Text style={styles.title}>{title}</Text>

          {description && (
            <Text style={styles.description}>{description}</Text>
          )}

          {type === "edit" && (
            <TextInput
              style={styles.input}
              value={inputValue}
              onChangeText={onChangeText}
              placeholder="Digite o novo nome"
            />
          )}

          <View style={styles.actions}>
            <TouchableOpacity style={styles.cancelBtn} onPress={onCancel}>
              <Text style={styles.cancelText}>Cancelar</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.confirmBtn} onPress={onConfirm}>
              <Text style={styles.confirmText}>
                {type === "confirm" ? "Confirmar" : "Salvar"}
              </Text>
            </TouchableOpacity>
          </View>

        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center"
  },

  container: {
    width: "85%",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20
  },

  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10
  },

  description: {
    fontSize: 14,
    color: "#666",
    marginBottom: 15
  },

  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 10,
    marginBottom: 15
  },

  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10
  },

  cancelBtn: {
    padding: 10
  },

  confirmBtn: {
    backgroundColor: "#007AFF",
    padding: 10,
    borderRadius: 8
  },

  cancelText: {
    color: "#666"
  },

  confirmText: {
    color: "#fff",
    fontWeight: "bold"
  }
});