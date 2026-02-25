export default async function handler(req, res) {
    const { endpoint } = req.query;
    if (!endpoint) return res.status(400).json({ error: 'Endpoint manquant' });

    const API_BASE = 'https://api.football-data.org/v4';
    // Vercel injectera cette variable d'environnement (à définir dans settings > Environment Variables)
    const API_KEY = process.env.FOOTBALL_API_KEY;

    if (!API_KEY) {
        return res.status(500).json({ error: 'FOOTBALL_API_KEY manquante côté serveur' });
    }

    try {
        const response = await fetch(`${API_BASE}/${endpoint}`, {
            headers: {
                'X-Auth-Token': API_KEY
            }
        });

        const data = await response.json();
        res.status(response.status).json(data);
    } catch (err) {
        console.error('Erreur proxy serverless:', err);
        res.status(500).json({ error: 'Erreur Serveur Interne' });
    }
}
