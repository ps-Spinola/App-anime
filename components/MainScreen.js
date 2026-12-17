import React, { useState } from 'react';
import { Pressable, ScrollView, StatusBar, Text, TextInput, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';

const categories = ['Tudo', 'Ação', 'Fantasia', 'Aventura'];
const picks = [
  { title: 'Além do horizonte', genre: 'AVENTURA  ·  24 EPISÓDIOS', color: '#F17E58', mark: '01' },
  { title: 'Ecos da noite', genre: 'FANTASIA  ·  12 EPISÓDIOS', color: '#7770D8', mark: '02' },
];
const catalog = [
  { title: 'A lenda das estrelas', genre: 'FANTASIA  ·  16 EPISÓDIOS', color: '#5555A0', mark: '★' },
  ...picks,
  { title: 'Cidade em movimento', genre: 'AÇÃO  ·  12 EPISÓDIOS', color: '#3D9A8D', mark: '03' },
];

function Sparkle({ color = '#F6C96B' }) {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Path d="M12 2.5 14.4 9.6 21.5 12l-7.1 2.4L12 21.5l-2.4-7.1L2.5 12l7.1-2.4L12 2.5Z" fill={color} />
    </Svg>
  );
}

function Poster({ color, mark }) {
  return (
    <View style={[styles.poster, { backgroundColor: color }]}>
      <View style={styles.posterGlow} />
      <Svg style={styles.posterArt} width="100%" height="100%" viewBox="0 0 150 180" fill="none">
        <Circle cx="112" cy="40" r="25" fill="#F9D98A" fillOpacity=".9" />
        <Path d="M5 155 49 77l20 34 26-50 55 94H5Z" fill="#17172A" fillOpacity=".8" />
        <Path d="m26 155 34-54 25 36 20-28 38 46H26Z" fill="#25223A" />
        <Path d="M0 160h150v20H0z" fill="#11111D" />
      </Svg>
      <Text style={styles.posterMark}>{mark}</Text>
      <View style={styles.posterStar}><Sparkle color="#FFF1C7" /></View>
    </View>
  );
}

