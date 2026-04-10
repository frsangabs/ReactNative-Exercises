import { useState } from "react";
import { Text, View } from "react-native";

import BotaoGerar from "../../components/botao";
import Imagem from "../../components/imagem";
import Input from "../../components/input";
import Resultado from "../../components/resultado";
import { styles } from "../../components/titulo/styles";

function Home() {
  const [numero, setNumero] = useState("");
  const [resultado, setResultado] = useState("");

  function gerarNumero() {
    const aleatorio = Math.floor(Math.random() * 11);
    setResultado(aleatorio);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Jogo do Nº Aleatório</Text>

      <Imagem />

      <Input valor={numero} setValor={setNumero} />

      <Resultado numero={resultado} />

      <BotaoGerar onPress={gerarNumero} />
    </View>
  );
}


export default Home;