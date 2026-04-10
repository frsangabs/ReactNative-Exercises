import { Image, Text, View } from "react-native";
import { styles } from "./styles";

function Card() {
  return (
    <View style={styles.card}>
      <Image
        source={{
          uri: "https://images.unsplash.com/photo-1598514983318-2f64f8f4796c",
        }}
        style={styles.imagem}
      />

      <View style={styles.conteudo}>
        <Text style={styles.nome}>Açaí</Text>
        <Text style={styles.descricao}>
          Delicioso, gelado e perfeito para dias quentes
        </Text>
      </View>
    </View>
  );
}

export default Card;