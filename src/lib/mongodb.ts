import { MongoClient, type Db } from "mongodb";

/**
 * Conexão única com o MongoDB, reaproveitada entre requisições (e entre
 * recarregamentos do modo dev), evitando abrir uma conexão nova a cada request.
 *
 * Variáveis de ambiente:
 *  - MONGODB_URI (obrigatória): string de conexão.
 *  - MONGODB_DB  (opcional): nome do banco. Se omitida, usa o nome presente na
 *    URI e, na falta dele, "things-to-do".
 */

const globalForMongo = globalThis as unknown as {
  _mongoClientPromise?: Promise<MongoClient>;
};

function getClient(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("A variável de ambiente MONGODB_URI não está definida.");
  }

  if (!globalForMongo._mongoClientPromise) {
    const client = new MongoClient(uri, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 8000,
      appName: "things-to-do",
    });
    const promise = client.connect();
    // Se a conexão falhar, a próxima requisição tenta de novo em vez de ficar presa.
    promise.catch(() => {
      if (globalForMongo._mongoClientPromise === promise) {
        globalForMongo._mongoClientPromise = undefined;
      }
    });
    globalForMongo._mongoClientPromise = promise;
  }
  return globalForMongo._mongoClientPromise;
}

function resolveDbName(): string {
  if (process.env.MONGODB_DB) return process.env.MONGODB_DB;
  const fromUri = process.env.MONGODB_URI?.match(/^mongodb(?:\+srv)?:\/\/[^/?]+\/([^?]+)/)?.[1];
  return fromUri ? decodeURIComponent(fromUri) : "things-to-do";
}

export async function getDb(): Promise<Db> {
  const client = await getClient();
  return client.db(resolveDbName());
}
