import { Image, View } from "react-native"
import { styles } from "./styles"

function Img(){

    const img = "https://www.rainforest-alliance.org/wp-content/uploads/2021/06/capybara-square-1-400x400.jpg.webp"

    return(
        <View style={styles.container}>
        <Image
            source={{ uri: img }}
            style={styles.imagem}
        />
        </View>
    )
}
export default Img