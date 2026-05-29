import { StyleSheet } from 'react-native';

export const estiloPortfolio = StyleSheet.create({
  container: {
    backgroundColor: '#dce8f5',
    paddingHorizontal: 16,
    paddingBottom: 24,
  },

  // Cabeçalho
  header: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 10,
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#111',
  },

  // Seção
  secaoTitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1565c0',
    marginTop: 12,
    marginBottom: 6,
  },

  // Card de item
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  cardTitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111',
    marginBottom: 4,
  },
  cardSub: {
    fontSize: 14,
    color: '#444',
    marginTop: 2,
  },
});
