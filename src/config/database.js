require('dotenv').config();

const { Pool } = require('pg');

const pool = new Pool({

  user: process.env.PG_USER,        
  host: process.env.PG_HOST,          
  database: process.env.PG_DATABASE,      
  password: process.env.PG_PASSWORD,
  port: parseInt(process.env.PG_PORT),
});

pool.connect((erro, client, release) => {
  if (erro) {
    console.error('❌ Erro ao conectar ao PostgreSQL:', erro.message);
    console.error('💡 Verifique suas credenciais no arquivo .env');
  } else {
    console.log('✅ Conectado ao PostgreSQL!');
    console.log(`📊 Banco: ${process.env.PG_DATABASE}`);
    console.log(`🏠 Host: ${process.env.PG_HOST}:${process.env.PG_PORT}`);
    release();  // Devolver a conexão ao pool
  }
});

module.exports = pool;