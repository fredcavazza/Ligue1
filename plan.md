# plan.md
## A. Pré-requis
- Clé API valide générée sur football-data.org.
- Compréhension des limites du plan gratuit (10 requêtes/minute).
- Fichiers d'échantillons JSON (FL1) disponibles pour valider la structure réelle avec Antigravity.
- Création du projet mono-page dans l'éditeur visuel no-code Antigravity.

## B. Configuration Antigravity (datasource + headers)
- **Base URL commune :** `https://api.football-data.org/v4/competitions/FL1`
- **Méthode d'authentification :** Ajout obligatoire d'un header HTTP `X-Auth-Token` avec la clé API pour toutes les requêtes afin de ne pas bloquer les appels.
- **Paramètres globaux :** Tous les appels doivent impérativement pointer vers le code compétition `FL1`.

## C. Collections (liste + endpoints)
1. **competition_meta** -> `GET /` (Métadonnées, nom, logo)
2. **standings_fl1** -> `GET /standings` (Tableau de classement et statistiques aggregées Equipes)
3. **matches_fl1** -> `GET /matches` (Liste des matchs pour les KPIs buts / compteurs)
4. **teams_fl1** -> `GET /teams` (Liste globale des équipes)

## D. Composants UI (header, KPI, table standings, charts)
- **Header :** Nom de la compétition, Identité visuelle (logo API).
- **KPIs (5 cards) :** Équipes, Matchs joués, Buts, Moy. Buts/M, Journée.
- **Table standings :** Grille des résultats complets (Position, Équipe, Pts, J, V, N, D, Différence).
- **Charts :** 1 Bar chart horizontal minimal (Top 5 Pts) pour valider le principe mono-page MVP, sur fond sombre (dark-tech).

## E. Mapping data -> UI (sans champs exacts, à valider)
- **Header -> competition_meta :** ex: champ nom / ex: champ logo. (Structure à confirmer via samples JSON).
- **KPI Équipes -> teams_fl1 ou standings_fl1 :** ex: longueur du tableau équipes. (Structure à confirmer via samples JSON).
- **KPI Matchs/Buts -> matches_fl1 :** ex: filtrer sur statut FINISHED, sommer champ score. (Structure à confirmer via samples JSON).
- **Table -> standings_fl1 :** ex: tableau principal. (Structure à confirmer via samples JSON).
- **Chart -> standings_fl1 :** ex: trier tableau principal. (Structure à confirmer via samples JSON).

## F. Stratégie refresh/quota
- **Chargement de session :** Les collections sont appelées exclusivement au premier chargement de la page (cold start).
- **Pas de Live Data :** Aucun timer ni de système de polling configuré sur Antigravity.
- **Sécurité quota :** 4 requêtes maximum par chargement global page, respectant largement le seuil limitatif (10/min).

## G. Build steps (ordre exact de construction)
1. Création des 4 collections Antigravity et test via injection du Header API Keys.
2. Binding Header UI (Lier Name et Emblem).
3. Configuration du Tableau Standings (Déclarer les colonnes et pointer sur le tableau).
4. Création des KPI Cards (Construire l'agrégation conditionnelle pour `matches_fl1`).
5. Implémenter le Bar Chart Horizontal `Top 5 Points`.
6. Ajout du Footer statique "Source API: football-data.org".
7. Stylisation thématique (Dark mode, neon text).

## H. Plan de tests (checklist)
- [ ] UI load 100% avec API Key injectée.
- [ ] L'espace réseau du navigateur n'émet pas plus de 4 appels distincts vers football-data.
- [ ] Le layout ne casse pas sur une fenêtre réduite (Flex/Grid correct).
- [ ] Les données UI match en proportionnalité (Ex: moyenne buts cohérente).
- [ ] Aucun champ "undefined" (fallback intégré en cas de quota limit atteint).

## I. Pack local Node (structure fichiers + commandes)
**Structure mock locale :**
- `server.js`
- `mock/competition_FL1.json` (fichiers recopiés de Postman)
- `mock/standings_FL1.json`
- `mock/matches_FL1.json`
- `mock/teams_FL1.json`
- `public/index.html`
- `public/style.css`
- `public/app.js`

**Commandes :**
1. `npm init -y`
2. `npm install express`
3. `node server.js`