export default function MainScreen() {
  const [category, setCategory] = useState('Tudo');
  const [saved, setSaved] = useState([]);
  const [tab, setTab] = useState('Início');
  const [search, setSearch] = useState('');
  const filteredCatalog = catalog.filter((item) => `${item.title} ${item.genre}`.toLowerCase().includes(search.trim().toLowerCase()));
  const savedAnime = catalog.filter((item) => saved.includes(item.title));
  const toggleSaved = (title) => setSaved((current) => current.includes(title) ? current.filter((item) => item !== title) : [...current, title]);

  return (
    <View style={styles.screen}>
      <StatusBar hidden />
      {tab === 'Início' ? <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.topbar}>
          <View>
            <Text style={styles.brand}>Animes World<Text style={styles.brandDot}>.</Text></Text>
          </View>
          <Pressable accessibilityRole="button" accessibilityLabel="Notificações" style={styles.avatar}>
            <Text style={styles.avatarText}>M</Text>
            <View style={styles.onlineDot} />
          </Pressable>
        </View>

        <View style={styles.welcomeRow}>
          <View style={styles.welcomeCopy}>
            <Text style={styles.welcomeTitle}>Sua próxima{ '\n' }história começa aqui.</Text>
            <Text style={styles.welcomeSubtitle}>Encontre um novo mundo para explorar.</Text>
          </View>
          <Sparkle />
        </View>

        <View style={styles.feature}>
          <View style={styles.featureGlow} />
          <View style={styles.featureText}>
            <View style={styles.pill}><Text style={styles.pillText}>DESTAQUE DA SEMANA</Text></View>
            <Text style={styles.featureTitle}>A lenda{ '\n' }das estrelas</Text>
            <Text style={styles.featureDescription}>Uma jornada extraordinária espera por você.</Text>
            <Pressable accessibilityRole="button" onPress={() => toggleSaved(catalog[0].title)} style={styles.featureButton}>
              <Text style={styles.featureButtonText}>{saved.includes(catalog[0].title) ? '✓  Na sua lista' : '＋  Adicionar à lista'}</Text>
            </Pressable>
          </View>
          <Svg style={styles.featureArt} width="170" height="220" viewBox="0 0 170 220" fill="none">
            <Circle cx="105" cy="52" r="38" fill="#F6C96B" fillOpacity=".9" />
            <Path d="m29 210 57-127 21 48 29-91 49 170H29Z" fill="#4D4E9A" />
            <Path d="M55 220c4-53 14-78 34-92 18 15 28 46 31 92H55Z" fill="#17172B" />
            <Path d="m77 151 12-28 13 28-13 17-12-17Z" fill="#F0A783" />
          </Svg>
          <View style={styles.featureStars}><Sparkle color="#FFFFFF" /></View>
        </View>

        <View style={styles.sectionHeading}>
          <View><Text style={styles.sectionTitle}>Explore por gênero</Text><Text style={styles.sectionHint}>Qual mundo combina com você?</Text></View>
          <Text style={styles.sectionArrow}>✦</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categories}>
          {categories.map((item) => (
            <Pressable key={item} onPress={() => setCategory(item)} style={[styles.category, category === item && styles.categoryActive]}>
              <Text style={[styles.categoryText, category === item && styles.categoryTextActive]}>{item}</Text>
            </Pressable>
          ))}
        </ScrollView>

        <View style={styles.sectionHeading}>
          <View><Text style={styles.sectionTitle}>Para descobrir</Text><Text style={styles.sectionHint}>Histórias escolhidas para você</Text></View>
          <Pressable accessibilityRole="button"><Text style={styles.seeAll}>Ver tudo  ›</Text></Pressable>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.cards}>
          {picks.map((item) => (
            <Pressable key={item.mark} style={styles.pickCard}>
              <Poster color={item.color} mark={item.mark} />
              <Text style={styles.pickGenre}>{item.genre}</Text>
              <Text style={styles.pickTitle}>{item.title}</Text>
            </Pressable>
          ))}
        </ScrollView>
      </ScrollView> : tab === 'Buscar' ? <ScrollView contentContainerStyle={styles.subPage} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <Text style={styles.pageEyebrow}>DESCUBRA SEU PRÓXIMO MUNDO</Text>
        <Text style={styles.pageTitle}>Buscar animes</Text>
        <Text style={styles.pageDescription}>Pesquise por título ou gênero.</Text>
        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput value={search} onChangeText={setSearch} placeholder="Ex.: aventura, fantasia..." placeholderTextColor="#858394" style={styles.searchInput} returnKeyType="search" />
          {search.length > 0 && <Pressable accessibilityRole="button" accessibilityLabel="Limpar busca" onPress={() => setSearch('')}><Text style={styles.clearSearch}>×</Text></Pressable>}
        </View>
        <Text style={styles.resultHeading}>{search ? `${filteredCatalog.length} resultados` : 'SUGESTÕES PARA VOCÊ'}</Text>
        {filteredCatalog.length ? <View style={styles.searchResults}>{filteredCatalog.map((item) => <View key={item.title} style={styles.resultCard}>
          <View style={styles.resultPoster}><Poster color={item.color} mark={item.mark} /></View>
          <View style={styles.resultInfo}><Text style={styles.pickTitle}>{item.title}</Text><Text style={styles.resultGenre}>{item.genre}</Text></View>
          <Pressable accessibilityRole="button" accessibilityLabel={saved.includes(item.title) ? 'Remover da minha lista' : 'Adicionar à minha lista'} onPress={() => toggleSaved(item.title)} style={styles.resultSave}><Text style={styles.resultSaveText}>{saved.includes(item.title) ? '✓' : '+'}</Text></Pressable>
        </View>)}</View> : <View style={styles.emptyState}><Text style={styles.emptyIcon}>⌕</Text><Text style={styles.emptyTitle}>Nada por aqui ainda</Text><Text style={styles.emptyDescription}>Tente buscar por outro título ou gênero.</Text></View>}
      </ScrollView> : <ScrollView contentContainerStyle={styles.subPage} showsVerticalScrollIndicator={false}>
        <Text style={styles.pageEyebrow}>SEUS FAVORITOS, SEMPRE À MÃO</Text>
        <Text style={styles.pageTitle}>Minha lista</Text>
        <Text style={styles.pageDescription}>Animes que você quer acompanhar.</Text>
        {savedAnime.length ? <View style={styles.savedEntries}>{savedAnime.map((item) => <View key={item.title} style={styles.listEntry}><View style={styles.listPoster}><Poster color={item.color} mark={item.mark} /></View><View style={styles.listInfo}><Text style={styles.pickTitle}>{item.title}</Text><Text style={styles.resultGenre}>{item.genre}</Text><Text style={styles.savedLabel}>SALVO NA SUA LISTA</Text></View><Pressable accessibilityRole="button" accessibilityLabel="Remover da minha lista" onPress={() => toggleSaved(item.title)} style={styles.removeButton}><Text style={styles.removeButtonText}>×</Text></Pressable></View>)}</View> : <View style={styles.emptyState}><Text style={styles.emptyIcon}>♡</Text><Text style={styles.emptyTitle}>Sua lista começa aqui</Text><Text style={styles.emptyDescription}>Adicione os animes que quer assistir e eles vão aparecer aqui.</Text><Pressable accessibilityRole="button" onPress={() => setTab('Buscar')} style={styles.browseButton}><Text style={styles.browseButtonText}>Explorar animes</Text></Pressable></View>}
      </ScrollView>}

      <View style={styles.bottomBar}>
        {['Início', 'Buscar', 'Minha lista'].map((item, index) => (
          <Pressable key={item} accessibilityRole="button" onPress={() => setTab(item)} style={styles.tab}>
            <Text style={[styles.tabIcon, tab === item && styles.tabActive]}>{['⌂', '⌕', '♡'][index]}</Text>
            <Text style={[styles.tabLabel, tab === item && styles.tabActive]}>{item}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = {
  screen: { flex: 1, backgroundColor: '#11111A' },
  scroll: { paddingTop: 28, paddingBottom: 24 },
  topbar: { paddingHorizontal: 24, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  greeting: { color: '#A6A4B5', fontSize: 10, fontWeight: '800', letterSpacing: 2.2 },
  brand: { color: '#FAF8FF', fontSize: 22, fontWeight: '800', marginTop: 3, letterSpacing: -.5 },
  brandDot: { color: '#F6C96B' },
  avatar: { width: 42, height: 42, borderRadius: 15, backgroundColor: '#302E43', alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#F8D993', fontWeight: '800', fontSize: 17 },
  onlineDot: { width: 9, height: 9, borderRadius: 5, backgroundColor: '#85D6A3', borderWidth: 2, borderColor: '#11111A', position: 'absolute', right: -1, bottom: -1 },
  welcomeRow: { marginTop: 32, marginBottom: 21, paddingHorizontal: 24, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  welcomeCopy: { flex: 1 },
  welcomeTitle: { color: '#F9F7FC', fontSize: 25, lineHeight: 31, fontWeight: '800', letterSpacing: -.6 },
  welcomeSubtitle: { color: '#A6A4B5', fontSize: 12, marginTop: 7 },
  feature: { height: 208, marginHorizontal: 20, borderRadius: 23, backgroundColor: '#35366F', overflow: 'hidden', justifyContent: 'center' },
  featureGlow: { position: 'absolute', width: 220, height: 220, borderRadius: 110, backgroundColor: '#6969B2', opacity: .32, right: -38, top: -71 },
  featureText: { zIndex: 2, width: '66%', paddingLeft: 18, paddingVertical: 18 },
  pill: { alignSelf: 'flex-start', backgroundColor: '#F6C96B', paddingHorizontal: 9, paddingVertical: 5, borderRadius: 6 },
  pillText: { color: '#292338', fontSize: 8, fontWeight: '900', letterSpacing: 1 },
  featureTitle: { color: '#FFFDF8', fontSize: 25, lineHeight: 28, fontWeight: '900', marginTop: 12 },
  featureDescription: { color: '#D7D6EA', fontSize: 10, lineHeight: 15, marginTop: 6, maxWidth: 170 },
  featureButton: { backgroundColor: '#F8F5FF', borderRadius: 9, alignSelf: 'flex-start', paddingVertical: 9, paddingHorizontal: 11, marginTop: 12 },
  featureButtonText: { color: '#28263C', fontWeight: '800', fontSize: 10 },
  featureArt: { position: 'absolute', right: -12, bottom: -5 },
  featureStars: { position: 'absolute', right: 20, top: 18 },
  sectionHeading: { paddingHorizontal: 24, marginTop: 27, marginBottom: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sectionTitle: { color: '#F9F7FC', fontSize: 17, fontWeight: '800' },
  sectionHint: { color: '#8E8C9D', fontSize: 10, marginTop: 4 },
  sectionArrow: { color: '#F6C96B', fontSize: 19 },
  categories: { paddingHorizontal: 20, gap: 8 },
  category: { paddingHorizontal: 17, paddingVertical: 10, borderRadius: 20, backgroundColor: '#1D1C29', borderWidth: 1, borderColor: '#2B2938' },
  categoryActive: { backgroundColor: '#F6C96B', borderColor: '#F6C96B' },
  categoryText: { color: '#B6B3C3', fontSize: 11, fontWeight: '700' },
  categoryTextActive: { color: '#292338' },
  seeAll: { color: '#F6C96B', fontSize: 10, fontWeight: '700' },
  cards: { paddingHorizontal: 20, gap: 13 },
  pickCard: { width: 146 },
  poster: { height: 153, borderRadius: 15, overflow: 'hidden', justifyContent: 'flex-end' },
  posterGlow: { position: 'absolute', width: 100, height: 100, borderRadius: 50, backgroundColor: '#FFE2A2', opacity: .22, right: -16, top: 5 },
  posterArt: { position: 'absolute', left: 0, top: 0 },
  posterMark: { color: '#FFF8E6', fontSize: 35, fontWeight: '900', opacity: .45, position: 'absolute', left: 10, top: 9 },
  posterStar: { position: 'absolute', right: 10, top: 10 },
  pickGenre: { color: '#A6A4B5', fontSize: 8, fontWeight: '800', letterSpacing: .8, marginTop: 9 },
  pickTitle: { color: '#F9F7FC', fontSize: 13, fontWeight: '800', marginTop: 4 },
  bottomBar: { height: 67, paddingBottom: 7, backgroundColor: '#171621', borderTopWidth: 1, borderTopColor: '#292735', flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center' },
  tab: { alignItems: 'center', justifyContent: 'center', minWidth: 75 },
  tabIcon: { color: '#777586', fontSize: 21, height: 24 },
  tabLabel: { color: '#777586', fontSize: 9, fontWeight: '600', marginTop: 2 },
  tabActive: { color: '#F6C96B' },
  subPage: { flexGrow: 1, paddingHorizontal: 22, paddingTop: 43, paddingBottom: 28 },
  pageEyebrow: { color: '#F6C96B', fontSize: 9, fontWeight: '900', letterSpacing: 1.6 },
  pageTitle: { color: '#F9F7FC', fontSize: 29, fontWeight: '900', marginTop: 8 },
  pageDescription: { color: '#A6A4B5', fontSize: 12, marginTop: 6, marginBottom: 24 },
  searchBox: { minHeight: 52, borderRadius: 14, backgroundColor: '#1D1C29', borderWidth: 1, borderColor: '#302E3D', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14 },
  searchIcon: { color: '#F6C96B', fontSize: 24, marginRight: 9 },
  searchInput: { flex: 1, color: '#F9F7FC', fontSize: 12, paddingVertical: 12 },
  clearSearch: { color: '#A6A4B5', fontSize: 22, paddingHorizontal: 4 },
  resultHeading: { color: '#A6A4B5', fontSize: 9, fontWeight: '800', letterSpacing: 1.3, marginTop: 27, marginBottom: 13 },
  searchResults: { gap: 12 },
  resultCard: { flexDirection: 'row', alignItems: 'center', padding: 9, borderRadius: 16, backgroundColor: '#1B1A27', borderWidth: 1, borderColor: '#292735' },
  resultPoster: { width: 62, height: 72, borderRadius: 10, overflow: 'hidden' },
  resultInfo: { flex: 1, paddingHorizontal: 12 },
  resultGenre: { color: '#9A98A8', fontSize: 8, fontWeight: '700', letterSpacing: .5, marginTop: 6 },
  resultSave: { width: 34, height: 34, borderRadius: 12, backgroundColor: '#302E43', alignItems: 'center', justifyContent: 'center', marginRight: 3 },
  resultSaveText: { color: '#F6C96B', fontSize: 20, fontWeight: '700' },
  emptyState: { flex: 1, minHeight: 270, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24 },
  emptyIcon: { color: '#F6C96B', fontSize: 38, marginBottom: 12 },
  emptyTitle: { color: '#F9F7FC', fontSize: 17, fontWeight: '800', textAlign: 'center' },
  emptyDescription: { color: '#A6A4B5', fontSize: 11, lineHeight: 17, textAlign: 'center', marginTop: 7, maxWidth: 250 },
  browseButton: { backgroundColor: '#F6C96B', borderRadius: 12, paddingHorizontal: 17, paddingVertical: 11, marginTop: 19 },
  browseButtonText: { color: '#292338', fontSize: 11, fontWeight: '800' },
  listEntry: { flexDirection: 'row', alignItems: 'center', padding: 10, borderRadius: 16, backgroundColor: '#1B1A27', borderWidth: 1, borderColor: '#292735', marginTop: 3 },
  savedEntries: { gap: 12 },
  listPoster: { width: 78, height: 92, borderRadius: 11, overflow: 'hidden' },
  listInfo: { flex: 1, paddingHorizontal: 13 },
  savedLabel: { color: '#85D6A3', fontSize: 8, fontWeight: '800', letterSpacing: .8, marginTop: 12 },
  removeButton: { width: 32, height: 32, borderRadius: 11, backgroundColor: '#302E43', alignItems: 'center', justifyContent: 'center' },
  removeButtonText: { color: '#C6C3D2', fontSize: 21 },
};
