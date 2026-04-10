import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    marginVertical: 10,
    overflow: "hidden",
    elevation: 3,
    width: 200, 
    marginRight: 10,
    height: 300
  },

  imagem: {
    width: "100%",
    height: 150,
  },

  conteudo: {
    padding: 10,
  },

  nome: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
  },

  descricao: {
    fontSize: 14,
    color: "#555",
  },
});