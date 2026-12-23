# Tenir la documentation à jour

Cette documentation est dans un dépôt à part, public :
[`zilloscope-docs`](https://github.com/docteurzoidberg/zilloscope-docs). Le `CLAUDE.md` du SDK en fait une règle :
**un changement qui touche ce que décrit la documentation la met à jour dans le même travail**, dans les deux langues.
L’agent l’applique de lui-même, à condition de trouver le dépôt.

## Le placer

Clonez-le à côté du SDK :

```sh
git clone https://github.com/docteurzoidberg/zilloscope-docs.git ../zilloscope-docs
```

Ailleurs, donnez son chemin par la clé `ZS_DOCS` de `.env` (relatif à la racine du SDK).

## Ce que couvre la règle

| Un changement de… | met à jour… |
|---|---|
| services, entités, options YAML | le guide utilisateur (Home Assistant, Personnaliser) et la référence |
| comportement des modes, des effets, des notifications, du flux | les pages concernées des deux guides |
| la carte, l’add-on | Intégration à Home Assistant, Diffuser des images |
| un outil et ses commandes | Les outils |
| un projet d’afficheur | sa page dans Projets |
| les effets d’un projet, ou leurs options | sa page d’effets, dans Projets |
| les pixels de Megazillo ou de la Zillominee | ses illustrations |

Une page pas encore écrite se met à jour par sa description, dans `.vitepress/toc.ts`.

## Les deux langues

Chaque page existe en anglais et en français (`fr/`). `npm test`, dans `zilloscope-docs`, vérifie qu’elles avancent
ensemble : une page changée sans l’autre est signalée, jusqu’à ce qu’elle soit traduite ou que le changement soit
accepté sans traduction (`npm run languages:accept -- <page>`).

## Les illustrations

Les images de Megazillo et de la Zillominee sont tirées du simulateur, au rendu de leurs LEDs. Après un changement de
pixels, avec le nom du projet :

```sh
cd web
npm run illustrate -- megazillo
```

Le détail, et ce qui vérifie la documentation : [Les outils de la documentation](/fr/dev/tools/docs-tools).

## Avec l’agent

Rien à demander en plus : l’agent met la documentation à jour avec le changement. Pour une page entière, la même
démarche que pour le code marche bien : un brouillon dans la langue de votre choix, votre relecture, puis la
traduction. Les changements de la documentation s’envoient au dépôt `zilloscope-docs` par pull request.
