
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function NewsDetailScreen({ route }) {
  const { noticia } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>{noticia.titulo}</Text>
      <Text>{noticia.conteudo}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
  },
});
 