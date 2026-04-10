import { ScrollView, View } from "react-native";
import Card from "../../components/card/index";
import { styles } from "./styles";

function Home() {
  return (
    <View style={styles.container}>
      <ScrollView horizontal>
        <Card />
        <Card />
        <Card />
      </ScrollView>
    </View>
  );
}

export default Home

