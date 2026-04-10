import { Text } from "react-native";
import { styles } from "./styles";

function Titulo({ texto }) {
  return <Text style={styles.titulo}>{texto}</Text>;
}

export default Titulo;