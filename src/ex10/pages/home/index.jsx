import { ScrollView, View } from "react-native";
import FormularioConta from "../../components/formulario";
import Titulo from "../../components/titulo";
import { styles } from "./styles";

function Home() {
  return (
    <View style={styles.container}>
      <Titulo texto="Abertura de Conta" />

      <ScrollView contentContainerStyle={styles.scroll}>
        <FormularioConta />
      </ScrollView>
    </View>
  );
}

export default Home;