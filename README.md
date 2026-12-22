# Animes World

App React Native com Expo para explorar animes e mangás, criar uma conta, salvar favoritos e editar o perfil.

## API e banco local

O backend usa Express e MySQL. Siga [server/README.md](server/README.md) para criar as tabelas, configurar as variáveis locais e iniciar a API.

1. Copie `.env.example` para `.env` e substitua o IP de exemplo pelo IPv4 do computador. Em um celular com Expo Go, o celular e o computador precisam estar na mesma rede.
2. Inicie a API em um terminal: `npm start` dentro de `server/`.
3. Instale as dependências do app com `npm install` na raiz.
4. Inicie o Expo com `npm start` e abra o app no Expo Go.

As credenciais do MySQL e o segredo JWT ficam no `server/.env`, que não deve ser compartilhado nem enviado ao Git. O app guarda somente o token de sessão no SecureStore do Expo; a senha fica armazenada no banco como hash bcrypt.

## Fotos de perfil

O seletor de imagens usa o Expo ImagePicker e a imagem é reduzida e convertida para JPEG antes de ser enviada à API. A API guarda a imagem no MySQL junto ao perfil.
