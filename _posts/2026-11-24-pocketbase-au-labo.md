---
title: "PocketBase au labo : de quoi a-t-on besoin pour prêter un multimètre ?"
date: 2026-11-24 12:00:00 -0500
categories: [PocketBase]
tags: [architecture, laboratoire]
pin: true
mermaid: true
---

Un laboratoire peut commencer à suivre ses prêts avec une liste de matériel et quelques adresses de courriel. Le jour où deux personnes cherchent le même appareil ou qu'une fiche indique seulement « reporté à vendredi », on a besoin de savoir quel appareil est concerné, qui l'a pris et quelle date a été convenue. J'ai pris ce cas comme point de départ pour comprendre PocketBase. Le prototype suit un catalogue et des emprunts individuels. Ce périmètre me permet d'examiner ce que fournit le serveur et ce qu'une équipe doit encore décider.

## Ce que PocketBase prend en charge

PocketBase distribue un exécutable qui rassemble une base SQLite, une API, un système de comptes et une console d'administration. La console permet de décrire les collections. L'API permet à un autre programme de lire ou d'enregistrer les fiches selon les règles de chaque opération. Pour ce TP, le serveur tourne sur mon poste et répond sur une adresse locale. La personne qui configure les collections passe par la console. La future interface de prêt utiliserait les routes de l'API et le jeton du compte connecté.

```mermaid
flowchart TD
    A["Responsable du labo"] --> C["Console d’administration"]
    U["Utilisateur"] --> R["API REST"]
    C --> P["Serveur PocketBase"]
    R --> P
    P --> S[("SQLite et fichiers locaux")]
```

Cette organisation facilite une première démonstration. Pour afficher les appareils, je peux commencer par interroger le catalogue. Pour demander mes emprunts, je me connecte avec un compte ordinaire et l'API utilise mon identité dans le filtre. Le comportement côté serveur garde son intérêt même si l'écran de la future application change. Une liste qui masque certains éléments dans le navigateur ne suffit pas à protéger ces éléments. La décision d'autorisation doit être prise avant que les données soient envoyées au navigateur.

## Le modèle à l'échelle du laboratoire

Un équipement a un nom et un code d'inventaire. Deux appareils peuvent porter le même nom, par exemple si le laboratoire possède plusieurs multimètres identiques. Le code sert à les distinguer. Un emprunt relie un appareil à une personne et indique une date de retour prévue. J'ai conservé la collection de comptes intégrée pour l'identité des emprunteurs. Un responsable peut ouvrir la console pour ajouter un appareil. Le compte normal peut créer une fiche à son nom et consulter ses emprunts.

Ce modèle oblige à distinguer visibilité et disponibilité. Lorsqu'un appareil apparaît dans le catalogue, cela confirme que le laboratoire l'a enregistré. Il faut une règle supplémentaire pour gérer les conflits si deux personnes demandent le même appareil pour la même période. Avant de promettre une réservation, l'équipe doit décider si le prêt commence à la création de la demande, à l'approbation ou au retrait physique. Ce choix change les champs dont elle aura besoin et l'endroit où elle devra vérifier la disponibilité.

## À qui s'adresse la série

Je pense surtout à une équipe étudiante qui veut faire une première démonstration sans passer sa séance à configurer plusieurs services. Le prototype donne un point de départ pour discuter des accès, de l'état de la base et du partage du projet dans Git. Une équipe qui doit garantir des horaires de réservation, garder un historique des retours ou isoler plusieurs laboratoires aura besoin d'évaluer ces cas à part. Elle peut reprendre l'expérience de départ et mesurer l'effort supplémentaire à partir de ses contraintes.

Dans chacun des textes, je reviens à la même fiche d'exemple. Cela permet de comparer les choix au fil de la série sans changer de scénario. Le lecteur peut ouvrir le wiki pour refaire la manipulation ou continuer dans le blogue pour comprendre ce que cette manipulation apprend sur la technologie.

Les quatre articles suivants examinent le même projet sous des angles différents.

1. [Mes premiers essais sur PocketBase]({% post_url 2026-11-25-premiers-essais %}) revient sur le démarrage et une erreur de port.
2. [Ce que les règles d'accès laissent passer]({% post_url 2026-11-26-regles-acces %}) confronte les résultats de deux comptes.
3. [PocketBase ou Supabase pour le laboratoire ?]({% post_url 2026-11-27-comparaison %}) compare les deux solutions pour le même besoin.
4. [Mon avis pour un petit projet d'équipe]({% post_url 2026-11-28-avis %}) précise les cas où je choisirais PocketBase.

## Sources

- [PocketBase — Introduction](https://pocketbase.io/docs/)
- [PocketBase — API rules and filters](https://pocketbase.io/docs/api-rules-and-filters/)
