# PocketBase au labo

Ce dépôt documente et reproduit un prototype PocketBase pour le prêt d'équipement du laboratoire.

[![Build and Deploy](https://github.com/dimitrikondji/5sh-tp4/actions/workflows/pages-deploy.yml/badge.svg)](https://github.com/dimitrikondji/5sh-tp4/actions/workflows/pages-deploy.yml)
[![Qualité de la documentation](https://github.com/dimitrikondji/5sh-tp4/actions/workflows/qualite.yml/badge.svg)](https://github.com/dimitrikondji/5sh-tp4/actions/workflows/qualite.yml)

[Lire le blogue](https://dimitrikondji.github.io/5sh-tp4/) · [Consulter le wiki](https://github.com/dimitrikondji/5sh-tp4/wiki)

## Sommaire

- [Prérequis](#prérequis)
- [Démarrage rapide](#démarrage-rapide)
- [Structure du dépôt](#structure-du-dépôt)
- [Publication du blogue](#publication-du-blogue)
- [Personnalisation du thème](#personnalisation-du-thème)
- [Contrôle qualité](#contrôle-qualité)
- [Fonctionnement](#fonctionnement)
- [Licences et crédits](#licences-et-crédits)
- [Utilisation de l'IA](#utilisation-de-lia)
- [Sources](#sources)

## Prérequis

| Outil | Version ou environnement |
|---|---|
| Système | Windows 11 x64 pour les commandes ci-dessous |
| PowerShell | 7.2 ou plus récent pour les tests du wiki |
| Git | 2.x |
| PocketBase | 0.40.6, archive Windows AMD64 |
| Ruby et Bundler | Ruby 3.4 et Bundler pour l'aperçu local du blogue |

## Démarrage rapide

Ouvrez PowerShell dans votre dossier de travail.

```powershell
git clone https://github.com/dimitrikondji/5sh-tp4.git
Set-Location .\5sh-tp4\pocketbase
$archive = 'pocketbase_0.40.6_windows_amd64.zip'
Invoke-WebRequest "https://github.com/pocketbase/pocketbase/releases/download/v0.40.6/$archive" -OutFile $archive
Expand-Archive -Path $archive -DestinationPath . -Force
.\pocketbase.exe serve
```

Ouvrez le lien d'installation affiché dans le terminal et créez un super-utilisateur local avec des identifiants de test. Dans la console à <http://127.0.0.1:8090/_/>, vérifiez que `equipements` et `emprunts` apparaissent. Suivez ensuite le [tutoriel Premiers pas](https://github.com/dimitrikondji/5sh-tp4/wiki/Premiers-pas) pour ajouter le premier équipement.

## Structure du dépôt

```text
5sh-tp4/
├── .github/workflows/          Publication et contrôle qualité
├── _config.yml                 Paramètres du blogue
├── _data/origin/cors.yml        Chargement des polices et bibliothèques
├── _posts/                     Série de cinq articles
├── _tabs/                      Navigation du blogue
├── assets/css/                 Personnalisation du thème
├── assets/img/                 Identité visuelle du blogue
├── pocketbase/pb_migrations/    Schéma reproductible
└── README.md                   Point de départ
```

Le wiki possède son propre dépôt Git. Pour comprendre la distinction entre le schéma et les données locales, voir [Données et migrations](https://github.com/dimitrikondji/5sh-tp4/wiki/Donnees-et-migrations).

## Publication du blogue

Dans **Settings → Pages**, choisissez **GitHub Actions** comme source. Un push sur `main` lance la construction lorsque les fichiers du site changent. Le workflow publie le résultat après la validation des liens internes. Pour lancer la construction à la demande, utilisez **Actions → Build and Deploy → Run workflow**.

Pour un aperçu dans un clone, exécutez ces commandes à la racine avec Ruby 3.4.

```bash
bundle install
bundle exec jekyll serve
```

Ouvrez <http://127.0.0.1:4000/5sh-tp4/>. Les [Commandes PocketBase](https://github.com/dimitrikondji/5sh-tp4/wiki/Commandes) concernent le serveur du prototype.

## Personnalisation du thème

`assets/css/jekyll-theme-chirpy.scss` définit la palette et applique DM Sans au texte et IBM Plex Mono au code. `_data/origin/cors.yml` charge les deux polices. Le pictogramme de multimètre se trouve dans `assets/img/favicons/`.

| Usage | Texte | Fond | Contraste WCAG |
|---|---|---|---|
| Texte clair | `#172B3A` | `#F8FAFC` | 13.91:1 |
| Liens en mode clair | `#00564F` | `#F8FAFC` | 8.21:1 |
| Texte sombre | `#E5EEF6` | `#101D2A` | 14.53:1 |
| Liens en mode sombre | `#82E2CF` | `#101D2A` | 11.15:1 |
| Navigation latérale | `#DCEAF2` | `#163047` | 11.04:1 |
| Titre du site | `#FFFFFF` | `#163047` | 13.57:1 |
| Navigation active | `#FFFFFF` | `#24475F` | 9.81:1 |

## Contrôle qualité

| Workflow | Vérification | En cas d'échec |
|---|---|---|
| Build and Deploy | Jekyll construit le blogue et HTML-Proofer suit ses liens internes. | Ouvrez le journal de **Build site** ou **Test site** et corrigez le fichier ou l'URL signalé. |
| Qualité de la documentation | markdownlint vérifie README, articles et wiki. Lychee vérifie les liens du README et du wiki. | Ouvrez le journal de **Syntaxe Markdown** ou **Liens**, puis repérez le fichier, la règle ou l'URL signalée. |

Après un changement du wiki, si aucune exécution n'apparaît, ouvrez **Actions → Qualité de la documentation → Run workflow** dans le dépôt principal. La révision du wiki vérifiée est celle disponible au moment de l'exécution.

## Fonctionnement

```mermaid
flowchart TD
    D["Dépôt 5sh-tp4"] --> R["README"]
    D --> A["Build and Deploy"]
    A --> B["Blogue GitHub Pages"]
    D --> Q["Qualité de la documentation"]
    W["Wiki GitHub"] --> Q
    R -. documentation .-> W
    B -. onglet Documentation .-> W
```

## Licences et crédits

PocketBase et Chirpy sont distribués sous licence MIT. Voir les licences de [PocketBase](https://github.com/pocketbase/pocketbase/blob/v0.40.6/LICENSE.md) et de [Chirpy](https://github.com/cotes2020/jekyll-theme-chirpy/blob/v7.6.0/LICENSE).

## Utilisation de l'IA

ChatGPT a contribué à la préparation des essais locaux, à la rédaction en français, à la structure Diátaxis et à la configuration du blogue. Les résultats d'API présentés proviennent d'une exécution de PocketBase 0.40.6 avec deux comptes fictifs. Les commandes PowerShell sont la transcription des vérifications réalisées sur Linux.

## Sources

- [PocketBase v0.40.6](https://github.com/pocketbase/pocketbase/releases/tag/v0.40.6)
- [PocketBase — Règles d'accès et filtres](https://pocketbase.io/docs/api-rules-and-filters/)
- [PocketBase — Migrations JavaScript](https://pocketbase.io/docs/js-migrations/)
- [Chirpy Starter](https://github.com/cotes2020/chirpy-starter)
- [GitHub — Configurer la source de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [W3C — Contraste minimal](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
