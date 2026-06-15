const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database');

const app = express();

app.use(express.json({ limit: '50mb' }));
app.use(cors({ origin: 'http://localhost:4200' }));
app.use('/api/socio', require('./src/routes/socio.route'));
app.use('/api/transaccion', require('./src/routes/transaccion.route'));
app.use('/api/publicacion', require('./src/routes/publicacion.route'));
app.use('/api/empleado', require('./src/routes/empleado.route'));
const swaggerUi = require('swagger-ui-express');
let swaggerFile;
try {
  swaggerFile = require('./swagger_output.json');
  app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerFile));
} catch (err) {
  console.log('No swagger_output.json found yet. Run npm run swagger to generate it.');
}


app.set('port', process.env.PORT || 3000);

sequelize.sync({ force: false })
  .then(() => {
    console.log('Tablas sincronizadas');
    app.listen(app.get('port'), () => console.log('Server started on port', app.get('port')));
  })
  .catch(err => console.error('No se pudo iniciar el servidor debido a un error en la BD:', err));
