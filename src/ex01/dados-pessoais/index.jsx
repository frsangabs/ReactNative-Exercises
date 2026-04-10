import { Text, View } from "react-native-web";
import { styles } from './styles';

function DadosPessoais(){
    return(
        <View style={styles.area}>
        <Text style={styles.titulo}>Dados pessoais</Text>
        <Text style={styles.texto}>Capybara</Text>
        </View>
    )
}
export default DadosPessoais