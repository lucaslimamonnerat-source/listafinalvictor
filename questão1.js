import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function App() {
  const [number, setNumber] = useState(0);

  return (
    <View style = {styles.container}>
      <View>
        <Text style={styles.titulo}>Olá bbzudos</Text>
      </View>
      <View>
        <Text style={styles.numero}>{number}</Text>
      </View>
   <View style={styles.butoes}>
      <View>
        <Button 
          title="DIMINUI O NUMERO" 
          onPress={() => setNumber(number - 1)} 
        />
      </View>
      <View>
        <Button 
          title="AUMENTA O NUMERO" 
          onPress={() => setNumber(number + 1)} 
        />
      </View>
      </View>
    </View>
  );
}


const styles = StyleSheet.create({
  container : {flex: 1, flexDirection: 'column', justifyContent: 'center', alignItems},
  butoes : {flexDirection: 'row', alignItems: 'center'},
  titulo : {fontSize : 24, fontWeight : 'bold', textAlign : 'center'} ,
  numero : {color : 'green', fontSize : 20, textAlign : 'center'},
});