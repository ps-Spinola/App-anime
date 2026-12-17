# Animes World

Base de aplicativo React Native usando Expo. A tela inicial tem uma paisagem vetorial original em estilo pixelado como plano de fundo.

## Executar no Android

1. Instale Node.js LTS.
2. Rode `npm install` nesta pasta.
3. Com um emulador aberto ou um aparelho conectado, rode `npm run android` para compilar e abrir o app Android nativo.

O app usa `react-native-svg` para desenhar a paisagem e não depende de uma imagem remota.

Ao iniciar, o app mostra a tela principal junto com um indicador genérico de carregamento por um breve instante. O Expo Go usa a própria abertura e não exibe a tela nativa configurada pelo projeto; use `npm run android` para gerar/instalar o app nativo com a abertura preta e sem texto.

