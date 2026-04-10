import { View } from 'react-native'

import DadosPessoais from './dados-pessoais/index'
import Experiencia from './experiencia/index'
import Formacao from './formacao/index'
import Img from './img/img'
import Projetos from './projetos/index'

function Ex01(){
    return(
        <View>

            <Img />
            <DadosPessoais />
            <Formacao />
            <Experiencia />
            <Projetos />

        </View>
    )
}
export default Ex01