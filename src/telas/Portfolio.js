import { View, Text, SectionList, Image } from 'react-native';
import { estiloPortfolio } from '../estilo/estiloPortfolio';

const dados = [
  {
    title: 'Acadêmicos',
    data: [
      { curso: 'Medicina', inst: 'UTFPR (Graduação)', data: '10/03/2000' },
      { curso: 'Analise de sistema', inst: 'PUCPR (Especialização)', data: '30/04/2005' },
      { curso: 'Educação fisica', inst: 'PUCPR (Mestrado)', data: '11/06/2016' },
    ],
  },
  {
    title: 'Projetos Web',
    data: [
      { curso: 'Site Portfólio Pessoal', inst: 'HTML, CSS, JavaScript', data: '2022' },
      { curso: 'Sistema de Cadastro', inst: 'React + Node.js', data: '2023' },
    ],
  },
  {
    title: 'Projetos Mobile',
    data: [
      { curso: 'App de Tarefas', inst: 'React Native + Expo', data: '2024' },
      { curso: 'App de Notícias', inst: 'React Native', data: '2025' },
    ],
  },
  {
    title: 'Língua Estrangeira',
    data: [
      { curso: 'Mandarim', inst: 'Avançado', data: '' },
      { curso: 'frances', inst: 'Intermediário', data: '' },
    ],
  },
];

function Portfolio() {
  return (
    <SectionList
      sections={dados}
      keyExtractor={(item, index) => item.curso + index}
      ListHeaderComponent={() => (
        <View style={estiloPortfolio.header}>
          <Image
            source={require('../img/avatar.jpg')}
            style={estiloPortfolio.avatar}
          />
          <Text style={estiloPortfolio.titulo}>Meu Portfólio</Text>
        </View>
      )}
      renderSectionHeader={({ section: { title } }) => (
        <Text style={estiloPortfolio.secaoTitulo}>{title}</Text>
      )}
      renderItem={({ item }) => (
        <View style={estiloPortfolio.card}>
          <Text style={estiloPortfolio.cardTitulo}>{item.curso}</Text>
          <Text style={estiloPortfolio.cardSub}>- {item.inst}</Text>
          {item.data ? (
            <Text style={estiloPortfolio.cardSub}>- {item.data}</Text>
          ) : null}
        </View>
      )}
      contentContainerStyle={estiloPortfolio.container}
    />
  );
}

export default Portfolio;
