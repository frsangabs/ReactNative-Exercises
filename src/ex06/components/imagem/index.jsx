import { Image, View } from "react-native";
import { styles } from "./styles";

function Imagem() {
  return (
    <View style={styles.container}>
      <Image
        source={{
          uri: "https://cdn-icons-png.flaticon.com/512/4712/4712109.png",
        }}
        style={styles.imagem}
      />
    </View>
  );
}

export default Imagem;