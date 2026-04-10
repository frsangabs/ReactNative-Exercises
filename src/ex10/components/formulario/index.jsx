import Slider from "@react-native-community/slider";
import { Picker } from "@react-native-picker/picker";
import { useState } from "react";
import { Button, Switch, Text, TextInput, View } from "react-native";
import { styles } from "./styles";

function FormularioConta() {
  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState("");
  const [sexo, setSexo] = useState("");
  const [escolaridade, setEscolaridade] = useState("");
  const [limite, setLimite] = useState(0);
  const [brasileiro, setBrasileiro] = useState(false);
  const [mostrar, setMostrar] = useState(false);

  function confirmar() {
    setMostrar(true);
  }

  return (
    <View style={styles.container}>
      {/* Nome */}
      <Text>Nome:</Text>
      <TextInput
        style={styles.input}
        value={nome}
        onChangeText={setNome}
      />

      {/* Idade */}
      <Text>Idade:</Text>
      <TextInput
        style={styles.input}
        value={idade}
        onChangeText={setIdade}
        keyboardType="numeric"
      />

      {/* Sexo */}
      <Text>Sexo:</Text>
      <Picker
        selectedValue={sexo}
        onValueChange={(itemValue) => setSexo(itemValue)}
      >
        <Picker.Item label="Selecione" value="" />
        <Picker.Item label="Masculino" value="Masculino" />
        <Picker.Item label="Feminino" value="Feminino" />
      </Picker>

      {/* Escolaridade */}
      <Text>Escolaridade:</Text>
      <Picker
        selectedValue={escolaridade}
        onValueChange={(itemValue) => setEscolaridade(itemValue)}
      >
        <Picker.Item label="Selecione" value="" />
        <Picker.Item label="Fundamental" value="Fundamental" />
        <Picker.Item label="Médio" value="Médio" />
        <Picker.Item label="Superior" value="Superior" />
      </Picker>

      {/* Limite */}
      <Text>Limite: R$ {limite.toFixed(0)}</Text>
      <Slider
        minimumValue={0}
        maximumValue={10000}
        value={limite}
        onValueChange={(value) => setLimite(value)}
      />

      {/* Brasileiro */}
      <View style={styles.switchContainer}>
        <Text>Brasileiro:</Text>
        <Switch
          value={brasileiro}
          onValueChange={setBrasileiro}
        />
      </View>

      {/* Botão */}
      <Button title="Confirmar" onPress={confirmar} />

      {/* Resultado */}
      {mostrar && (
        <View style={styles.resultado}>
          <Text>Nome: {nome}</Text>
          <Text>Idade: {idade}</Text>
          <Text>Sexo: {sexo}</Text>
          <Text>Escolaridade: {escolaridade}</Text>
          <Text>Limite: R$ {limite.toFixed(0)}</Text>
          <Text>Brasileiro: {brasileiro ? "Sim" : "Não"}</Text>
        </View>
      )}
    </View>
  );
}

export default FormularioConta;