// L'appel passe désormais par le proxy (/api/football) pour cacher la clé API (Vercel Serverless ou Node.js local)
async function fetchApiData(endpoint) {
    const basePath = endpoint === 'competition' ? 'competitions/FL1' : `competitions/FL1/${endpoint}`;
    const url = `/api/football?endpoint=${basePath}`;

    try {
        const response = await fetch(url);
        if (!response.ok) {
            console.error(`Erreur réseau sur l'endpoint proxy ${endpoint}`);
            return null;
        }
        return await response.json();
    } catch (err) {
        console.error(`Exception sur l'endpoint proxy ${endpoint}:`, err);
        return null;
    }
}

async function startDashboard() {
    console.log("Démarrage du Dashboard...");

    // Appels synchrones pour garantir un load cohérent (idéalement Promise.all)
    const [metaData, standingsData, matchesData, teamsData] = await Promise.all([
        fetchApiData('competition'),
        fetchApiData('standings'),
        fetchApiData('matches'),
        fetchApiData('teams')
    ]);

    // 1. HEADER (Structure à confirmer via samples JSON)
    if (metaData) {
        // TODO: mapper champ exact nom API. Ex: metaData.name 
        const titleEl = document.getElementById('comp-name');
        titleEl.textContent = (metaData.name || metaData.competition?.name) || 'Ligue 1 Uber Eats';

        // TODO: mapper champ exact emblème API. Ex: metaData.emblem
        const emblemUrl = metaData.emblem || metaData.competition?.emblem;
        if (emblemUrl) {
            const logoEl = document.getElementById('comp-logo');
            logoEl.src = emblemUrl;
            logoEl.classList.remove('hidden');
        }

        // TODO: mapper champ exact matchday. Ex: metaData.currentSeason.currentMatchday
        const matchday = metaData.currentSeason?.currentMatchday || '--';
        document.getElementById('comp-season').textContent = `Mise à jour (Journée ${matchday})`;
        document.getElementById('kpi-matchday').textContent = `J${matchday}`;
    }

    // 2. KPIS SUPPLEMENTAIRES (Structure à confirmer via samples JSON)
    if (teamsData) {
        // TODO: mapper champ exact du count. Ex: teamsData.count
        document.getElementById('kpi-teams').textContent = teamsData.count || '--';
    }

    if (matchesData) {
        // TODO: mapper l'array interne. Ex: matchesData.matches
        const matchesArray = matchesData.matches || [];

        // TODO: confirmer statut FINISHED exact 
        const finishedMatches = matchesArray.filter(m => m.status === 'FINISHED');

        let sumGoals = 0;
        finishedMatches.forEach(m => {
            // TODO: confirmer le chemin fullTime home & away
            if (m.score && m.score.fullTime) {
                sumGoals += (m.score.fullTime.home || 0) + (m.score.fullTime.away || 0);
            }
        });

        document.getElementById('kpi-matches').textContent = finishedMatches.length;
        document.getElementById('kpi-goals').textContent = sumGoals;
        document.getElementById('kpi-avg').textContent = finishedMatches.length > 0 ? (sumGoals / finishedMatches.length).toFixed(1) : '--';
    }

    // 3. TABLEAU ET CHARTS (Structure à confirmer via samples JSON)
    if (standingsData) {
        // TODO: mapper le champ du classement exact. Ex: standingsData.standings[0].table
        const tableItems = standingsData.standings?.[0]?.table || [];

        const tbody = document.getElementById('standings-body');
        const chartContainer = document.getElementById('chart-container');

        let maxPoints = 0;

        tableItems.forEach((row, index) => {
            // TODO: extraire points pour max du graphique
            if (row.points > maxPoints) { maxPoints = row.points; }

            // Rendu Tableau Ligne
            // TODO: mapper champs position, crest, won, draw, lost, goalsFor, goalsAgainst
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td class="text-muted">${row.position || (index + 1)}</td>
                <td class="team-cell text-left">
                    <img class="team-crest" src="${row.team?.crest || ''}" alt="">
                    ${row.team?.shortName || row.team?.name || 'Inconnu'}
                </td>
                <td class="pts-bold">${row.points || '--'}</td>
                <td>${row.playedGames || '--'}</td>
                <td>${row.won || '--'}</td>
                <td>${row.draw || '--'}</td>
                <td>${row.lost || '--'}</td>
                <td>${row.goalsFor || '--'}</td>
                <td>${row.goalsAgainst || '--'}</td>
                <td>${row.goalDifference || '--'}</td>
            `;
            tbody.appendChild(tr);
        });

        // Rendu Bar Chart Top 5 points
        const top5 = [...tableItems].sort((a, b) => (b.points || 0) - (a.points || 0)).slice(0, 5);
        if (maxPoints === 0) maxPoints = 100;

        top5.forEach(teamRow => {
            const teamPts = teamRow.points || 0;
            const pct = (teamPts / maxPoints) * 100;
            const barHTML = `
                <div class="chart-bar-row">
                    <div class="chart-label">${teamRow.team?.shortName || teamRow.team?.name || 'Eq.'}</div>
                    <div class="chart-bar-wrapper">
                        <div class="chart-bar" style="width: ${pct}%"></div>
                    </div>
                    <div class="chart-value text-primary">${teamPts}</div>
                </div>
            `;
            chartContainer.insertAdjacentHTML('beforeend', barHTML);
        });
    }
}

document.addEventListener('DOMContentLoaded', startDashboard);
