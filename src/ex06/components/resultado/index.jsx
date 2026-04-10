import { Text } from "react-native";
import { styles } from "./styles";

function Resultado({ numero }) {
  return <Text style={styles.texto}>{numero}</Text>;
}


export default Resultado;