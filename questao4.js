import {Button, View, Text, StyleSheet} from 'react-native';
import {useState} from 'react';


export default function App(){
    const [mostra, setMostrar] = useState(false)
    return ( 
    <View style = {style.container}>
        <Button onPress={ () => setMostrar(!mostra)} title = {mostra ? 'esconder' : 'mostrar'}> <Text>{mostra}</Text> </Button>
        {mostra && <Text>pintinho</Text>}
    </View>
    )
};

const style = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
        flex: 1,
        gap: 5
    }
})