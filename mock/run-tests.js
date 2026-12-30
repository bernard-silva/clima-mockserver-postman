// Sobe o mock local, executa a collection com Newman e encerra
const newman = require('newman');
const servidor = require('./server');

servidor.listen(3000, () => {
  newman.run(
    {
      collection: require('../collections/clima-api-mock.postman_collection.json'),
      environment: require('../environments/mock-local.postman_environment.json'),
      globals: require('../environments/globals.postman_globals.json'),
      reporters: ['cli', 'htmlextra'],
      reporter: { htmlextra: { export: './reports/relatorio.html' } },
    },
    (erro, resumo) => {
      servidor.close();
      const falhas = resumo ? resumo.run.failures.length : 1;
      if (erro) console.error(erro);
      process.exit(erro || falhas ? 1 : 0);
    },
  );
});
