import { useState } from 'react'
import { Text, View } from 'react-native'
import Botao from '../../components/botao'
import { styles } from './styles'

function Contador(){
  const [cont, setCont] = useState(0)

  function incrementar(){
    setCont(cont + 1)
  }

  function decrementar(){
    if (cont > 0)
      setCont(cont - 1)
  }

  function zerar(){
    setCont(0)
  }

  return(
    <View>
      <Text style={styles.titulo}>Contador de Pessoas</Text>

      <Text style={styles.contador}>{cont}</Text>

      <Botao titulo='Incrementar' cor='green' funcao={incrementar}/>

      <Botao titulo='Decrementar' cor='red' funcao={decrementar}/>

      <Botao titulo='Zerar/Reset' cor='black' funcao={zerar} />
    </View>
  )
}

export default Contador