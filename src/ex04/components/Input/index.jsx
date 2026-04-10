import { TextInput } from "react-native";
import { styles } from "./styles";

function InputPreco(props) {
  return (
    <TextInput
      style={styles.input}
      placeholder={props.placeholder}
      keyboardType="numeric"
      value={props.valor}
      onChangeText={props.setValor}
    />
  );
}

export default InputPreco;