import { StyleSheet, View, Text } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    padding: 16,
  },
  cartao: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 56,
    width: '100%',
    maxWidth: 360,
    marginVertical: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    overflow: 'hidden',
  },
  barraLateral: {   
    width: 10,
    alignSelf: 'stretch',
  },
  conteudoTexto: {
    flex: 1,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  titulo: {
    fontWeight: 'bold',
  },
  subtitulo: {
    color: '#555',
  },
});

function Cartao({ titulo, subtitulo, cor }) {
  return (
    <View style={styles.cartao}>
      <View style={[styles.barraLateral, { backgroundColor: cor }]} />
      <View style={styles.conteudoTexto}>
        <Text style={styles.titulo}>{titulo}</Text>
        <Text style={styles.subtitulo}>{subtitulo}</Text>
      </View>
    </View>
  );
}

export default function App() {
  return (
    <View style={styles.container}>
      <Cartao
        titulo="Oi eu sou o titulo do primeiro cartao"
        subtitulo="Oi eu sou o subtitulo do primeiro cartao"
        cor="blue"
      />
      <Cartao
        titulo="Oi eu sou o titulo do segundo cartao"
        subtitulo="Oi eu sou o subtitulo do segundo cartao"
        cor="green"
      />
      <Cartao
        titulo="Oi eu sou o titulo do terceiro cartao"
        subtitulo="Oi eu sou o subtitulo do terceiro cartao"
        cor="red"
      />
    </View>
  );
}