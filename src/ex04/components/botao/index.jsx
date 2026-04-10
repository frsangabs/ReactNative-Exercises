import { Text, TouchableOpacity } from "react-native";
import { styles } from "./styles";

function Botao(props) {
  return (
    <TouchableOpacity style={styles.botao} onPress={props.onPress}>
      <Text>{props.texto}</Text>
    </TouchableOpacity>
  );
}

export default Botao;