// server.js
const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// JSON Body Parser aktivieren
app.use(express.json());

// Statische Dateien aus "public" bereitstellen
app.use(express.static(path.join(__dirname, 'public')));

// Pfad für die Textdatei
const dataFile = path.join(__dirname, 'entries.txt');

// POST-Endpunkt zum Speichern
app.post('/save', (req, res) => {
  const { name, password } = req.body || {};

  if (!name) {
    return res.status(400).send('Name fehlt.');
  }

  const timestamp = new Date().toISOString();
  // Achtung: Passwörter im Klartext sind nur zu Lernzwecken okay!
  const line = `${timestamp} - ${name} - ${password}\n`;

  fs.appendFile(dataFile, line, (err) => {
    if (err) {
      console.error('Fehler beim Schreiben:', err);
      return res.status(500).send('Speicherfehler.');
    }
    res.status(200).send('OK');
  });
});

// Server starten
app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ Server läuf auf Port ${PORT}`);
});
