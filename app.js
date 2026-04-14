
  const express = require('express');
  require('dotenv').config();

  const app = express();

  const PORT = process.env.PORT || 3000;

 
  app.use(express.json());

  const topicosRoutes = require('./src/Router/topicoRoutes');
  const questoesRoutes = require('./src/Router/questaoRoutes');

  app.use('/topicos', topicosRoutes);
  app.use('/questoes', questoesRoutes);

  app.get('/', (req, res) => {
    res.json({
      mensagem: 'API de Biologia com PostgreSQL - Bem-vindo!',
      versao: '1.0',
      banco: 'PostgreSQL',
      status: 'Online'
    });
  });

  app.listen(PORT, () => {
    console.log('='.repeat(50));
    console.log('🚀 Servidor de Biologia Rodando!');
    console.log(`📍 URL: http://localhost:${PORT}`);
    console.log(`💾 Banco de Dados: PostgreSQL`);
    console.log(`🏗️  Arquitetura: MVC (Model-View-Controller)`);
    console.log('='.repeat(50));
    console.log('📋 Rotas principais disponíveis:');
    console.log(`   Tópicos:  http://localhost:${PORT}/topicos`);
    console.log(`   Questões: http://localhost:${PORT}/questoes`);
    console.log('--- Rotas Especiais ---');
    console.log(`   View:       http://localhost:${PORT}/questoes/detalhes`);
    console.log(`   :      http://localhost:${PORT}/questoes/buscar/planta`);
    console.log('='.repeat(50));
  });

  module.exports = app;