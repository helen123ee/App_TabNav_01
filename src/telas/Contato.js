import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useState } from 'react';
import { estiloContato } from '../estilo/estiloContato';

function Contato() {
  const [nome, setNome] = useState('');
  const [mensagem, setMensagem] = useState('');

  function handleEnviar() {
    if (nome.trim() && mensagem.trim()) {
      Alert.alert('Mensagem Enviada!', `Obrigado, ${nome}!`);
      setNome('');
      setMensagem('');
    } else {
      Alert.alert('Atenção', 'Preencha todos os campos.');
    }
  }

  return (
    <ScrollView contentContainerStyle={estiloContato.container}>

      <Text style={estiloContato.titulo}>Entre em Contato</Text>

      {/* Informações de Contato */}
      <View style={estiloContato.card}>
        <Text style={estiloContato.cardTitulo}>Informações de Contato</Text>
        <Text style={estiloContato.cardTexto}>Celular: (41) 99999-9999</Text>
        <Text style={estiloContato.cardTexto}>Email: professor@email.com</Text>
        <Text style={estiloContato.cardTexto}>LinkedIn: linkedin.com/in/professor</Text>
        <Text style={estiloContato.cardTexto}>Instagram: @professor.dev</Text>
        <Text style={estiloContato.cardTexto}>YouTube: youtube.com/@canaldev</Text>
        <Text style={estiloContato.cardTexto}>Curitiba - PR</Text>
      </View>

      {/* Formulário */}
      <Text style={estiloContato.subtitulo}>Enviar Mensagem</Text>

      <TextInput
        style={estiloContato.input}
        placeholder="Digite seu nome"
        value={nome}
        onChangeText={setNome}
      />

      <TextInput
        style={[estiloContato.input, estiloContato.inputMensagem]}
        placeholder="Digite sua mensagem"
        value={mensagem}
        onChangeText={setMensagem}
        multiline={true}
        numberOfLines={4}
      />

      <TouchableOpacity style={estiloContato.botao} onPress={handleEnviar}>
        <Text style={estiloContato.botaoTexto}>Enviar</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

export default Contato;
