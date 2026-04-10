import { useState } from 'react'
import { View } from 'react-native'

import Botao from '../../components/botao'
import EntradaDeDados from '../../components/entrada-de-dados'
import Resultado from '../../components/resultado'
import Tema from '../../components/tema'

import { styles } from './styles'

function Multiplicador(){

  const [num1, setNum1] = useState('')
  const [num2, setNum2] = useState('')
  const [resultado, setResultado] = useState('---')

  function multiplicar(){
    const n1 = Number(num1)
    const n2 = Number(num2)

    if(!num1 || !num2){
      setResultado('---')
      return
    }

    setResultado(n1 * n2)
  }

  return(
    <View style={styles.container}>

      <Tema />

      <EntradaDeDados 
        posicao="primeiro"
        valor={num1}
        setValor={setNum1}
      />

      <EntradaDeDados 
        posicao="segundo"
        valor={num2}
        setValor={setNum2}
      />

      <Botao 
        titulo="Calcular"
        cor="blue"
        funcao={multiplicar}
      />

      <Resultado valor={resultado} />

    </View>
  )
}

export default Multiplicador