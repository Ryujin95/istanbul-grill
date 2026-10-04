const express = require('express');
const path = require('path');
const router = express.Router();
const entrees = require('../model/Entree');

// Route GET pour toutes les entrées/salades
router.get('/entree', (req, res) => {
  res.json(entrees);
});

// Route GET pour les images
router.get('/image/entree/:imageName', (req, res) => {
  const imageRoot = path.resolve(__dirname, '../image/entree');
  const imagePath = path.resolve(imageRoot, req.params.imageName);
  const relativePath = path.relative(imageRoot, imagePath);

  if (
    relativePath === '..' ||
    relativePath.startsWith(`..${path.sep}`) ||
    path.isAbsolute(relativePath)
  ) {
    return res.status(403).json({ error: 'Accès interdit' });
  }

  res.sendFile(imagePath, (error) => {
    if (!error || res.headersSent) return;

    if (error.status === 404) {
      return res.status(404).json({ error: 'Image introuvable' });
    }

    return res.status(500).json({ error: "Impossible de charger l’image" });
  });
});

module.exports = router;
