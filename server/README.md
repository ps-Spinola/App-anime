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
