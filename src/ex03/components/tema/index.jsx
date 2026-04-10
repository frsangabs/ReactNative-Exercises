import { Text, View } from "react-native"
import { styles } from "./styles"

const frase = "Multiplicador de Números"

function Tema(){
    return(
        <View>
            <Text style={styles.titulo}>
                {frase}
            </Text>
        </View>
    )
}

export default Tema