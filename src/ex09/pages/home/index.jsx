import { FlatList, View } from "react-native";
import Card from "../../components/cards";
import Titulo from "../../components/titulo";
import { styles } from "./styles";

function Home() {
  const vagas = [
    {
      id: "1",
      titulo: "Desenvolvedor Front-End",
      salario: "R$ 3.000",
      descricao: "Trabalhar com React e interfaces modernas",
      contato: "email@empresa.com",
    },
    {
      id: "2",
      titulo: "Back-End Node.js",
      salario: "R$ 4.000",
      descricao: "APIs e banco de dados",
      contato: "rh@empresa.com",
    },
  ];

  return (
    <View style={styles.container}>
      <Titulo texto="Vagas" />

      <FlatList
        data={vagas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Card
            titulo={item.titulo}
            salario={item.salario}
            descricao={item.descricao}
            contato={item.contato}
          />
        )}
        contentContainerStyle={styles.lista}
      />
    </View>
  );
}

export default Home;