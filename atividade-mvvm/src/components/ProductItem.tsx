import { View, Text, StyleSheet } from "react-native";
import { Product } from "../models/Product";
import CustomButton from "./CustomButton";

interface Props {
  product: Product;
  onRemove: (product: Product) => void;
  onEdit: (product: Product) => void;
}

export default function ProductItem({ product, onRemove, onEdit }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{product.name}</Text>

      <View style={styles.actions}>
        <CustomButton
          title="Editar"
          variant= "success"
          onPress={() => onEdit(product)}
          style={styles.editBtn}
        />

        <CustomButton
          title="X"
          variant="danger"
          onPress={() => onRemove(product)}
          style={styles.deleteBtn}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: "1",
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 15,
    marginVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#eee",
    elevation: 1,
  },

  name: {
    fontSize: 18,
    color: "#333",
    flexShrink: 1,
    marginRight: 10,
  },

  actions: {
    flexDirection: "row",
  },

  editBtn: {
    marginRight: 6,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },

  deleteBtn: {
    paddingVertical: 8,
    paddingHorizontal: 12,
  }
});