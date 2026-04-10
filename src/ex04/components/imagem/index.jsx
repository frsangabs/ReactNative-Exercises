import { Image, View } from "react-native";
import { styles } from "./styles";

const imagens = {
  alcool: { uri: "https://cdn-icons-png.flaticon.com/512/2933/2933912.png" },
  gasolina: { uri: "https://cdn-icons-png.flaticon.com/512/2933/2933884.png" },
  padrao: { uri: "https://cdn-icons-png.flaticon.com/512/1046/1046784.png" }
};

function ImagemCombustivel({ tipo }) {
  return (
    <View style={styles.container}>
      <Image
        source={imagens[tipo] || imagens.padrao}
        style={styles.img}
      />
    </View>
  );
}

export default ImagemCombustivel;