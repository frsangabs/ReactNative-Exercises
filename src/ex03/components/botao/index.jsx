import { Button, View } from 'react-native';
import { styles } from './styles';

function Botao({ titulo, cor, funcao }){
  return(
    <View style={styles.botao}>
      <Button 
        title={titulo} 
        color={cor} 
        onPress={funcao} 
      />
    </View>
  )
}

export default Botao