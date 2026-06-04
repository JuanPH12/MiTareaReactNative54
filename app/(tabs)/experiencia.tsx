import { Button, Linking, StyleSheet, Text, View } from 'react-native';

export default function Experiencia() {
  const abrirVideo = () => {
    Linking.openURL('https://drive.google.com/file/d/17FkuaQvm2-euIWFCtXzGkPkVhksTfviZ/view');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Mi Experiencia</Text>

      <Text>
        Presiona el botón para ver mi video explicando la experiencia.
      </Text>

      <Button title="Ver Video" onPress={abrirVideo} />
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