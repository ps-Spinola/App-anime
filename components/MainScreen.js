import React, { useState } from 'react';
import { Pressable, ScrollView, StatusBar, Text, TextInput, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import styles from '../styles/mainScreenStyles.scss';

const posterColorStyle = (color) => ({ backgroundColor: color });

const categories = ['Tudo', 'Ação', 'Fantasia', 'Aventura'];
const picks = [
  { title: 'Além do horizonte', genre: 'AVENTURA  ·  24 EPISÓDIOS', color: '#F17E58', mark: '01' },
  { title: 'Ecos da noite', genre: 'FANTASIA  ·  12 EPISÓDIOS', color: '#7770D8', mark: '02' },
];
const catalog = [
  { title: 'A lenda das estrelas', genre: 'FANTASIA  ·  16 EPISÓDIOS', color: '#5555A0', mark: '★' },
  ...picks,
  { title: 'Cidade em movimento', genre: 'AÇÃO  ·  12 EPISÓDIOS', color: '#3D9A8D', mark: '03' },
  { title: 'Um verão para lembrar', genre: 'ROMANCE  ·  12 EPISÓDIOS', color: '#C86C8C', mark: '04' },
  { title: 'Reino do outro lado', genre: 'ISEKAI  ·  24 EPISÓDIOS', color: '#6B8F68', mark: '05' },
];
const searchCategories = ['Tudo', 'Ação', 'Aventura', 'Fantasia', 'Romance', 'Isekai'];
const mangaCatalog = [
  { title: 'O jardim das luas', genre: 'FANTASIA  ·  32 CAPÍTULOS', color: '#6B559E', mark: '月' },
  { title: 'Ruas de neon', genre: 'AÇÃO  ·  18 CAPÍTULOS', color: '#D86663', mark: '夜' },
  { title: 'Cartas para o verão', genre: 'ROMANCE  ·  24 CAPÍTULOS', color: '#43998D', mark: '夏' },
];
const allCatalog = [...catalog, ...mangaCatalog];

function Sparkle({ color = '#F6C96B' }) {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Path d="M12 2.5 14.4 9.6 21.5 12l-7.1 2.4L12 21.5l-2.4-7.1L2.5 12l7.1-2.4L12 2.5Z" fill={color} />
    </Svg>
  );
}

