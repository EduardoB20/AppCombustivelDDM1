import { useFonts, Poppins_400Regular, Poppins_700Bold } from '@expo-google-fonts/poppins';
import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Button,
  Image,
  Alert,
  SafeAreaView, 
  ScrollView
} from 'react-native';
import * as Font from 'expo-font';

Font.loadAsync({
  'Poppins-Regular': require('./assets/fonts/Poppins-Regular.ttf'),
  'Poppins-Bold': require('./assets/fonts/Poppins-Bold.ttf'),
});
export default function App() {


  const [telaAtual, setTelaAtual] = useState('login');

  // Estados tela login
  const [usuario, setUsuario] = useState('');
  const [senha, setSenha] = useState('');

  // Estados tela calculo
  const [precoEtanol, setPrecoEtanol] = useState('');
  const [precoGasolina, setPrecoGasolina] = useState('');
  const [resultado, setResultado] = useState('');
  const [tela_erro, setErroLogin] = useState('');


  
  // funçoes
  const handleLogin = () => {
    // login
    if (usuario.trim() == 'admin' && senha.trim() == '1234') {
      setTelaAtual('home');
    } else {
     setErroLogin('Login ou senha está incorreto');
    }
  };

  const calcularCombustivel = () => {
    // , = .
    const etanol = parseFloat(precoEtanol.replace(',', '.'));
    const gasolina = parseFloat(precoGasolina.replace(',', '.'));

    if (isNaN(etanol) || isNaN(gasolina) || etanol <= 0 || gasolina <= 0) {
      setErroLogin('Insira as informações corretamente');
      setResultado('')
      return; 
    }

    // conta
    const razao = etanol / gasolina;

    if (razao <= 0.7) {
      setResultado('Etanol compensa mais!');
      setErroLogin('')
    } else {
      setResultado('Gasolina compensa mais!');
      setErroLogin('')
    }
  };

  const limparCalculo = () => {
    setPrecoEtanol('');
    setPrecoGasolina('');
    setResultado('');
    setErroLogin('')
  };

  const fazerLogout = () => {
    setUsuario('');
    setSenha('');
    limparCalculo();
    setTelaAtual('login');
  };


  return (

    <SafeAreaView
      style={[
        style.containerPrincipal,
        telaAtual === 'login' && style.containerLogin,
        telaAtual === 'home' && style.containerHome,
        telaAtual === 'calculo' && style.containerCalculo
      ]}
    >
      <ScrollView contentContainerStyle={style.scrollContainer}>

        {/* ================= Tela Login ================= */}
        {telaAtual === 'login' && (
          <View style={style.card}>
            <Image
              source={require('./assets/bombagasolina.png')}
              style={style.logo}
            />
            <Text style={style.titulo}>Bem-vindo(a) a Economize!</Text>
            <Text style={style.subtitulo}>Faça login para continuar</Text>

            <TextInput
              style={style.input}
              placeholder="Usuário"
              value={usuario}
              onChangeText={setUsuario}
            />
            <TextInput
              style={style.input}
              placeholder="Senha"
              secureTextEntry={true}
              value={senha}
              onChangeText={setSenha}
            />

            {tela_erro !== '' && (
              <View style={style.caixaResultado_Vermelho}>
                <Text style={style.textoResultado_Vermelho}>{tela_erro}</Text>
              </View>
            )}
            <View style={style.espacoBotao}>
              <Button title="Entrar" color="#1d7dc7" fontFamily="Poppins-Bold" onPress={handleLogin} />
            </View>
          </View>
        )}

        {/* ================= Tela Inicial ================= */}
        {telaAtual === 'home' && (
          <View style={style.card}>
            <Image
              source={require('./assets/fotoperfil.png')}
              style={style.logo}
            />
            <Text style={style.titulo}>Olá, {usuario}!</Text>
            <Text style={style.subtitulo}>Qual ferramenta você deseja usar?</Text>

            <View style={style.espacoBotao}>
              <Button
                title="Calculador Etanol/Gasolina"
                color="#3498db"
                onPress={() => setTelaAtual('calculo')}
              />
            </View>

            <View style={style.espacoBotao}>
              <Button title="Sair da Conta" color="#e74c3c"  onPress={fazerLogout} />
            </View>
          </View>

        )}

        {/* ================= Tela Calculo ================= */}
        {telaAtual === 'calculo' && (
          <View style={style.card}>
            <Text style={style.titulo}>Etanol ou Gasolina?</Text>
            <Text style={style.subtitulo}>Insira os preços atuais abaixo:</Text>

            <Text style={style.labelInput}>Preço do Etanol (R$):</Text>
            <TextInput
              style={style.input}
              placeholder="Ex: 3.89"
              placeholderTextColor="#999999"
              keyboardType="numeric"
              value={precoEtanol}
              onChangeText={setPrecoEtanol}
            />

            <Text style={style.labelInput}>Preço da Gasolina (R$):</Text>
            <TextInput
              style={style.input}
              placeholder="Ex: 5.59"
              placeholderTextColor="#999999"
              keyboardType="numeric"
              value={precoGasolina}
              onChangeText={setPrecoGasolina}
            />

            <View style={style.espacoBotao}>
              <Button title="Calcular Melhor Opção" color="#2ecc71" fontFamily="Poppins-Bold" onPress={calcularCombustivel} />
            </View>

            {/* mostrar o resultado se existir */}
            {resultado !== '' && (
              <View style={style.caixaResultado}>
                <Text style={style.textoResultado}>{resultado}</Text>
              </View>
            )}
            {tela_erro !== '' && (
              <View style={style.caixaResultado_Vermelho}>
                <Text style={style.textoResultado_Vermelho}>{tela_erro}</Text>
              </View>
            )}

            <View style={style.containerBotoesAlinhados}>
              <View style={style.botaoPequeno}>
                <Button title="Limpar" color="#7f8c8d" onPress={limparCalculo} />
              </View>
              <View style={style.botaoPequeno}>
                <Button title="Voltar" color="#3498db" onPress={() => setTelaAtual('home')} />
              </View>
            </View>
          </View>
        )}

      </ScrollView>
    </SafeAreaView>
  );
}

