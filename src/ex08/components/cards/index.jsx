import { Text, View } from "react-native";
import { styles } from "./styles";

function Card({ titulo, salario, descricao, contato }) {
  return (
    <View style={styles.card}>
      <Text style={styles.titulo}>{titulo}</Text>
      <Text style={styles.salario}>Salário: {salario}</Text>
      <Text style={styles.descricao}>{descricao}</Text>
      <Text style={styles.contato}>Contato: {contato}</Text>
    </View>
  );
}

export default Card;