import { useState } from "react";
import { View } from "react-native";

import Botao from "../../components/botao/index";
import Imagem from "../../components/imagem/index";
import Input from "../../components/input/index";
import Resultado from "../../components/resultado/index";
import Titulo from "../../components/titulo/index";


function Imc() {
  const [peso, setPeso] = useState("");
  const [altura, setAltura] = useState("");
  const [resultado, setResultado] = useState("");

  function calcularIMC() {
    const p = parseFloat(peso);
    const a = parseFloat(altura);

    if (!p || !a) {
      setResultado("Preencha os dados");
      return;
    }

    const imc = p / (a * a);

    let classificacao = "";

    if (imc < 18.5) classificacao = "Abaixo do peso";
    else if (imc < 25) classificacao = "Peso normal";
    else if (imc < 30) classificacao = "Sobrepeso";
    else if (imc < 35) classificacao = "Obesidade Grau I";
    else if (imc < 40) classificacao = "Obesidade Grau II";
    else classificacao = "Obesidade Grau III";

    setResultado(`IMC: ${imc.toFixed(2)} - ${classificacao}`);
  }

  return (
    <View >
      <Titulo texto="Cálculo do IMC" />

      <Imagem url="https://cdn-icons-png.flaticon.com/512/1046/1046857.png" />

      <Input
        placeholder="Peso"
        valor={peso}
        setValor={setPeso}
      />

      <Input
        placeholder="Altura"
        valor={altura}
        setValor={setAltura}
      />

      <Botao texto="Verificar" onPress={calcularIMC} />

      <Resultado texto={resultado} />
    </View>
  );
}

export default Imc;