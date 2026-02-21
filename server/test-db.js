require('dotenv').config();
const pool = require('./src/config/db'); // ajuste o caminho se necessário

(async () => {
  try {
    const result = await pool.query('SELECT NOW()');
    console.log('✅ Conectado com sucesso!');
    console.log('Hora do servidor:', result.rows[0]);
    process.exit(0);
  } catch (err) {
    console.error('❌ Erro ao conectar no banco:');
    console.error(err);
    process.exit(1);
  }
})();
