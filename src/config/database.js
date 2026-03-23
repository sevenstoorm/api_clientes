const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, "../../.env") });
const { Pool } = require("pg");

// Verificações básicas para facilitar debug
if (!process.env.DB_USER || !process.env.DB_HOST || !process.env.DB_NAME || !process.env.DB_PASSWORD || !process.env.DB_PORT) {
  console.error("❌ Variáveis de ambiente do PostgreSQL não foram encontradas. Verifique .env em back_end/clientespg/.env");
  console.error({
    DB_USER: process.env.DB_USER,
    DB_HOST: process.env.DB_HOST,
    DB_NAME: process.env.DB_NAME,
    DB_PASSWORD: process.env.DB_PASSWORD,
    DB_PORT: process.env.DB_PORT,
  });
  throw new Error("Variáveis de ambiente do PostgreSQL inválidas");
}

if (typeof process.env.DB_PASSWORD !== "string") {
  console.error("❌ DB_PASSWORD deve ser string (SASL requer string)", process.env.DB_PASSWORD);
  throw new Error("DB_PASSWORD precisa ser string");
}

// Função para criar banco de dados se não existir
async function createDatabaseIfNotExists() {
  const tempPool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: 'postgres', // Conecta ao banco padrão
    password: String(process.env.DB_PASSWORD),
    port: Number(process.env.DB_PORT)
  });

  try {
    // Verifica se o banco existe
    const result = await tempPool.query(
      "SELECT 1 FROM pg_database WHERE datname = $1",
      [process.env.DB_NAME]
    );

    if (result.rows.length === 0) {
      console.log(`📦 Criando banco de dados '${process.env.DB_NAME}'...`);
      await tempPool.query(`CREATE DATABASE ${process.env.DB_NAME}`);
      console.log(`✅ Banco de dados '${process.env.DB_NAME}' criado com sucesso!`);
    } else {
      console.log(`✅ Banco de dados '${process.env.DB_NAME}' já existe.`);
    }
  } catch (error) {
    console.error("❌ Erro ao verificar/criar banco de dados:", error.message);
    throw error;
  } finally {
    await tempPool.end();
  }
}

const db = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: String(process.env.DB_PASSWORD),
  port: Number(process.env.DB_PORT)
});

// Inicializar banco e tabelas
async function initializeDatabase() {
  try {
    await createDatabaseIfNotExists();

    // Criar tabela
    await db.query(`
      CREATE TABLE IF NOT EXISTS clientes (
        id SERIAL PRIMARY KEY,
        nome TEXT,
        cpf TEXT,
        telefone TEXT,
        email TEXT,
        datanasc DATE,
        rua TEXT,
        numerocasa TEXT,
        bairro TEXT
      )
    `);
    console.log("✅ Tabela 'clientes' verificada/criada com sucesso!");
  } catch (error) {
    console.error("❌ Erro na inicialização do banco:", error.message);
    throw error;
  }
}

initializeDatabase();

module.exports = db;

module.exports = db;