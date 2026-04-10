import { Text, View } from 'react-native';
import { styles } from './styles';

function Resultado(props){
  return(
    <View>
      <Text style={styles.resultado}>
        Resultado: {props.valor}
      </Text>
    </View>
  )
}

export default Resultado