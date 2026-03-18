import { Text,  TextInput,  StyleSheet,  KeyboardAvoidingView,  Platform,  SafeAreaView, FlatList} from "react-native";
import { useProductViewModel } from "../viewmodels/ProductViewModel";
import ProductItem from "../components/ProductItem";
import CustomButton from "../components/CustomButton";
import CustomModal from "../components/CustomModal";

export default function ProductView() {

  const {
    products,
    text,
    setText,
    addProduct,
    finishPurchase,
    openEdit,
    openDelete,
    modalType,
    editText,
    setEditText,
    confirmEdit,
    confirmDelete,
    closeModal
  } = useProductViewModel();

  return (
    <SafeAreaView style={styles.safeArea}>
      
      <CustomModal
        visible={modalType !== null}
        title={modalType === "confirm" ? "Confirmar exclusão" : "Editar produto"}
        description={modalType === "confirm" ? "Deseja realmente excluir?" : undefined}
        type={modalType || "confirm"}
        inputValue={editText}
        onChangeText={setEditText}
        onCancel={closeModal}
        onConfirm={modalType === "confirm" ? confirmDelete : confirmEdit}
      />

      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >

        <FlatList
          data={products}
          keyExtractor={(item) => item.id.toString()}
          keyboardShouldPersistTaps="handled"

          ListHeaderComponent={
            <>
              <Text style={styles.title}>Lista de Produtos</Text>

              <TextInput
                placeholder="Digite o produto"
                style={styles.input}
                value={text}
                onChangeText={setText}
              />

              <CustomButton
                title="Adicionar Produto"
                onPress={addProduct}
                variant="success"
                style={styles.button}
              />
            </>
          }

          renderItem={({ item }) => (
           <ProductItem
              product={item}
              onRemove={() => openDelete(item)}
              onEdit={() => openEdit(item)}
            />
          )}

          ListFooterComponent={
            <CustomButton
              title="Finalizar Compra"
              onPress={finishPurchase}
              variant="danger"
              style={styles.finishBtn}
            />
          }

          contentContainerStyle={styles.listContent}
        />

      </KeyboardAvoidingView>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  safeArea: {
    flex: 1,
    backgroundColor: "#f2f2f2"
  },

  container: {
    flex: 1
  },

  listContent: {
    paddingHorizontal: 20,
    paddingTop: 30,
    paddingBottom: 40
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center"
  },

  input: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
    marginBottom: 10
  },

  button: {
    marginBottom: 20
  },

  finishBtn: {
    marginTop: 20
  }

});