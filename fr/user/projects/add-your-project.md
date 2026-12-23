# Ajouter votre projet

Vous avez construit un afficheur sur Zilloscope ? Il peut rejoindre la [liste des projets](./), avec sa carte et sa
page, comme Megazillo et la Zillominee.

## Ce qu’il faut envoyer

| Renseignement | Exemple |
|---|---|
| le **nom** de l’afficheur | Megazillo |
| une **phrase** qui le présente | Un afficheur mural de six dalles HUB75. |
| son **créateur**, et un lien vers lui (site, profil GitHub…) | DrZoid |
| sa **taille**, en pixels | 192 × 64 |
| ses **LED** | six dalles HUB75 de 64 × 32 |
| sa **carte** | ESP32-S3 |
| des **photos** ou des **GIF** de l’afficheur allumé ; l’une d’elles servira de vignette dans la liste | une photo de l’horloge |
| un lien vers son **dépôt**, s’il est public | |

Tout le reste est le bienvenu : son histoire, son boîtier, son alimentation, ses écrans et ses effets à lui.

## Comment l’envoyer

Par une **pull request** sur le dépôt de cette documentation,
[docteurzoidberg/zilloscope-docs](https://github.com/docteurzoidberg/zilloscope-docs) :

1. la page du projet et celle de ses effets, dans les deux langues : `<nom>.md` et `<nom>-effects.md`, dans
   `user/projects/` et dans `fr/user/projects/`, sur le modèle ci-dessous ;
2. sa carte dans la liste, dans l’en-tête de `user/projects/index.md` et de `fr/user/projects/index.md` ;
3. ses images dans `public/media/<nom>/`, chacune notée dans `illustrations/MAP.md` avec les pages qui la montrent.

Le `README.md` du dépôt dit comment lancer le site en local (`npm run dev`) et le vérifier : `npm test` contrôle que
les deux langues avancent ensemble et que chaque image est notée.

## Ses pages

Chaque projet a les mêmes pages, pour qu’on passe facilement de l’un à l’autre. La première le présente :

| Section | Ce qu’elle dit |
|---|---|
| la fiche, en tête | la taille, les LED, la carte, le créateur, une image |
| **Son histoire** | d’où vient l’afficheur |
| **Le matériel** | les LED, la carte, l’alimentation, le boîtier |
| **Sa configuration ESPHome** | des extraits de son YAML : ce qui le distingue |
| **Ses écrans** | ses écrans et la vue de chaque mode, puis leurs types et leurs options |
| **Ses effets** | quelques images, et un lien vers la seconde page |

La seconde page, « Les effets de… », les montre tous :

| Section | Ce qu’elle dit |
|---|---|
| **une par type d’effet** | chacun de ses effets : son nom, ses options dans le YAML, ce qu’on voit, son image |
| **Les options des types** | un tableau : les options de chaque type, leurs valeurs, celle par défaut |

Voir [Megazillo](./megazillo) et [ses effets](./megazillo-effects), [la Zillominee](./zillominee) et
[ses effets](./zillominee-effects).

## Dans la liste

La liste des projets est faite de cartes, une par afficheur : la vignette, le nom, la phrase qui le présente, sa
taille, ses LED, sa carte et son créateur. Une fois la pull request acceptée, le site publié montre le projet à tous.
