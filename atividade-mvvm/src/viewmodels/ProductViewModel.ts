import { useState } from "react";
import { Alert } from "react-native";
import { Product } from "../models/Product";
import { ProductService } from "../service/ProductService";

export function useProductViewModel() {
  const [products, setProducts] = useState<Product[]>([]);
  const [text, setText] = useState("");

  const [modalType, setModalType] = useState<"confirm" | "edit" | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [editText, setEditText] = useState("");

  const service = new ProductService();

  function addProduct() {
    const error = service.validateName(text, products);

    if (error) {
      Alert.alert("Atenção", error);
      return;
    }

    const newProduct: Product = {
      id: Date.now(),
      name: text.trim()
    };

    setProducts([...products, newProduct]);
    setText("");
  }

  function removeProduct(id: number) {
    setProducts(products.filter(product => product.id !== id));
  }

  function finishPurchase() {
    if (products.length === 0) {
      Alert.alert("Carrinho vazio", "Adicione produtos antes de finalizar a compra.");
      return;
    }
    
    Alert.alert(
      "Sucesso", 
      `Compra finalizada com ${products.length} itens!`,
      [{ text: "OK", onPress: () => setProducts([]) }] 
    );
  }

  function openEdit(product: Product) {
    setSelectedProduct(product);
    setEditText(product.name);
    setModalType("edit");
  }

  function confirmEdit() {
    if (!selectedProduct) return;

    const error = service.validateName(editText, products);

    if (error) {
      Alert.alert("Atenção", error);
      return;
    }

    setProducts(products.map(p =>
      p.id === selectedProduct.id
        ? { ...p, name: editText.trim() }
        : p
    ));

    closeModal();
  }

  function openDelete(product: Product) {
    setSelectedProduct(product);
    setModalType("confirm");
  }

  function confirmDelete() {
    if (!selectedProduct) return;

    setProducts(products.filter(p => p.id !== selectedProduct.id));
    closeModal();
  }

  function closeModal() {
    setModalType(null);
    setSelectedProduct(null);
    setEditText("");
  }

  return {
    products,
    text,
    setText,
    addProduct,
    removeProduct,
    finishPurchase,
    modalType,
    selectedProduct,
    editText,
    setEditText,
    openEdit,
    confirmEdit,
    openDelete,
    confirmDelete,
    closeModal
  };
}