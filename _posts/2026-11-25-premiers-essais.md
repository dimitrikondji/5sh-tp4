---
title: "Mes premiers essais sur PocketBase"
date: 2026-11-25 12:00:00 -0500
categories: [PocketBase]
tags: [installation, dépannage]
---

Je voulais arriver à un résultat que je pouvais vérifier tout de suite. Mon premier objectif était de voir un multimètre dans le catalogue. Ensuite, je voulais obtenir la même fiche en passant par l'API. En faisant ces deux vérifications, je pouvais distinguer un problème de démarrage, un problème de structure des collections et un problème d'autorisation. L'expérience a été réalisée avec PocketBase 0.40.6 sur Linux. Le [tutoriel Premiers pas](https://github.com/dimitrikondji/5sh-tp4/wiki/Premiers-pas) présente le chemin à suivre sous Windows pour repartir de la version documentée.

## Une première fiche à vérifier

J'ai commencé par vérifier la version du binaire. Ensuite, j'ai démarré le serveur et utilisé un compte de super-utilisateur réservé à l'essai. PocketBase indique dans le terminal deux chemins utiles. La console mène à l'écran d'administration dans le navigateur. Le préfixe de l'API mène aux routes utilisées par les clients. Savoir lequel je consultais m'a aidé à choisir le bon moyen de vérifier le résultat. La console est pratique pour inspecter les champs d'une collection. Une requête permet de lire exactement ce qui est envoyé à un compte.

J'ai utilisé un multimètre comme première donnée parce que je pouvais comparer le résultat au code d'inventaire attendu sans lire une grande liste. J'ai choisi un nom descriptif et une référence courte. En essayant d'ajouter une autre fiche avec le même code, j'ai constaté que l'API signalait le champ en cause. J'aurais pu enregistrer deux noms identiques pour des appareils différents en leur attribuant deux codes. Cette distinction a donné un sens à la contrainte d'unicité. Elle correspond à la façon dont le laboratoire identifie l'objet physique.

![Collection equipements avec le multimètre LAB-001](/assets/img/posts/premiers-essais/catalogue.png)

## Le démarrage qui s'arrête

L'erreur la plus instructive s'est produite lorsque j'ai lancé une seconde instance alors que la première écoutait déjà sur 8090. Le terminal a affiché le message suivant.

```text
2026/11/28 22:10:40 listen tcp 127.0.0.1:8090: bind: address already in use
```

L'information utile était à la fin de la ligne. Le serveur voulait occuper une adresse et un port déjà utilisés. Le navigateur pouvait encore afficher une console à cette adresse parce que la première instance répondait toujours. Si je m'étais fié uniquement à l'onglet ouvert, j'aurais pu croire que le second lancement avait réussi. Pour vérifier quel serveur répond, je peux regarder le terminal qui vient de démarrer ou ouvrir la console au nouveau port après l'avoir changé. Le [guide de changement de port](https://github.com/dimitrikondji/5sh-tp4/wiki/Changer-le-port) donne les commandes à utiliser.

## Partager le résultat

Je voulais ensuite qu'une autre personne puisse obtenir les collections en repartant d'un clone. PocketBase a généré des migrations au moment de créer le modèle. Lors de l'essai, les deux changements avaient reçu le même préfixe temporel. J'ai dû fixer leur ordre pour que le catalogue soit créé avant les emprunts, qui y font référence. Puis j'ai appliqué ces fichiers avec un dossier de données neuf. La commande a confirmé l'application successive des deux migrations.

Je retiens surtout la différence entre refaire la structure et retrouver mes fiches de test. Un clone permet de reconstruire les champs et les règles. Pour revoir le multimètre ou l'emprunt créé pendant une séance, il faut soit ajouter à nouveau des données fictives, soit restaurer une sauvegarde de l'instance utilisée. Le projet se partage donc avec des migrations et une procédure de départ. Une vérification sur une base neuve permet de repérer les étapes qui avaient, en réalité, dépendu de l'état du poste de départ.

## Ce que je documenterais en premier

Pour une prochaine installation, je noterais dès le départ l'adresse d'écoute, la version exacte du binaire et le dossier à partir duquel j'exécute les commandes. Ces trois détails aident à refaire l'essai sur un autre poste. J'indiquerais aussi le résultat visible après chaque étape. Lorsque j'attends deux collections dans le menu et que j'en vois seulement une, je sais que je dois examiner l'application des migrations avant de créer des fiches. Cette façon de procéder m'a aidé à transformer une suite de commandes en un tutoriel que quelqu'un peut vérifier en le suivant.

## Sources

- [PocketBase — Version 0.40.6](https://github.com/pocketbase/pocketbase/releases/tag/v0.40.6)
- [PocketBase — Migrations JavaScript](https://pocketbase.io/docs/js-migrations/)
