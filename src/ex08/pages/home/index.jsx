import { ScrollView, View } from "react-native";
import Card from "../../components/cards";
import Titulo from "../../components/titulo";

function Home() {
  return (
    <View>
    <Titulo texto="Vagas" />
        <ScrollView>
        <View style={{ padding: 10 }}>
            <Card
            titulo="Desenvolvedor Front-End"
            salario="R$ 3.000"
            descricao="Trabalhar com React e interfaces modernas"
            contato="email@empresa.com"
            />

            <Card
            titulo="Back-End Node.js"
            salario="R$ 4.000"
            descricao="APIs e banco de dados"
            contato="rh@empresa.com"
            />
        </View>
        </ScrollView>
    </View>
  );
}

export default Home;