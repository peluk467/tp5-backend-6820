const swaggerAutogen = require('swagger-autogen')();

const doc = {
  info: {
    title: 'TP Backend API',
    description: 'Documentación automática generada con swagger-autogen'
  },
  host: 'localhost:3000',
  basePath: '/',
  schemes: ['http'],
  tags: [
    { name: 'Socio', description: 'Operaciones sobre socios' },
    { name: 'Transaccion', description: 'Operaciones sobre transacciones' },
    { name: 'Empleado', description: 'Operaciones sobre empleados' },
    { name: 'Publicacion', description: 'Operaciones sobre publicaciones' }
  ],
  definitions: {
    Socio: {
      nombre: 'Lucas',
      apellido: 'Perez',
      foto: 'http://.../foto.jpg',
      dni: '12345678',
      numeroSocio: 1,
      activo: true
    },
    Transaccion: {
      idiomaOrigen: 'es',
      textoOrigen: 'Hola',
      idiomaDestino: 'en',
      textoDestino: 'Hello',
      emailCliente: 'cliente@ejemplo.com'
    },
    Empleado: {
      apellido: 'Gomez',
      nombre: 'Ana',
      dni: '11223344',
      email: 'ana.gomez@ejemplo.com'
    },
    Publicacion: {
      titulo: 'Primera nota',
      contenido: 'Contenido de prueba',
      imagenAsociada: '',
      fechaPublicacion: '2026-06-14',
      vigente: true,
      empleadoId: 1
    }
  }
};

const outputFile = './swagger_output.json';
const endpointsFiles = ['./index.js']; 

swaggerAutogen(outputFile, endpointsFiles, doc).then(() => {
  console.log('swagger_output.json generado');
});
