const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

// Servir les fichiers frontend statiques
app.use(express.static(path.join(__dirname, 'public')));

// Endpoints mock API
app.get('/mock/:endpoint', (req, res) => {
    // Ex: /mock/competition, /mock/standings, /mock/matches, /mock/teams
    const endpointName = req.params.endpoint;
    const filePath = path.join(__dirname, 'mock', `${endpointName}_FL1.json`);

    if (fs.existsSync(filePath)) {
        try {
            const rawData = fs.readFileSync(filePath, 'utf8');
            res.json(JSON.parse(rawData));
        } catch (err) {
            res.status(500).json({ error: "Erreur de parsing JSON local." });
        }
    } else {
        res.status(404).json({ error: `Mock file ${endpointName}_FL1.json introuvable.` });
    }
});

// Proxy local (pour simuler le comportement de Vercel Serverless Function)
app.get('/api/football', async (req, res) => {
    const endpoint = req.query.endpoint;
    const API_KEY = process.env.FOOTBALL_API_KEY;

    if (!API_KEY) {
        return res.status(401).json({ error: "Clé API manquante. Lancez avec: FOOTBALL_API_KEY=votre_cle node server.js" });
    }

    try {
        // En Node 18+, fetch est natif
        const response = await fetch(`https://api.football-data.org/v4/${endpoint}`, {
            headers: { 'X-Auth-Token': API_KEY }
        });
        const data = await response.json();
        res.status(response.status).json(data);
    } catch (err) {
        res.status(500).json({ error: "Erreur locale de fetch vers l'API externe" });
    }
});

app.listen(PORT, () => {
    console.log(`Serveur de dev local FootX démarré: http://localhost:${PORT}`);
    console.log(`Pour utiliser les vraies données: FOOTBALL_API_KEY=votre_cle node server.js`);
});

