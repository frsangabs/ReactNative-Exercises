import { TextInput } from "react-native";
import { styles } from "./styles";

function Input({ valor, setValor }) {
  return (
    <TextInput
      placeholder="Pense em um nº de 0 a 10"
      value={valor}
      onChangeText={setValor}
      keyboardType="numeric"
      style={styles.input}
    />
  );
}

export default Input;