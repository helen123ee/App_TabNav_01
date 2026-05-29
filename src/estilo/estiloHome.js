import { StyleSheet } from 'react-native';

export const estiloHome = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e8eaf0',
  },

  // CORPO
  corpo: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  titulo: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#111',
    textAlign: 'center',
    marginBottom: 8,
  },
  bemVindo: {
    fontSize: 18,
    color: '#444',
    marginBottom: 16,
  },
  labelComponente: {
    fontSize: 11,
    letterSpacing: 3,
    color: '#888',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  tituloAzul: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1565c0',
  },

  // RODAPÉ
  rodape: {
    backgroundColor: '#0d1b2a',
    borderRadius: 16,
    margin: 16,
    padding: 16,
    alignItems: 'center',
  },
  rodapeTexto: {
    color: '#aaa',
    fontSize: 15,
  },
});
