import React, { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';

export default function Traductor() {
  const [numero, setNumero] = useState('');
  const [resultado, setResultado] = useState('');

  const unidades = [
    '',
    'uno',
    'dos',
    'tres',
    'cuatro',
    'cinco',
    'seis',
    'siete',
    'ocho',
    'nueve',
  ];

  const traducir = () => {
  const num = Number(numero);

  if (isNaN(num) || num < 1 || num > 1000) {
    setResultado('Ingrese un número entre 1 y 1000');
    return;
  }

  setResultado(numeroALetras(num));
};

  function numeroALetras(num: number): string {
  const unidades = [
    '',
    'uno',
    'dos',
    'tres',
    'cuatro',
    'cinco',
    'seis',
    'siete',
    'ocho',
    'nueve',
  ];

  const especiales = [
    'diez',
    'once',
    'doce',
    'trece',
    'catorce',
    'quince',
    'dieciseis',
    'diecisiete',
    'dieciocho',
    'diecinueve',
  ];

  const decenas = [
    '',
    '',
    'veinte',
    'treinta',
    'cuarenta',
    'cincuenta',
    'sesenta',
    'setenta',
    'ochenta',
    'noventa',
  ];

  const centenas = [
    '',
    'ciento',
    'doscientos',
    'trescientos',
    'cuatrocientos',
    'quinientos',
    'seiscientos',
    'setecientos',
    'ochocientos',
    'novecientos',
  ];

  if (num === 1000) return 'mil';
  if (num === 100) return 'cien';

  let resultado = '';

  const centena = Math.floor(num / 100);
  const resto = num % 100;

  if (centena > 0) {
    resultado += centenas[centena] + ' ';
  }

  if (resto < 10) {
    resultado += unidades[resto];
  } else if (resto < 20) {
    resultado += especiales[resto - 10];
  } else if (resto < 30) {
    if (resto === 20) {
      resultado += 'veinte';
    } else {
      resultado += 'veinti' + unidades[resto - 20];
    }
  } else {
    const decena = Math.floor(resto / 10);
    const unidad = resto % 10;

    resultado += decenas[decena];

    if (unidad > 0) {
      resultado += ' y ' + unidades[unidad];
    }
  }

  return resultado.trim();
}

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Traductor</Text>

      <TextInput
        style={styles.input}
        placeholder="Número del 1 al 1000"
        keyboardType="numeric"
        value={numero}
        onChangeText={setNumero}
      />

      <Button title="Traducir" onPress={traducir} />

      <Text style={styles.resultado}>{resultado}</Text>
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