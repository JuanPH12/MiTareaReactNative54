import { Image, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Image
        source={require('../../assets/images/me.jpeg')}
        style={styles.foto}
      />

      <Text style={styles.texto}>Nombre: Juan</Text>
      <Text style={styles.texto}>Apellido: Paredes</Text>
      <Text style={styles.texto}>
        Correo: anibaljuan1202@gmail.com
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#333',
  },
  foto: {
    width: 150,
    height: 150,
    borderRadius: 10,
    marginBottom: 20,
  },
  texto: {
    fontSize: 18,
    marginBottom: 10,
    color: 'white',
    backgroundColor: '#333',
    padding: 10,
    borderRadius: 5,
  },
});
    