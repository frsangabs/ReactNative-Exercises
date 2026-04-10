import { TextInput, View } from 'react-native';
import { styles } from './styles';

function EntradaDeDados({ posicao, valor, setValor }) {
  return (
    <View>
      <TextInput
        style={styles.input}
        placeholder={`Digite o ${posicao} n⁰`}
        value={valor}
        onChangeText={setValor}
        keyboardType="numeric"
      />
    </View>
  );
}

export default EntradaDeDados;