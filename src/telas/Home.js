import { View, Text, StatusBar } from 'react-native';
import { estiloHome } from '../estilo/estiloHome';

function Home() {
  return (
    <View style={estiloHome.container}>

      {/* CORPO */}
      <View style={estiloHome.corpo}>
        <Text style={estiloHome.titulo}>Página Home</Text>
        <Text style={estiloHome.bemVindo}>Bem-vindo(a)</Text>
        <Text style={estiloHome.labelComponente}>COMPONENTE</Text>
        <Text style={estiloHome.tituloAzul}>Tab Navigation</Text>
      </View>

      {/* RODAPÉ */}
      <View style={estiloHome.rodape}>
        <Text style={estiloHome.rodapeTexto}>Helen, Nilson e Marcela • 29/05/2026</Text>
      </View>

    </View>
  );
}

export default Home;
