# Relire le dépôt

Le skill `zilloscope-review` fait une **revue du dépôt par domaine**, en lecture seule : le socle, les projets, la
page web, l’add-on, les outils, et les contrats qui passent d’un langage à l’autre. Elle trouve ce qui peut casser, ce
qui a vieilli, ce qui manque de tests ; les corrections viennent ensuite, lot par lot, sur votre demande.

## Ce qu’on demande

| Une demande | La revue |
|---|---|
| « Refais une revue complète du dépôt par domaine. » | **complète** : un fichier par domaine, et une vue d’ensemble |
| « Relis l’add-on et la page web. » | **ciblée, par domaines** : seulement ceux-là, refaits |
| « Une revue de sécurité. » « Une revue des tests. » | **ciblée, par thème** : un fichier à travers les domaines |

## Comment elle se passe

```text
domaines proposés ─► votre accord ─► revues ─► vue d’ensemble ─► compte rendu
```

1. L’agent propose les domaines, ce que chacun couvre et son préfixe de constats (deux lettres), puis vous demande de
   lancer la revue.
2. La série précédente est archivée.
3. Un agent en arrière-plan relit chaque domaine, l’un après l’autre ; un second écrit la vue d’ensemble : la
   synthèse, les priorités, l’ordre des lots de corrections.
4. L’agent vous fait le compte rendu.

Pendant la revue, rien ne change : aucun fichier suivi par git, aucun firmware, aucun déploiement, rien d’annoncé sur
le réseau, aucun secret lu. Seuls les fichiers de revue sont écrits, dans `plans/`, hors de git.

| Fichier | Contenu |
|---|---|
| `plans/REVIEW-<DOMAINE>.md` | les constats d’un domaine, chacun avec son identifiant (`CO3`, `WB7`…), sa gravité et sa correction proposée |
| `plans/REVIEW-<THÈME>.md` | une revue par thème |
| `plans/REVIEWS.md` | la vue d’ensemble, qui suit aussi les corrections |

## Corriger

Vous choisissez les lots à corriger ; l’agent peut en écrire le plan (`plans/plan-review-fixes.md`, une étape par lot,
marquée une fois faite). Chaque lot se
corrige dans son propre commit, puis le constat est marqué corrigé dans sa revue, avec le commit, et la vue d’ensemble
tient le compte : « N constats corrigés sur M ». Les livraisons à l’appareil ou à Home Assistant se regroupent, pour
un seul flash à la fin.

## Ce qu’il faut vérifier

- Les domaines couvrent tout le dépôt, ou disent ce qu’ils laissent de côté.
- Un constat surprenant se vérifie dans le code avant d’être corrigé : la revue peut se tromper.
- La vue d’ensemble est à jour après chaque lot.
