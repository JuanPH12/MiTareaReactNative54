import React, { useState } from 'react';
import {
    Button,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

export default function Tabla() {
  const [numero, setNumero] = useState('');
  const [tabla, setTabla] = useState<string[]>([]);

  const generarTabla = () => {
    if (numero.trim() === '') {
      return;
    }

    const num = Number(numero);
    const resultados: string[] = [];

    for (let i = 1; i <= 13; i++) {
      resultados.push(`${num} x ${i} = ${num * i}`);
    }

    setTabla(resultados);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Tabla de Multiplicar</Text>

      <TextInput
        style={styles.input}
        placeholder="Ingrese un número"
        placeholderTextColor="#aaa"
        keyboardType="numeric"
        value={numero}
        onChangeText={setNumero}
      />

      <Button title="Generar Tabla" onPress={generarTabla} />

      <View style={styles.resultadosContainer}>
        {tabla.map((item, index) => (
          <Text key={index} style={styles.resultadoTexto}>
            {item}
          </Text>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flexGrow: 1,
    backgroundColor: '#121212',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    marginTop: 40,
    color: 'white',
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#666',
    marginBottom: 15,
    padding: 10,
    borderRadius: 5,
    color: 'white',
    backgroundColor: '#333',
  },
  resultadosContainer: {
    marginTop: 20,
  },
  resultadoTexto: {
    color: 'white',
    fontSize: 18,
    marginBottom: 5,
  },
});