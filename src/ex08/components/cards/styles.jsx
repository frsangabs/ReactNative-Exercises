import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    marginVertical: 10,
    padding: 15,
    elevation: 3,
    width: "100%", // ocupa toda largura (ideal pra scroll vertical)
  },

  titulo: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
  },

  salario: {
    fontSize: 16,
    marginBottom: 5,
    color: "green",
  },

  descricao: {
    fontSize: 14,
    marginBottom: 5,
    color: "#555",
  },

  contato: {
    fontSize: 14,
    color: "#333",
  },
});