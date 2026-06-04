import React, { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';

export default function Sumadora() {
  const [numero1, setNumero1] = useState('');
  const [numero2, setNumero2] = useState('');
  const [resultado, setResultado] = useState(0);

  const sumar = () => {
    setResultado(Number(numero1) + Number(numero2));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Sumadora</Text>

      <TextInput
        style={styles.input}
        placeholder="Primer número"
        keyboardType="numeric"
        value={numero1}
        onChangeText={setNumero1}
      />

      <TextInput
        style={styles.input}
        placeholder="Segundo número"
        keyboardType="numeric"
        value={numero2}
        onChangeText={setNumero2}
      />

      <Button title="Sumar" onPress={sumar} />

      <Text style={styles.resultado}>
        Resultado: {resultado}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    marginTop: 40,
    color: 'white',
  },
  input: {
    borderWidth: 1,
    marginBottom: 10,
    padding: 10,
    borderRadius: 5,
    color: 'white',
    backgroundColor: '#333',
  },
  resultado: {
    marginTop: 20,
    fontSize: 20,
    color: 'white',
    backgroundColor: '#333',
    padding: 10,
    borderRadius: 5,
  },
});