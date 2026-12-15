# Fabien Haury — Portfolio

Portfolio statique de Data Analyst, construit pour fonctionner en local et sur GitHub Pages.

## Lancer en local

Depuis la racine du dépôt :

```bash
python -m http.server 8000
```

Puis ouvrir <http://localhost:8000>.

Le serveur HTTP est nécessaire : le navigateur charge les deux catalogues JSON avec `fetch()`.

## Ingestion des projets — pipeline conservé

Les fichiers JSON restent les sources de vérité :

- `projects.json` : projets du cursus (React Foundation et Main Course).
- `personal-projects.json` : projets personnels, organisés en sections et sous-sections.

Les scripts Python existants restent en place et inchangés :

- `generate-previews.py` capture les projets web/ interactifs avec Playwright dans `Images/previews/`.
- `generate-course.py` génère les listings HTML à partir des deux JSON, dans les deux marqueurs conservés dans `index.html`.

Le frontend utilise les listings générés lorsqu'ils sont présents (déploiement), et lit directement les JSON en local si les templates sont encore vides. Les filtres et la sélection aléatoire sont donc alimentés par les mêmes données.

## Technologies

- HTML, CSS et JavaScript natifs pour le frontend statique.
- Python et Playwright pour l'ingestion et les captures.
- GitHub Actions et GitHub Pages pour le déploiement.

Aucun serveur Node ni étape de compilation n'est nécessaire pour lancer le site.

## Déploiement

Le workflow `.github/workflows/deploy.yml` est conservé. Sur un push vers `main`, il installe les dépendances Python, génère les captures, génère les listings HTML et publie le site sur GitHub Pages.

Les chemins des ressources sont relatifs (`./...`) afin de fonctionner à la racine du serveur local comme dans un dépôt GitHub Pages.
