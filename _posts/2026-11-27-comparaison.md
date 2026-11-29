---
title: "PocketBase ou Supabase pour le laboratoire ?"
date: 2026-11-27 12:00:00 -0500
categories: [PocketBase]
tags: [comparaison, supabase]
---

Pour choisir un serveur pour le laboratoire, je partirais d'une question concrète. Que devra faire l'équipe lorsqu'un nouveau membre voudra refaire le projet sur son poste, changer une règle d'accès ou restaurer des données ? PocketBase et Supabase fournissent une base, une API et des mécanismes d'authentification. Le travail demandé à l'équipe change selon la base choisie et selon la façon d'héberger l'application. J'ai essayé PocketBase avec le catalogue et les emprunts. Pour Supabase, la comparaison s'appuie sur la documentation officielle.

## Les critères de choix

Je compare d'abord la mise en route. Je veux savoir combien de services ou d'outils il faut mettre en place avant de montrer une première fiche. Je regarde ensuite le modèle de données, parce que les emprunts relient le matériel aux comptes et qu'un vrai système pourrait avoir à vérifier des horaires. Le troisième critère est le contrôle d'accès. La question est de savoir où est définie la règle et comment vérifier son effet avec deux comptes. Enfin, je tiens compte de la responsabilité d'exploitation. L'équipe qui installe un service devra aussi le mettre à jour et organiser les sauvegardes.

| Critère | PocketBase | Supabase |
|---|---|---|
| Mise en route | Un exécutable et une console locale. | Un projet hébergé ou une pile locale via la CLI et un moteur compatible Docker. |
| Modèle de données | Collections et relations stockées dans SQLite. | Tables, relations et contraintes dans PostgreSQL. |
| Autorisations | Règles par opération sur les collections. | Politiques de sécurité au niveau des lignes dans PostgreSQL. |
| Exploitation | En auto-hébergement, l'équipe gère l'instance et ses sauvegardes. | Une offre hébergée existe. L'auto-hébergement implique l'exploitation de plusieurs services. |

## Une même contrainte exprimée différemment

Dans PocketBase, j'ai attribué une règle à la collection des emprunts et contrôlé le résultat par des appels à l'API. Le responsable du labo peut retrouver la règle dans la console et lire les opérations de la collection sur le même écran. Cette présentation m'aide à retrouver rapidement les paramètres d'un petit projet. Quand l'équipe veut reproduire la configuration, elle peut partager les migrations générées.

Dans Supabase, une politique de sécurité au niveau des lignes associe une opération à des conditions SQL. Pour des emprunts, une politique de lecture pourrait comparer l'identité authentifiée au champ du propriétaire. La politique d'insertion devrait vérifier le contenu de la nouvelle ligne. Je retrouve donc la même question métier, exprimée dans PostgreSQL. Une équipe qui connaît déjà SQL peut gérer les contraintes et les politiques avec ses migrations de base de données. Elle doit aussi prévoir des tests avec le rôle et le contexte de connexion utilisés par son application.

## L'incidence sur notre projet

Pour démontrer le prêt d'un multimètre, je choisirais PocketBase. Sur un poste de laboratoire, je peux préparer un catalogue, configurer les droits et reproduire les collections sans monter une pile de services. Le travail principal reste de décrire correctement qui peut créer une fiche et qui peut la relire. Le petit nombre de collections rend facile la revue de ces choix.

Je considérerais Supabase si le projet reposait déjà sur PostgreSQL ou si l'équipe devait gérer des contraintes plus complexes, par exemple un horaire de réservation relié à plusieurs laboratoires. Le choix dépend aussi des compétences disponibles. Une équipe qui a l'habitude des tables relationnelles, des requêtes SQL et des migrations peut préférer travailler dans PostgreSQL dès le départ. Si le laboratoire veut déléguer une partie de l'exploitation, une offre hébergée mérite d'être comparée à une instance PocketBase qu'il doit gérer lui-même.

Les essais de ce TP portent sur un poste local, deux comptes et quelques fiches. Je fonderais une décision pour un vrai laboratoire sur un second essai avec les règles d'inscription, les droits du responsable et les contraintes de réservation attendues. Les documentations indiquent les mécanismes disponibles. C'est le scénario réel qui détermine le travail nécessaire pour les configurer.

## Sources

- [PocketBase — Introduction](https://pocketbase.io/docs/)
- [PocketBase — API rules and filters](https://pocketbase.io/docs/api-rules-and-filters/)
- [Supabase — Local Development](https://supabase.com/docs/guides/local-development)
- [Supabase — Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security)
- [Supabase — Self-Hosting](https://supabase.com/docs/guides/self-hosting)
