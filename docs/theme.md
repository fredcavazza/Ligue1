# Synthèse visuelle FootX 

À partir des 5 captures (footx-data.png, footx-landing.png, footx-ranking.png, footx-results.png, footx-upcoming.png) et du lien FootX Ligue 1, l’UI suit une logique sport-tech dark : densité d’information élevée, lecture rapide, hiérarchie très “data”.

Constats observables :  
- Dark mode dominant : background très sombre, surfaces en gris anthracite.  
- Accents très saturés utilisés pour signaler l’important (valeurs clés, états, highlights).  
- Composants “cards” et “rows” : blocs rectangulaires, radius faible à moyen, séparateurs fins.  
- Tableaux lisibles : colonnes bien séparées, chiffres alignés, contraste suffisant.  
- Listes de matchs : structure horizontale répétable (équipes/score/date), logos/crests, infos compactes.  
- Micro-signaux : badges, pastilles, variations de couleur pour statuts / résultats.  
- Graphiques minimalistes : peu d’ornement, lecture immédiate sur fond sombre.

Objectif : reproduire ce style dans un dashboard mono-page Antigravity (voir annexe projet.md) avec simplification (moins de variations, composants standards).

# Palette de couleurs (HEX estimés \+ rôle \+ fallback)  
Valeurs HEX estimées visuellement depuis les captures \+ le lien FootX. À valider ensuite par sampling (pipette) si nécessaire.

| Rôle | Description | HEX estimé | Fallback |  
|---|---|---:|---:|  
| Background principal | fond global | "\#0B0D10" | "\#0A0A0A" |  
| Surface 1 | cards / blocs | "\#161A1F" | "\#14181D" |  
| Surface 2 | tableaux / sections | "\#1F242B" | "\#1D2228" |  
| Border / separators | traits fins | "\#2A2F36" | "\#2C2C2C" |  
| Accent primaire | highlight principal (néon/énergie) | "\#00E676" | "\#00C96B" |  
| Accent secondaire | second highlight | "\#2979FF" | "\#2F6DFF" |  
| Success | état positif | "\#4CAF50" | "\#43A047" |  
| Danger | erreur / négatif | "\#FF5252" | "\#FF3B3B" |  
| Warning | attention | "\#FFEB3B" | "\#FFD60A" |  
| Text primary | texte principal | "\#F5F7FA" | "\#FFFFFF" |  
| Text secondary | labels / meta | "\#AEB4BE" | "\#B0B0B0" |  
| Text muted | infos secondaires | "\#7A808A" | "\#808080" |

# Design tokens (noms + valeurs)

## Background
- "bg.primary = #0B0D10"

## Surfaces
- "surface.1 = #161A1F"
- "surface.2 = #1F242B"

## Borders
- "border.default = #2A2F36"
- "border.subtle = rgba(255,255,255,0.06)" *(optionnel si Antigravity supporte RGBA)*

## Accents
- "accent.primary = #00E676"
- "accent.secondary = #2979FF"

## Status
- "status.success = #4CAF50"
- "status.danger  = #FF5252"
- "status.warning = #FFEB3B"

## Text
- "text.primary   = #F5F7FA"
- "text.secondary = #AEB4BE"
- "text.muted     = #7A808A"

# Typographie (échelle + règles)
Ne pas imposer une police spécifique si Antigravity ne permet pas un choix fin : viser une sans-serif moderne et lisible, avec priorité à la lisibilité des chiffres.

## Échelle recommandée (dashboard dense)
- H1 (titre page) : 28–32px — bold — "text.primary"
- H2 (titres sections) : 18–22px — semibold — "text.primary"
- H3 (sous-titres) : 16–18px — semibold — "text.primary"
- Body (texte standard) : 14–15px — regular — "text.secondary"
- Caption / meta (dates, labels) : 12–13px — regular — "text.muted"
- Numbers / KPI : 24–32px — bold — "text.primary"

## Règles
- Les chiffres dominent la hiérarchie (KPIs, points, scores).
- Utiliser "text.secondary" pour labels, et "text.muted" pour contexte (dates/statuts).
- Dans les tables : texte à gauche, numériques à droite.
