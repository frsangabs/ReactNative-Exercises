import { Text, TouchableOpacity } from "react-native";
import { styles } from "./styles";

function BotaoGerar({ onPress }) {
  return (
    <TouchableOpacity style={styles.botao} onPress={onPress}>
      <Text style={styles.texto}>Descobrir</Text>
    </TouchableOpacity>
  );
}



export default BotaoGerar;