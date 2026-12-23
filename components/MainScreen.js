import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Alert, Animated, Image, Keyboard, PanResponder, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import Svg, { Circle, Path } from 'react-native-svg';
import { addFavorite, getFavorites, removeFavorite } from '../services/authApi';
import ProfileScreen from './ProfileScreen';
import styles, { posterColorStyle } from '../styles/mainScreenStyles';

const categories = ['Tudo', 'Ação', 'Fantasia', 'Aventura'];
const picks = [
  { title: 'Além do horizonte', genre: 'AVENTURA  ·  24 EPISÓDIOS', color: '#F17E58', kind: 'anime' },
  { title: 'Ecos da noite', genre: 'FANTASIA  ·  12 EPISÓDIOS', color: '#7770D8', kind: 'anime' },
];
const catalog = [
  { title: 'A lenda das estrelas', genre: 'FANTASIA  ·  16 EPISÓDIOS', color: '#5555A0', kind: 'anime' },
  ...picks,
  { title: 'Cidade em movimento', genre: 'AÇÃO  ·  12 EPISÓDIOS', color: '#3D9A8D', kind: 'anime' },
  { title: 'Um verão para lembrar', genre: 'ROMANCE  ·  12 EPISÓDIOS', color: '#C86C8C', kind: 'anime' },
  { title: 'Reino do outro lado', genre: 'ISEKAI  ·  24 EPISÓDIOS', color: '#6B8F68', kind: 'anime' },
];
const searchCategories = [
  'Tudo', 'Ação', 'Artes marciais', 'Avant-garde', 'Aventura', 'Carros',
  'Comédia', 'Cotidiano', 'Demônios', 'Drama', 'Escolar', 'Espaço', 'Esportes',
  'Fantasia', 'Ficção científica', 'Gourmet', 'Histórico',
  'Infantil', 'Isekai', 'Jogos', 'Josei', 'Magia', 'Mecha', 'Militar', 'Mistério',
  'Música', 'Paródia', 'Policial', 'Premiados', 'Psicológico', 'Romance', 'Samurai',
  'Seinen', 'Shoujo', 'Shounen', 'Sobrenatural', 'Superpoderes', 'Suspense', 'Terror',
  'Thriller', 'Vampiros',
];
const mangaCatalog = [
  { title: 'O jardim das luas', genre: 'FANTASIA  ·  32 CAPÍTULOS', color: '#6B559E', kind: 'manga' },
  { title: 'Ruas de neon', genre: 'AÇÃO  ·  18 CAPÍTULOS', color: '#D86663', kind: 'manga' },
  { title: 'Cartas para o verão', genre: 'ROMANCE  ·  24 CAPÍTULOS', color: '#43998D', kind: 'manga' },
];
const allCatalog = [...catalog, ...mangaCatalog];
const homeRows = [
  { title: 'Lançamentos recentes', hint: 'Novidades para descobrir', items: [catalog[0], picks[0], catalog[3]] },
  { title: 'Animes mais assistidos', hint: 'Animes populares', items: [picks[1], catalog[2], catalog[4]] },
  { title: 'Filmes mais assistidos', hint: 'Filmes populares', items: [catalog[0], picks[1], catalog[3]] },
  { title: 'OVAs mais assistidos', hint: 'OVAs populares', items: [picks[0], catalog[4], catalog[2]] },
  { title: 'Dublados', hint: 'Animes dublados', items: [catalog[2], picks[0], picks[1]] },
];
const watchProgressKeyPrefix = 'animes-world-watch-progress-';

function normalizeSearchText(value) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function Poster({ color, imageUri }) {
  if (imageUri) return <Image source={{ uri: imageUri }} style={styles.remotePoster} resizeMode="cover" />;

  return (
    <View style={[styles.poster, posterColorStyle(color)]}>
      <View style={styles.posterGlow} />
      <Svg style={styles.posterArt} width="100%" height="100%" viewBox="0 0 150 180" fill="none">
        <Circle cx="112" cy="40" r="25" fill="#F9D98A" fillOpacity=".9" />
        <Path d="M5 155 49 77l20 34 26-50 55 94H5Z" fill="#17172A" fillOpacity=".8" />
        <Path d="m26 155 34-54 25 36 20-28 38 46H26Z" fill="#25223A" />
        <Path d="M0 160h150v20H0z" fill="#11111D" />
      </Svg>
    </View>
  );
}

