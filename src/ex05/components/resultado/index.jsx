import { Text } from "react-native";
import { styles } from "./styles";

function Resultado(props) {
  return <Text style={styles.resultado}>{props.texto}</Text>;
}

export default Resultado;