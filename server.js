const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5173;
const PUBLIC_DIR = path.join(__dirname);

// Servir archivos estáticos
app.use(express.static(PUBLIC_DIR));

// SPA fallback - servir index.html para rutas no encontradas (opcional)
app.get('*', (req, res) => {
  res.sendFile(path.join(PUBLIC_DIR, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🌿 SantDiet corriendo en http://localhost:${PORT}`);
  console.log(`📁 Sirviendo archivos desde: ${PUBLIC_DIR}`);
  console.log(`⏹️  Presiona Ctrl+C para detener`);
});