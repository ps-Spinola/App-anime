# API local

## Requisitos

- Node.js 20 ou superior
- MySQL 8 ou superior em execução no computador
- Expo Go no celular na mesma rede local do computador

## Banco

Execute `database/schema.sql` no MySQL. Depois crie um usuário dedicado para a API e dê acesso somente ao banco `animes_world`:

```sql
CREATE USER 'animes_world_app'@'localhost' IDENTIFIED BY 'uma-senha-local-forte';
GRANT SELECT, INSERT, UPDATE, DELETE ON animes_world.* TO 'animes_world_app'@'localhost';
```

Copie `.env.example` para `.env` e configure os dados do MySQL e um `JWT_SECRET` aleatório com pelo menos 32 caracteres. Não compartilhe nem versione o arquivo `.env`.

Instale as dependências e inicie a API:

```sh
npm install
npm start
```

A API escuta na porta `3000` e aceita conexões da rede local. No app, copie o `.env.example` da raiz para `.env` e substitua `192.168.1.100` pelo endereço IPv4 do computador, encontrado com `ipconfig`. Reinicie o Expo depois de alterar o endereço. O celular deve estar na mesma rede Wi-Fi; libere a porta 3000 para conexões privadas caso o firewall do Windows pergunte.

## Endpoints

- `POST /api/auth/register`: cria conta e inicia sessão
- `POST /api/auth/login`: valida e-mail e senha
- `DELETE /api/auth/session`: encerra e revoga a sessão
- `GET /api/profile`: retorna nome, sobrenome, e-mail e foto
- `PUT /api/profile/avatar`: salva foto JPEG, PNG ou WebP de até 1 MB
- `DELETE /api/profile/avatar`: remove a foto
- `GET /api/profile/favorites`: lista favoritos da conta
- `PUT /api/profile/favorites`: salva um anime ou mangá favorito
- `DELETE /api/profile/favorites`: remove um favorito
- `GET /api/health`: verifica se a API está ativa

As senhas são armazenadas como hash bcrypt. Os tokens duram 12 horas e são revogados no banco ao sair da conta. O app guarda o token no SecureStore do Expo.

## Organização do código

- `API/api.js`: configura o Express, middleware e tratamento de erros
- `API/routes.js`: registra as rotas HTTP e autenticação
- `API/controllers/`: recebe as requisições e monta as respostas
- `API/services/`: valida e executa as regras do app
- `API/repositories/`: concentra as consultas MySQL de usuários, sessões e favoritos
- `src/server.js`: carrega as variáveis locais, confere o banco e inicia o servidor

## Proteções de segurança

- O servidor não libera CORS para qualquer origem; o app nativo não depende de CORS.
- Respostas da API usam cabeçalhos defensivos e `Cache-Control: no-store`.
- O acesso é limitado por `API_ALLOWED_CIDRS`; inclua apenas loopback e a sub-rede privada usada pelo telefone.
- Login aceita até 10 tentativas por IP a cada 15 minutos; cadastro aceita até 5 por hora. O limite fica em memória e é adequado ao servidor local de processo único.
- Senhas são verificadas com bcrypt, têm limite de 72 bytes e não são devolvidas pela API. Contas inexistentes também passam por uma comparação bcrypt para reduzir diferenças de tempo no login.
- Tokens JWT usam HS256, expiram em 12 horas e dependem de sessão ativa no MySQL. Sair revoga a sessão.
- Erros internos não devolvem detalhes do banco. O log registra apenas método, rota e status, sem corpo, senha ou token.
- Use no MySQL uma conta da API com permissões somente para o banco do app; não use `root`.
- A configuração local sem certificados usa HTTP e deve ficar restrita a uma rede privada confiável. HTTP não cifra o tráfego do telefone até o computador.
- Em produção, `NODE_ENV=production` exige TLS. Configure `TLS_CERT_PATH` e `TLS_KEY_PATH` para um certificado confiável e use uma URL `https://` no app.
- Mantenha `.env`, `.env.teste`, certificados e chaves fora do Git. Use criptografia de disco no computador que armazena o MySQL.
