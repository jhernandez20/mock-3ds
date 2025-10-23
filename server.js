const express = require('express');
const app = express();

app.use(express.json());

app.post('/mock-error', async (req, res) => {
  console.log('Solicitud recibida:', req.body);

  // Simula una demora de 12 segundos
  await new Promise(resolve => setTimeout(resolve, 12000));

  // Respuesta simulada
  res.status(200).json({
    OK: false,
    END_FLOW: true,
    AUTH_METHOD: null
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Mock server corriendo en http://localhost:${PORT}`);
});