function CatalogRail({ title, hint, items, onSelect }) {
  if (!items?.length) return null;

  return (
    <>
      <View style={styles.sectionHeading}>
        <View>
          <Text style={styles.sectionTitle}>{title}</Text>
          <Text style={styles.sectionHint}>{hint}</Text>
        </View>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.cards}>
        {items.map((item, index) => {
          return (
            <Pressable key={`${title}:${item.title}:${index}`} accessibilityRole={onSelect ? 'button' : undefined} onPress={onSelect ? () => onSelect(item) : undefined} style={styles.pickCard}>
              <Poster color={item.color} />
              <Text numberOfLines={1} style={styles.pickGenre}>{item.genre}</Text>
              <Text numberOfLines={2} style={styles.pickTitle}>{item.title}</Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </>
  );
}

export default function MainScreen({ user, sessionToken, loading, onSaveAvatar, onSignOut }) {
  const [category, setCategory] = useState('Tudo');
  const [bannerIndex, setBannerIndex] = useState(0);
  const bannerIndexRef = useRef(0);
  const bannerWidthRef = useRef(320);
  const bannerTranslation = useRef(new Animated.Value(0)).current;
  const showBannerRef = useRef(() => {});
  const [saved, setSaved] = useState([]);
  const [favoritesError, setFavoritesError] = useState('');
  const [favoritesRetry, setFavoritesRetry] = useState(0);
  const [favoritesLoading, setFavoritesLoading] = useState(false);
  const [tab, setTab] = useState('Início');
  const [search, setSearch] = useState('');
  const [searchCategory, setSearchCategory] = useState('Tudo');
  const searchScrollRef = useRef(null);
  const filterSectionY = useRef(0);
  const [mangaSearch, setMangaSearch] = useState('');
  const [readingManga, setReadingManga] = useState(null);
  const [readerPage, setReaderPage] = useState(1);
  const [watchProgress, setWatchProgress] = useState({});

  useEffect(() => {
    let active = true;
    SecureStore.getItemAsync(`${watchProgressKeyPrefix}${user.id}`)
      .then((value) => {
        if (!active || !value) return;
        const parsed = JSON.parse(value);
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) setWatchProgress(parsed);
      })
      .catch(() => {});
    return () => { active = false; };
  }, [user.id]);
  useEffect(() => {
    let isMounted = true;
    if (!sessionToken) {
      setSaved([]);
      setFavoritesError('');
      setFavoritesLoading(false);
      return () => { isMounted = false; };
    }

    setFavoritesLoading(true);
    setFavoritesError('');
    getFavorites(sessionToken)
      .then((favorites) => {
        if (isMounted) setSaved(favorites.map((favorite) => `${favorite.kind}:${favorite.title}`));
      })
      .catch((error) => {
        if (isMounted) setFavoritesError(error.message);
      })
      .finally(() => {
        if (isMounted) setFavoritesLoading(false);
      });
    return () => { isMounted = false; };
  }, [sessionToken, favoritesRetry]);
  const filteredCatalog = catalog.filter((item) => {
    const searchableText = normalizeSearchText(`${item.title} ${item.genre}`);
    const matchesText = searchableText.includes(normalizeSearchText(search));
    const matchesCategory = searchCategory === 'Tudo'
      || searchableText.includes(normalizeSearchText(searchCategory));
    return matchesText && matchesCategory;
  });
  const filteredManga = mangaCatalog.filter((item) => normalizeSearchText(`${item.title} ${item.genre}`).includes(normalizeSearchText(mangaSearch)));
  const savedAnime = allCatalog.filter((item) => saved.includes(`${item.kind}:${item.title}`));
  const homePicks = category === 'Tudo'
    ? picks
    : catalog.filter((item) => normalizeSearchText(item.genre).includes(normalizeSearchText(category)));

  useEffect(() => {
    bannerIndexRef.current = 0;
    setBannerIndex(0);
    bannerTranslation.setValue(0);
  }, [bannerTranslation, category]);

  showBannerRef.current = (direction) => {
    const count = homePicks.length;
    if (count < 2) return;
    const nextIndex = (bannerIndexRef.current + direction + count) % count;
    const width = bannerWidthRef.current;
    Animated.timing(bannerTranslation, {
      toValue: direction > 0 ? -width : width,
      duration: 220,
      useNativeDriver: true,
    }).start(({ finished }) => {
      if (!finished) return;
      bannerIndexRef.current = nextIndex;
      setBannerIndex(nextIndex);
      bannerTranslation.setValue(direction > 0 ? width : -width);
      Animated.timing(bannerTranslation, { toValue: 0, duration: 260, useNativeDriver: true }).start();
    });
  };

  const bannerPanResponder = useRef(PanResponder.create({
    onMoveShouldSetPanResponder: (_, gesture) => Math.abs(gesture.dx) > 12 && Math.abs(gesture.dx) > Math.abs(gesture.dy),
    onPanResponderMove: (_, gesture) => bannerTranslation.setValue(gesture.dx),
    onPanResponderRelease: (_, gesture) => {
      if (Math.abs(gesture.dx) > bannerWidthRef.current * 0.2) showBannerRef.current(gesture.dx < 0 ? 1 : -1);
      else Animated.spring(bannerTranslation, { toValue: 0, useNativeDriver: true, speed: 22, bounciness: 4 }).start();
    },
    onPanResponderTerminate: () => Animated.spring(bannerTranslation, { toValue: 0, useNativeDriver: true }).start(),
  })).current;

  useEffect(() => {
    if (homePicks.length < 2) return undefined;
    const timer = setInterval(() => showBannerRef.current(1), 5000);
    return () => clearInterval(timer);
  }, [homePicks.length]);

  const bannerItem = homePicks[bannerIndex % (homePicks.length || 1)];

  function markWatchStatus(item, status) {
    const next = { ...watchProgress, [item.title]: { ...item, status } };
    setWatchProgress(next);
    SecureStore.setItemAsync(`${watchProgressKeyPrefix}${user.id}`, JSON.stringify(next)).catch(() => {
      Alert.alert('Não foi possível salvar', 'O progresso não foi salvo neste aparelho.');
    });
  }

  function chooseWatchStatus(item) {
    Alert.alert(item.title, 'Atualize seu acompanhamento:', [
      { text: 'Continuar assistindo', onPress: () => markWatchStatus(item, 'inProgress') },
      { text: 'Marcar como assistido', onPress: () => markWatchStatus(item, 'completed') },
      ...(watchProgress[item.title] ? [{ text: 'Remover do histórico', style: 'destructive', onPress: () => {
        const next = { ...watchProgress };
        delete next[item.title];
        setWatchProgress(next);
        SecureStore.setItemAsync(`${watchProgressKeyPrefix}${user.id}`, JSON.stringify(next)).catch(() => {});
      } }] : []),
      { text: 'Cancelar', style: 'cancel' },
    ]);
  }

  async function toggleSaved(item) {
    const favoriteKey = `${item.kind}:${item.title}`;
    const wasSaved = saved.includes(favoriteKey);
    setSaved((current) => wasSaved
      ? current.filter((value) => value !== favoriteKey)
      : [...current, favoriteKey]);
    setFavoritesError('');
    if (!sessionToken) return;
    try {
      const favorite = { kind: item.kind, title: item.title };
      if (wasSaved) await removeFavorite(sessionToken, favorite);
      else await addFavorite(sessionToken, favorite);
    } catch (error) {
      setSaved((current) => wasSaved
        ? [...current, favoriteKey]
        : current.filter((value) => value !== favoriteKey));
      setFavoritesError(error.message);
    }
  }

  return (
    <View style={styles.screen}>
      {favoritesError ? <View style={styles.favoriteErrorNotice}>
        <Text style={styles.favoriteErrorText}>{favoritesError}</Text>
        <Pressable accessibilityRole="button" onPress={() => setFavoritesRetry((value) => value + 1)}>
          <Text style={styles.favoriteRetryText}>Tentar novamente</Text>
        </Pressable>
      </View> : null}
      {tab === 'Início' ? <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.topbar}>
          <View>
            <Text style={styles.brand}>Animes World<Text style={styles.brandDot}></Text></Text>
          </View>
          <Pressable accessibilityRole="button" accessibilityLabel="Abrir perfil" onPress={() => setTab('Perfil')} style={styles.avatar}>
            {user.avatar
              ? <Image source={{ uri: user.avatar }} style={styles.avatarPhoto} />
              : <Text style={styles.avatarText}>{user.firstName?.[0]?.toUpperCase() || 'A'}</Text>}
          </Pressable>
        </View>

        <View style={styles.welcomeRow}>
          <View style={styles.welcomeCopy}>
            <Text style={styles.welcomeTitle}>Sua próxima{ '\n' }história começa aqui</Text>
            <Text style={styles.welcomeSubtitle}>Encontre um novo mundo para explorar.</Text>
          </View>
        </View>

        <Animated.View
          {...bannerPanResponder.panHandlers}
          onLayout={({ nativeEvent }) => { bannerWidthRef.current = nativeEvent.layout.width; }}
          style={[styles.feature, { transform: [{ translateX: bannerTranslation }] }]}
        >
          <View style={styles.featureGlow} />
          <View style={styles.featureText}>
            <View style={styles.pill}><Text style={styles.pillText}>PARA DESCOBRIR</Text></View>
            <Text numberOfLines={2} style={styles.featureTitle}>{bannerItem?.title || 'Novas histórias'}</Text>
            <Text style={styles.featureDescription}>{bannerItem?.genre || 'Histórias escolhidas para você'}</Text>
            <Pressable accessibilityRole="button" onPress={() => setTab('Buscar')} style={styles.featureButton}>
              <Text style={styles.featureButtonText}>Ver mais  ›</Text>
            </Pressable>
          </View>
          <Svg style={styles.featureArt} width="170" height="220" viewBox="0 0 170 220" fill="none">
            <Circle cx="105" cy="52" r="38" fill="#F6C96B" fillOpacity=".9" />
            <Path d="m29 210 57-127 21 48 29-91 49 170H29Z" fill="#4D4E9A" />
            <Path d="M55 220c4-53 14-78 34-92 18 15 28 46 31 92H55Z" fill="#17172B" />
            <Path d="m77 151 12-28 13 28-13 17-12-17Z" fill="#F0A783" />
          </Svg>
        </Animated.View>

        <View accessible accessibilityLabel={`Banner ${bannerIndex + 1} de ${homePicks.length}`} style={styles.bannerDots}>
          {homePicks.map((item, index) => <View key={`${item.title}:${index}`} style={[styles.bannerDot, index === bannerIndex && styles.bannerDotActive]} />)}
        </View>

        {Object.values(watchProgress).some((item) => item.status === 'completed') ? <CatalogRail title="Histórico de assistidos" hint="Seus títulos assistidos" items={Object.values(watchProgress).filter((item) => item.status === 'completed')} onSelect={chooseWatchStatus} /> : null}
        {Object.values(watchProgress).some((item) => item.status === 'inProgress') ? <CatalogRail title="Continuar assistindo" hint="Retome de onde parou" items={Object.values(watchProgress).filter((item) => item.status === 'inProgress')} onSelect={chooseWatchStatus} /> : null}
        <View style={styles.sectionHeading}>
          <View><Text style={styles.sectionTitle}>Explore por gênero</Text><Text style={styles.sectionHint}>Qual mundo combina com você?</Text></View>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categories}>
          {categories.map((item) => (
            <Pressable key={item} onPress={() => setCategory(item)} style={[styles.category, category === item && styles.categoryActive]}>
              <Text style={[styles.categoryText, category === item && styles.categoryTextActive]}>{item}</Text>
            </Pressable>
          ))}
        </ScrollView>

        {homeRows.map((row) => <CatalogRail key={row.title} {...row} onSelect={chooseWatchStatus} />)}
      </ScrollView> : tab === 'Perfil' ? <ProfileScreen user={user} loading={loading} onSaveAvatar={onSaveAvatar} onSignOut={onSignOut} /> : tab === 'Buscar' ? <ScrollView ref={searchScrollRef} contentContainerStyle={styles.subPage} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
        <Text style={styles.pageEyebrow}>DESCUBRA SEU PRÓXIMO MUNDO</Text>
        <Text style={styles.pageTitle}>Buscar animes</Text>
        <Text style={styles.pageDescription}>Pesquise por título ou gênero. Deslize a lista para ver todas as categorias.</Text>
        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput value={search} onChangeText={setSearch} placeholder="Ex.: aventura, fantasia..." placeholderTextColor="#858394" style={styles.searchInput} returnKeyType="search" />
          {search.length > 0 && <Pressable accessibilityRole="button" accessibilityLabel="Limpar busca" onPress={() => setSearch('')}><Text style={styles.clearSearch}>×</Text></Pressable>}
        </View>
        <View style={styles.filterHeading} onLayout={({ nativeEvent }) => { filterSectionY.current = nativeEvent.layout.y; }}>
          <Text style={styles.filterTitle}>Filtrar por gênero</Text>
          <Text style={styles.filterHint}>Escolha uma categoria para refinar os resultados</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.searchCategories}>
          {searchCategories.map((item) => <Pressable key={item} accessibilityRole="button" accessibilityState={{ selected: searchCategory === item }} onPress={() => {
            Keyboard.dismiss();
            setSearchCategory(item);
            searchScrollRef.current?.scrollTo({ y: Math.max(filterSectionY.current - 12, 0), animated: true });
          }} style={[styles.searchFilterChip, searchCategory === item && styles.searchFilterChipActive]}><Text style={[styles.searchFilterText, searchCategory === item && styles.searchFilterTextActive]}>{item}</Text></Pressable>)}
        </ScrollView>
        <Text style={styles.resultHeading}>{search || searchCategory !== 'Tudo' ? `${filteredCatalog.length} resultados` : 'SUGESTÕES PARA VOCÊ'}</Text>
        {filteredCatalog.length ? <View style={styles.searchResults}>{filteredCatalog.map((item) => <View key={item.title} style={styles.resultCard}>
          <View style={styles.resultPoster}><Poster color={item.color} /></View>
          <View style={styles.resultInfo}><Text style={styles.pickTitle}>{item.title}</Text><Text style={styles.resultGenre}>{item.genre}</Text></View>
          <Pressable accessibilityRole="button" accessibilityLabel={saved.includes(`${item.kind}:${item.title}`) ? 'Remover da minha lista' : 'Adicionar à minha lista'} onPress={() => toggleSaved(item)} style={styles.resultSave}><Text style={styles.resultSaveText}>{saved.includes(`${item.kind}:${item.title}`) ? '✓' : '+'}</Text></Pressable>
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
          <View style={styles.resultPoster}><Poster color={item.color} /></View>
          <View style={styles.resultInfo}><Text style={styles.pickTitle}>{item.title}</Text><Text style={styles.resultGenre}>{item.genre}</Text><Pressable accessibilityRole="button" onPress={() => setReadingManga(item.title)}><Text style={styles.mangaStatus}>Ler agora  ›</Text></Pressable></View>
          <Pressable accessibilityRole="button" accessibilityLabel={saved.includes(`${item.kind}:${item.title}`) ? 'Remover da minha lista' : 'Adicionar à minha lista'} onPress={() => toggleSaved(item)} style={styles.resultSave}><Text style={styles.resultSaveText}>{saved.includes(`${item.kind}:${item.title}`) ? '✓' : '+'}</Text></Pressable>
        </View>)}</View> : <View style={styles.emptyState}><Text style={styles.emptyIcon}>⌕</Text><Text style={styles.emptyTitle}>Nenhum mangá encontrado</Text><Text style={styles.emptyDescription}>Experimente buscar por outro título ou gênero.</Text></View>}
        </>}
      </ScrollView> : <ScrollView contentContainerStyle={styles.subPage} showsVerticalScrollIndicator={false}>
        <Text style={styles.pageEyebrow}>SEUS FAVORITOS, SEMPRE À MÃO</Text>
        <Text style={styles.pageTitle}>Minha lista</Text>
        <Text style={styles.pageDescription}>Animes e mangás que você quer acompanhar.</Text>
        {favoritesLoading ? <View style={styles.emptyState}><ActivityIndicator size="large" color="#8B5CF6" /></View> : savedAnime.length ? <View style={styles.savedEntries}>{savedAnime.map((item) => <View key={`${item.kind}:${item.title}`} style={styles.listEntry}><View style={styles.listPoster}><Poster color={item.color} /></View><View style={styles.listInfo}><Text style={styles.pickTitle}>{item.title}</Text><Text style={styles.resultGenre}>{item.genre}</Text><Text style={styles.savedLabel}>SALVO NA SUA LISTA</Text></View><Pressable accessibilityRole="button" accessibilityLabel="Remover da minha lista" onPress={() => toggleSaved(item)} style={styles.removeButton}><Text style={styles.removeButtonText}>×</Text></Pressable></View>)}</View> : <View style={styles.emptyState}><Text style={styles.emptyIcon}>♡</Text><Text style={styles.emptyTitle}>Sua lista começa aqui</Text><Text style={styles.emptyDescription}>Adicione os animes que quer assistir e eles vão aparecer aqui.</Text><Pressable accessibilityRole="button" onPress={() => setTab('Buscar')} style={styles.browseButton}><Text style={styles.browseButtonText}>Explorar animes</Text></Pressable></View>}
      </ScrollView>}

      <View style={styles.bottomBar}>
        {['Início', 'Buscar', 'Mangás', 'Minha lista', 'Perfil'].map((item, index) => (
          <Pressable key={item} accessibilityRole="button" accessibilityState={{ selected: tab === item }} onPress={() => setTab(item)} style={styles.tab}>
            {item === 'Perfil' ? (
              <View style={[styles.bottomAvatar, tab === item && styles.bottomAvatarActive]}>
                {user.avatar ? (
                  <Image source={{ uri: user.avatar }} style={styles.bottomAvatarImage} />
                ) : (
                  <Text style={styles.bottomAvatarText}>{user.firstName?.[0]?.toUpperCase() || 'A'}</Text>
                )}
              </View>
            ) : (
              <Text style={[styles.tabIcon, tab === item && styles.tabActive]}>{['⌂', '⌕', '▤', '♡'][index]}</Text>
            )}
            <Text style={[styles.tabLabel, tab === item && styles.tabActive]}>{item}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}
