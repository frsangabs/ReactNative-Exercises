import { Image, View } from "react-native";
import { styles } from "./styles";

function Imagem({ url }) {
  return (
    <View style={styles.container}>
      <Image
        source={{ uri: url }}
        style={styles.img}
      />
    </View>
  );
}

export default Imagem;