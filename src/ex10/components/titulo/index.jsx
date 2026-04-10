import { Text, View } from "react-native";
import { styles } from "./styles";

function Titulo({ texto }) {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>{texto}</Text>
    </View>
  );
}

export default Titulo;