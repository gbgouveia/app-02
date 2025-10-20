import React, { useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  ImageBackground,
  Animated,
  Alert,
  ScrollView,
} from 'react-native';

export default function NewsListScreen({ navigation }) {
  const noticias = [
    { id: '1', titulo: 'Notícia 1', resumo: 'Resumo da notícia 1', conteudo: 'Conteúdo completo da notícia 1' },
    { id: '2', titulo: 'Notícia 2', resumo: 'Resumo da notícia 2', conteudo: 'Conteúdo completo da notícia 2' },
    { id: '3', titulo: 'Notícia 3', resumo: 'Resumo da notícia 3', conteudo: 'Conteúdo completo da notícia 3' },
  ];

  const scrollY = useRef(new Animated.Value(0)).current;

  const headerOpacity = scrollY.interpolate({
    inputRange: [0, 150],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  return (
    <View style={{ flex: 1 }}>
      <ImageBackground
        source={require('./img/fundo2.png')}
        style={{ flex: 1 }}
        resizeMode="cover"
      >
        <View style={styles.overlay} />

        {/* HEADER TRANSPARENTE AO INÍCIO */}
        <Animated.View style={[styles.headerContainer, { backgroundColor: `rgba(0,0,0,${headerOpacity})` }]}>
          <TouchableOpacity onPress={() => Alert.alert('Menu clicado!')}>
            <Image source={require('./img/menu.png')} style={styles.menu} />
          </TouchableOpacity>

          <Image source={require('./img/logo.png')} style={styles.logo} />

          <View style={styles.headerRight}>
            <TouchableOpacity onPress={() => Alert.alert('Pesquisar')}>
              <Image source={require('./img/search.png')} style={styles.icone} />
            </TouchableOpacity>

            <TouchableOpacity onPress={() => Alert.alert('Notificações')}>
              <Image source={require('./img/bell.png')} style={styles.icone} />
            </TouchableOpacity>

            <TouchableOpacity onPress={() => Alert.alert('Perfil')}>
              <Image source={require('./img/profile.png')} style={styles.icone} />
            </TouchableOpacity>
          </View>
        </Animated.View>

        {/* NOTÍCIAS COMO TEXTOS SIMPLES */}
        <Animated.ScrollView
          contentContainerStyle={styles.container}
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { y: scrollY } } }],
            { useNativeDriver: false }
          )}
        >
          <Text style={styles.header}></Text>
          
          <View  style={styles.textContainer}>
            <Text style={styles.titulo}>Seja muito {'\n'}
              bem-{'\n'}
              vindo(a)!
            </Text>
            <Text style={styles.resumo}>Notícias, eventos, mensagens. 
              {"\n"}Tudo da nossa igreja {'\n'}na palma da sua mão.
            </Text>
            <Text style={styles.mensagem}>"Porque onde estiverem dois 
              {'\n'}ou três reunidos em meu nome, 
              {'\n'}ali estou no meio deles." 
              {"\n"}Mateus 18:20
            </Text>
            
          </View>
          
        </Animated.ScrollView>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 10,
    zIndex: 10,
  },
  logo: {
    width: 60,
    height: 60,
    resizeMode: 'contain',
    marginLeft: 15,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  container: {
    paddingTop: 90,
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginVertical: 15,
    textAlign: 'center',
    color: '#fff',
  },
  textContainer: {
    marginBottom: 20,
  },
  titulo: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#fff',
  },
  resumo: {
    fontSize: 20,
    fontWeight: "bold",
    color: '#fff',
    marginTop: 5,
  },
  mensagem:{
    fontSize: 15,
    color: '#fff',
    marginTop: 5,
  },
  icone: {
    width: 28,
    height: 28,
    resizeMode: 'contain',
    marginLeft: 30,
  },
  menu: {
    width: 28,
    height: 28,
    resizeMode: 'contain',
    marginLeft: 10,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
    zIndex: 0,
  },
});
