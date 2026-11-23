import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={style.container}>
      <View style={style.cabecalho}>
        <Text style={style.titulo}>WOW EU SOU UM TITULO MTO IRADO</Text>
      </View>

      <View style={style.corpo} />

      <View style={style.rodape} />
    </View>
  );
}

const style = StyleSheet.create({
  container: {
    flex: 1,
  },
  titulo: {
    fontSize: 14,
    fontWeight: 'bold',
    marginHorizontal: 10,
    color: 'white',
  },
  cabecalho: {
    height: 60, 
    backgroundColor: 'blue',
    justifyContent: 'center',
  },
  corpo: {
    flex: 1,
  },
  rodape: {
    height: 50,
    backgroundColor: 'blue',
  },
});