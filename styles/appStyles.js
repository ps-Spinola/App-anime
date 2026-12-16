import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#000000' },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 28,
    paddingTop: 44,
    paddingBottom: 44,
  },
  eyebrow: { color: '#E5F5D5', fontSize: 13, fontWeight: '700', letterSpacing: 3, marginBottom: 12, textAlign: 'center' },
  title: { color: '#FFFFFF', fontSize: 38, lineHeight: 44, fontWeight: '800', textAlign: 'center' },
  subtitle: { color: '#E5E9E8', fontSize: 16, textAlign: 'center', marginTop: 12 },
  fundo: { flex: 1, backgroundColor: '#000000' },
  loadingScreen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#000000',
  },
});

export default styles;
