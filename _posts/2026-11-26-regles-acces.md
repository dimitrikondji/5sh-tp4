---
title: "Ce que les règles d'accès laissent passer"
date: 2026-11-26 12:00:00 -0500
categories: [PocketBase]
tags: [api, autorisation]
mermaid: true
---

Le catalogue du laboratoire peut rester public puisque ses fiches indiquent le matériel et son code d'inventaire. Un emprunt contient une relation vers un compte. J'ai donc voulu vérifier que deux personnes connectées ne lisent pas la même chose quand elles demandent la liste des emprunts. J'ai aussi vérifié qu'un compte ne pouvait pas inscrire un prêt au nom de l'autre simplement en changeant une valeur dans la requête. Ces deux vérifications concernent des opérations différentes, même si elles utilisent le même champ pour identifier le propriétaire.

## Préparer un essai interprétable

J'ai préparé une fiche de matériel et deux comptes fictifs dans `users`, Alice et Bilal. Le premier emprunt a été créé avec le jeton d'Alice. Le compte de super-utilisateur a servi à préparer le catalogue et les comptes. Pour mesurer les restrictions, j'ai utilisé les jetons des comptes ordinaires puis répété une lecture sans jeton. Utiliser la session d'administration aurait masqué l'effet des règles, puisque cette session a accès à toutes les données de l'instance.

```text
emprunteur = @request.auth.id && @request.auth.id != ""
```
{: file="pocketbase/pb_migrations/1795922358_created_emprunts.js" }

La première comparaison relie la fiche à l'identité de la session. La deuxième exige une identité authentifiée. La règle est utilisée pour la liste, le détail et la création. La création exige donc que l'emprunteur indiqué dans la demande corresponde au compte courant. Les droits complets sont réunis dans la [référence des règles](https://github.com/dimitrikondji/5sh-tp4/wiki/Regles-acces).

## Résultats obtenus

| Requête | Compte | Statut | Résultat |
|---|---|---|---|
| Liste du catalogue | Anonyme | 200 | 1 équipement |
| Création de l'emprunt | Alice | 200 | Fiche créée |
| Liste des emprunts | Alice | 200 | 1 emprunt |
| Liste des emprunts | Bilal | 200 | 0 emprunt |
| Liste des emprunts | Anonyme | 200 | 0 emprunt |
| Détail de l'emprunt | Alice | 200 | Fiche retournée |
| Détail de l'emprunt | Bilal | 404 | Ressource introuvable |
| Création au nom d'Alice | Bilal | 400 | Création refusée |
| Modification de son emprunt | Alice | 403 | Opération réservée au super-utilisateur |

```mermaid
flowchart TD
    R["Requête REST"] --> A["Identifier le compte et l’opération"]
    A --> B{"État de la règle"}
    B -->|Verrouillée| V["Réserver au super-utilisateur"]
    B -->|Vide| P["Appliquer les validations de l’opération"]
    B -->|Expression| E["Filtrer ou contrôler les données"]
    V --> S["Réponse API"]
    P --> S
    E --> S
```

## Ce que signifient les statuts

Le résultat qui m'a le plus marqué est celui de la liste de Bilal. Le statut est le même que pour Alice, avec une différence dans le nombre de fiches. Un contrôle qui ne vérifie que le statut HTTP conclurait que les deux requêtes ont réussi. Pour savoir si l'isolation fonctionne, il faut vérifier aussi le contenu. Dans l'interface, Bilal pourrait donc voir un écran vide normal lorsqu'il n'a encore aucun prêt visible.

La demande par identifiant met en évidence un autre effet. Le serveur répond que la ressource est introuvable lorsque le compte de Bilal demande l'emprunt d'Alice. Le code de l'interface peut traiter cette situation comme un détail indisponible pour la session. Je garderais un test pour chacune des deux routes, puisqu'une modification de la règle List et une modification de la règle View sont indépendantes.

La création avec une identité différente a obtenu un refus même si Bilal était connecté et que les deux identifiants étaient valides. Le 403 de la modification signale encore un autre cas. Même la propriétaire n'a pas ce droit, car Update est verrouillée. Le prototype doit donc prévoir une intervention du responsable si une date a été mal saisie. Si je décide plus tard de permettre les corrections par la personne qui emprunte, je devrai vérifier séparément que cette personne ne peut pas transférer la propriété de la fiche en changeant le champ emprunteur. Le [guide de vérification](https://github.com/dimitrikondji/5sh-tp4/wiki/Tester-les-acces) permet de refaire les principaux appels.

## Quand refaire ces vérifications

Je referais les mêmes appels après une modification de règle ou une migration sur une autre instance. Pour comparer deux exécutions, je commencerais avec une base neuve et une seule fiche. J'indiquerais aussi quel jeton est utilisé pour chaque requête, sans conserver sa valeur. Cela permet de reconnaître une session de super-utilisateur utilisée par erreur et d'éviter de confondre plusieurs emprunts du même compte avec une fuite de données. Je testerais enfin le cas inverse en créant un emprunt pour Bilal. Les deux comptes doivent pouvoir lire leurs propres fiches et recevoir une réponse sans les fiches de l'autre.

## Sources

- [PocketBase — API rules and filters](https://pocketbase.io/docs/api-rules-and-filters/)
- [PocketBase — API Records](https://pocketbase.io/docs/api-records/)