function Poster({ color, mark }) {
  return (
    <View style={[styles.poster, posterColorStyle(color)]}>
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
  const [searchCategory, setSearchCategory] = useState('Tudo');
  const [mangaSearch, setMangaSearch] = useState('');
  const [readingManga, setReadingManga] = useState(null);
  const [readerPage, setReaderPage] = useState(1);
  const filteredCatalog = catalog.filter((item) => {
    const matchesText = `${item.title} ${item.genre}`.toLowerCase().includes(search.trim().toLowerCase());
    const matchesCategory = searchCategory === 'Tudo' || item.genre.toLowerCase().includes(searchCategory.toLowerCase());
    return matchesText && matchesCategory;
  });
  const filteredManga = mangaCatalog.filter((item) => `${item.title} ${item.genre}`.toLowerCase().includes(mangaSearch.trim().toLowerCase()));
  const savedAnime = allCatalog.filter((item) => saved.includes(item.title));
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
        <View style={styles.filterHeading}>
          <Text style={styles.filterTitle}>Filtrar por gênero</Text>
          <Text style={styles.filterHint}>Escolha uma categoria para refinar os resultados</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.searchCategories}>
          {searchCategories.map((item) => <Pressable key={item} accessibilityRole="button" accessibilityState={{ selected: searchCategory === item }} onPress={() => setSearchCategory(item)} style={[styles.searchFilterChip, searchCategory === item && styles.searchFilterChipActive]}><Text style={[styles.searchFilterText, searchCategory === item && styles.searchFilterTextActive]}>{item}</Text></Pressable>)}
        </ScrollView>
        <Text style={styles.resultHeading}>{search || searchCategory !== 'Tudo' ? `${filteredCatalog.length} resultados` : 'SUGESTÕES PARA VOCÊ'}</Text>
        {filteredCatalog.length ? <View style={styles.searchResults}>{filteredCatalog.map((item) => <View key={item.title} style={styles.resultCard}>
          <View style={styles.resultPoster}><Poster color={item.color} mark={item.mark} /></View>
          <View style={styles.resultInfo}><Text style={styles.pickTitle}>{item.title}</Text><Text style={styles.resultGenre}>{item.genre}</Text></View>
          <Pressable accessibilityRole="button" accessibilityLabel={saved.includes(item.title) ? 'Remover da minha lista' : 'Adicionar à minha lista'} onPress={() => toggleSaved(item.title)} style={styles.resultSave}><Text style={styles.resultSaveText}>{saved.includes(item.title) ? '✓' : '+'}</Text></Pressable>
        </View>)}</View> : <View style={styles.emptyState}><Text style={styles.emptyIcon}>⌕</Text><Text style={styles.emptyTitle}>Nada por aqui ainda</Text><Text style={styles.emptyDescription}>Tente buscar por outro título ou gênero.</Text></View>}
      </ScrollView> : tab === 'Mangás' ? <ScrollView contentContainerStyle={styles.subPage} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        {readingManga ? <View style={styles.reader}>
          <Pressable accessibilityRole="button" onPress={() => { setReadingManga(null); setReaderPage(1); }} style={styles.readerBack}><Text style={styles.readerBackText}>‹  Voltar para mangás</Text></Pressable>
          <Text style={styles.pageEyebrow}>CAPÍTULO 1</Text>
          <Text style={styles.pageTitle}>{readingManga}</Text>
          <Text style={styles.pageDescription}>Página {readerPage} de 3</Text>
          <View style={styles.mangaPage}>
            <View style={[styles.mangaPanel, styles.mangaPanelLarge]}><Text style={styles.panelSun}>◯</Text><Text style={styles.panelMountain}>山　山　山</Text><Text style={styles.panelCaption}>Naquela manhã, algo mudou no horizonte...</Text></View>
            <View style={styles.mangaPanelRow}><View style={styles.mangaPanel}><Text style={styles.panelCharacter}>シ</Text></View><View style={[styles.mangaPanel, styles.mangaPanelSecond]}><Text style={styles.panelCaption}>“É hora de partir!”</Text></View></View>
            <Text style={styles.pageNumber}>{readerPage}</Text>
          </View>
          <View style={styles.readerControls}><Pressable accessibilityRole="button" disabled={readerPage === 1} onPress={() => setReaderPage((page) => page - 1)} style={[styles.readerButton, readerPage === 1 && styles.readerButtonDisabled]}><Text style={styles.readerButtonText}>‹  Anterior</Text></Pressable><Pressable accessibilityRole="button" onPress={() => setReaderPage((page) => page === 3 ? 1 : page + 1)} style={styles.readerButton}><Text style={styles.readerButtonText}>{readerPage === 3 ? 'Recomeçar' : 'Próxima  ›'}</Text></Pressable></View>
        </View> : <>
        <Text style={styles.pageEyebrow}>HISTÓRIAS PARA LER NO SEU RITMO</Text>
        <Text style={styles.pageTitle}>Biblioteca de mangás</Text>
        <Text style={styles.pageDescription}>Abra um volume e mergulhe em uma nova história.</Text>
        <View style={styles.mangaBanner}>
          <View style={styles.mangaBannerText}><Text style={styles.mangaBannerTag}>LEITURA EM DESTAQUE</Text><Text style={styles.mangaBannerTitle}>Cada página,{ '\n' }um novo mundo.</Text><Text style={styles.mangaBannerCaption}>Mangás para descobrir e acompanhar.</Text></View>
          <View style={styles.mangaBook}><Text style={styles.mangaBookMark}>月</Text><Text style={styles.mangaBookLabel}>MANGA</Text></View>
        </View>
        <View style={styles.mangaSearchBox}><Text style={styles.searchIcon}>⌕</Text><TextInput value={mangaSearch} onChangeText={setMangaSearch} placeholder="Buscar mangás..." placeholderTextColor="#858394" style={styles.searchInput} returnKeyType="search" /></View>
        <Text style={styles.resultHeading}>{mangaSearch ? `${filteredManga.length} resultados` : 'PARA LER AGORA'}</Text>
        {filteredManga.length ? <View style={styles.searchResults}>{filteredManga.map((item) => <View key={item.title} style={styles.resultCard}>
          <View style={styles.resultPoster}><Poster color={item.color} mark={item.mark} /></View>
          <View style={styles.resultInfo}><Text style={styles.pickTitle}>{item.title}</Text><Text style={styles.resultGenre}>{item.genre}</Text><Pressable accessibilityRole="button" onPress={() => setReadingManga(item.title)}><Text style={styles.mangaStatus}>Ler agora  ›</Text></Pressable></View>
          <Pressable accessibilityRole="button" accessibilityLabel={saved.includes(item.title) ? 'Remover da minha lista' : 'Adicionar à minha lista'} onPress={() => toggleSaved(item.title)} style={styles.resultSave}><Text style={styles.resultSaveText}>{saved.includes(item.title) ? '✓' : '+'}</Text></Pressable>
        </View>)}</View> : <View style={styles.emptyState}><Text style={styles.emptyIcon}>⌕</Text><Text style={styles.emptyTitle}>Nenhum mangá encontrado</Text><Text style={styles.emptyDescription}>Experimente buscar por outro título ou gênero.</Text></View>}
        </>}
      </ScrollView> : <ScrollView contentContainerStyle={styles.subPage} showsVerticalScrollIndicator={false}>
        <Text style={styles.pageEyebrow}>SEUS FAVORITOS, SEMPRE À MÃO</Text>
        <Text style={styles.pageTitle}>Minha lista</Text>
        <Text style={styles.pageDescription}>Animes e mangás que você quer acompanhar.</Text>
        {savedAnime.length ? <View style={styles.savedEntries}>{savedAnime.map((item) => <View key={item.title} style={styles.listEntry}><View style={styles.listPoster}><Poster color={item.color} mark={item.mark} /></View><View style={styles.listInfo}><Text style={styles.pickTitle}>{item.title}</Text><Text style={styles.resultGenre}>{item.genre}</Text><Text style={styles.savedLabel}>SALVO NA SUA LISTA</Text></View><Pressable accessibilityRole="button" accessibilityLabel="Remover da minha lista" onPress={() => toggleSaved(item.title)} style={styles.removeButton}><Text style={styles.removeButtonText}>×</Text></Pressable></View>)}</View> : <View style={styles.emptyState}><Text style={styles.emptyIcon}>♡</Text><Text style={styles.emptyTitle}>Sua lista começa aqui</Text><Text style={styles.emptyDescription}>Adicione os animes que quer assistir e eles vão aparecer aqui.</Text><Pressable accessibilityRole="button" onPress={() => setTab('Buscar')} style={styles.browseButton}><Text style={styles.browseButtonText}>Explorar animes</Text></Pressable></View>}
      </ScrollView>}

      <View style={styles.bottomBar}>
        {['Início', 'Buscar', 'Mangás', 'Minha lista'].map((item, index) => (
          <Pressable key={item} accessibilityRole="button" onPress={() => setTab(item)} style={styles.tab}>
            <Text style={[styles.tabIcon, tab === item && styles.tabActive]}>{['⌂', '⌕', '▤', '♡'][index]}</Text>
            <Text style={[styles.tabLabel, tab === item && styles.tabActive]}>{item}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}
