import { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";

import ImagemCombustivel from "../../components/imagem/index";
import InputPreco from "../../components/Input/index";
import Resultado from "../../components/resultado/index";
import Titulo from "../../components/titulo/index";

function Home() {

  const [alcool, setAlcool] = useState("");
  const [gasolina, setGasolina] = useState("");
  const [resultado, setResultado] = useState("");
  const [tipo, setTipo] = useState("padrao");

  function calcular() {
    const a = parseFloat(alcool);
    const g = parseFloat(gasolina);

    if (!a || !g) {
      setResultado("Preencha os valores");
      setTipo("padrao");
      return;
    }

    const conta = a / g;

    if (conta < 0.7) {
      setResultado("Álcool é mais vantajoso");
      setTipo("alcool");
    } else {
      setResultado("Gasolina é mais vantajosa");
      setTipo("gasolina");
    }
  }

  return (
    <View>

      <Titulo texto="Álcool ou Gasolina" />

      <ImagemCombustivel tipo={tipo} />

      <InputPreco
        placeholder="Preço do Álcool"
        valor={alcool}
        setValor={setAlcool}
      />

      <InputPreco
        placeholder="Preço da Gasolina"
        valor={gasolina}
        setValor={setGasolina}
      />

      <TouchableOpacity onPress={calcular}>
        <Text>Verificar</Text>
      </TouchableOpacity>

      <Resultado texto={resultado} />

    </View>
  );
}

export default Home;