import {View, StyleSheet, Text} from 'react-native'

function Saudacoes (nome){
return(
    <View>
        <Text>Olá, {nome}</Text>
    </View>
)
}
export default function App(){
return(
    <View>
        <Text>Olá, visitante!</Text>
        <Saudacoes nome = 'Ana'/>
        <Saudacoes nome = 'Carlos'/>
    </View>
)
}

const style = StyleSheet.create({
    container: {
        justifyContent : 'center',
        alignItems: 'center',
        marginVertical: 10,
    }
})