// css
const style = StyleSheet.create({
  containerPrincipal: {

    marginLeft: '550px',
  },
  containerLogin: {
    marginLeft: '550px',
  },
  containerHome: {
    marginLeft: '550px',
    marginTop: '120px',
    width: '500px',
    height: '500px'

  },
  containerCalculo: {
    marginLeft: '550px',
    marginTop: '120px',
    width: '500px',
    height: '500px'
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 15,
    padding: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
    alignItems: 'center',
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 20,
    resizeMode: 'contain',
  },
  titulo: {
    fontFamily: 'Poppins-Bold',
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'center',
    marginBottom: 5,
  },
  subtitulo: {
    fontFamily: 'Poppins-Bold',
    fontSize: 14,
    color: '#7f8c8d',
    textAlign: 'center',
    marginBottom: 25,
  },
  labelInput: {

    alignSelf: 'flex-start',
    fontWeight: 'bold',
    color: '#34495e',
    marginBottom: 5,
    marginLeft: 5,
  },
  input: {
    width: '100%',
    height: 50,
    backgroundColor: '#f1f2f6',
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 16,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#dcdde1',
  },
  espacoBotao: {
    width: '100%',
    marginVertical: 8,
    borderRadius: 8,
    overflow: 'hidden',
  },
  caixaResultado: {
    width: '100%',
    backgroundColor: '#e8f8f5',
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#2ecc71',
    marginVertical: 15,
    alignItems: 'center',

  },  
  caixaResultado_Vermelho: {
    width: '100%',
    backgroundColor: '#a76466',
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ae2729',
    marginVertical: 15,
    alignItems: 'center',

  },  textoResultado_Vermelho: {
    fontFamily: 'Poppins-Bold',
    fontSize: 18,
    fontWeight: 'bold',
    color: '#e7e7e7',
  },
  textoResultado: {
    fontFamily: 'Poppins-Bold',
    fontSize: 18,
    fontWeight: 'bold',
    color: '#27ae60',
  },
  containerBotoesAlinhados: {
    flexDirection: 'row', // Deixa um do laad do outro
    justifyContent: 'space-between', // Espaço entre os botoes
    width: '100%',
    marginTop: 15,
  },
  botaoPequeno: {
    width: '46%',
    borderRadius: 8,
  }
});