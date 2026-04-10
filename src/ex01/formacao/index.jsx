import { Text, View } from "react-native-web";
import { styles } from './styles';

function Formacao(){
    return(
        <View style={styles.area}>
        <Text style={styles.titulo}>Formação</Text>
        <Text style={styles.texto}>Todas</Text>
        </View>
    )
}
export default Formacao