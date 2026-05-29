import { StyleSheet } from 'react-native';

export const estiloContato = StyleSheet.create({
  container: {
    backgroundColor: '#dce8f5',
    paddingHorizontal: 16,
    paddingBottom: 30,
    paddingTop: 20,
  },

  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#111',
    marginBottom: 16,
  },

  // Card de informações
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  cardTitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111',
    marginBottom: 10,
  },
  cardTexto: {
    fontSize: 14,
    color: '#333',
    marginBottom: 4,
  },

  // Formulário
  subtitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#111',
    marginBottom: 12,
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ccc',
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    marginBottom: 10,
    color: '#111',
  },
  inputMensagem: {
    height: 100,
    textAlignVertical: 'top',
  },

  // Botão
  botao: {
    backgroundColor: '#1565c0',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 4,
  },
  botaoTexto: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
