import {View, StyleSheet, Text} from 'react-native'

function Saudacoes ({nome = 'visitante'}){
return(
    <View>
        <Text>Olá, {nome}</Text>
    </View>
)
}
export default function App(){
return(
    <View style = {style.container}>
        <Saudacoes/>
        <Saudacoes nome = 'Ana'/>
        <Saudacoes nome = 'Carlos'/>
    </View>
)
}

const style = StyleSheet.create({
    container: {
        justifyContent : 'flex-start',
        alignItems: 'center',
        marginVertical: 10,
    }
})