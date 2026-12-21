# Nossa Lista

Lista compartilhada de lugares, filmes e séries, experiências e viagens para fazer juntos. Itens ficam em **Queremos** até serem concluídos; ao concluir, ganham uma nota e passam para **Realizamos**.

Next.js 16 · React 19 · Tailwind · MongoDB.

## Configuração

```sh
npm install
cp .env.example .env   # preencha MONGODB_URI
npm run dev
```

| Variável      | Obrigatória | Descrição                                                                  |
| ------------- | ----------- | -------------------------------------------------------------------------- |
| `MONGODB_URI` | sim         | String de conexão do MongoDB (Atlas ou local).                             |
| `MONGODB_DB`  | não         | Nome do banco. Padrão: o nome presente na URI, ou `things-to-do`.          |

Os itens ficam na coleção `places`. O índice em `dateChange` é criado automaticamente.
Em produção (Vercel etc.), defina `MONGODB_URI` nas variáveis de ambiente do projeto.

## Migrando dados do Redis

Se você tinha dados no Redis (chave `places-app-data`):

```sh
npm i --no-save redis
# defina REDIS_URL e MONGODB_URI no .env
node --env-file=.env scripts/migrate-redis-to-mongodb.mjs
```

O script pode ser executado mais de uma vez: itens que já existem no MongoDB não são sobrescritos.

## API

| Método   | Rota               | Descrição                                    |
| -------- | ------------------ | -------------------------------------------- |
| `GET`    | `/api/places`      | Lista os itens, do mais recente ao mais antigo |
| `POST`   | `/api/places`      | Cria um item                                 |
| `PATCH`  | `/api/places/:id`  | Atualiza campos de um item (`null` remove)   |
| `DELETE` | `/api/places/:id`  | Exclui um item                               |

Todas as entradas são validadas com zod; links aceitam apenas `http(s)`.

## Scripts

`npm run dev` · `npm run build` · `npm run start` · `npm run lint`
