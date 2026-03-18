import { TouchableOpacity, Text, StyleSheet, ViewStyle } from "react-native";

interface Props {
  title: string;
  onPress: () => void;
  variant?: "primary" | "danger" | "success"; 
  style?: ViewStyle;
}

export default function CustomButton({ title, onPress, variant = "primary", style }: Props) {
  

  const getBackgroundColor = () => {
    switch (variant) {
      case "danger": return "#ff4444";
      case "success": return "#00C851";
      case "primary":
      default: return "#33b5e5";
    }
  };

  return (
    <TouchableOpacity 
      style={[styles.button, { backgroundColor: getBackgroundColor() }, style]} 
      activeOpacity={0.8}
      onPress={onPress}
    >
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    elevation: 2, 
    shadowColor: "#000", 
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  text: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  }
});