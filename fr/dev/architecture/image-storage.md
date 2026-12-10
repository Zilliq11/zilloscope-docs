# Le stockage des images

Un afficheur peut garder des images lui-même : les dessins faits dans sa page, pour tous les navigateurs qui
l’ouvrent. La fonction `storage` du canal web les sert ; chaque **volume** est un magasin d’images
(`components/zilloscope_web/image_store.h`). Ce que l’utilisateur en voit : [Le dessin](/fr/user/web/paint).

## Les volumes

| Volume | Où | Activé par |
|---|---|---|
| `flash` | une partition LittleFS de l’appareil, montée sur `/zs` | `zilloscope_web: storage: 512KB` (la taille de la partition) |
| `sd` | une carte microSD, en FAT, montée sur `/sd` | la capability `sd` et sa liaison |

Un volume qu’on peut retirer (la carte) est le volume par défaut tant qu’il est là : un enregistrement y va. Retiré,
ses images quittent la liste, et la page en est prévenue.

## La partition

La partition `storage` est prise sur les deux partitions d’application de l’ESP32 : c’est une **nouvelle table des
partitions**, qui ne s’installe que par un flash USB (`firmware.factory.bin`), une fois. Envoyé par OTA, le firmware
tourne sans elle. La partition est formatée la première fois.

## La carte microSD

ESPHome n’a pas de composant pour la carte : `zilloscope_sd` la pilote avec l’hôte SDMMC d’ESP-IDF (une ligne de
données) et FAT. Une lecture ou une écriture prend des dizaines de millisecondes, que la boucle de l’afficheur ne doit
pas attendre : **tout accès à la carte se fait dans une tâche à part**. La boucle garde en mémoire la liste des images
et la place libre, met les écritures en file, demande les lectures, et reprend ce que la tâche a fait.

Sans broche de détection, la tâche cherche la carte toutes les 2 s, la monte quand elle arrive, la démonte quand elle
ne répond plus. Une carte qui ne se monte pas n’est jamais formatée. L’assistant de la capability `sd` la teste ou
l’éjecte.

## Les fichiers `.zsi`

Les deux volumes, et le simulateur, gardent les images dans le même format, un fichier par image, `<id>.zsi` :

| Partie | Contenu |
|---|---|
| en-tête | `ZSI1`, la date d’enregistrement (u32), la longueur du nom (u8) et ses octets |
| pixels | les octets RGB, ligne par ligne depuis le haut |

Les icônes du mode tiles gardées sur l’afficheur (`source: storage` ou `sd`) sont des fichiers du même dossier :
l’en-tête commence alors par `ZSF1`, et le fichier envoyé (un GIF ou un PNG, 60 Ko au plus) le suit tel quel.

Une image en cours d’écriture va dans un `.part`, renommé une fois entière. La liste des images et la place utilisée
sont lues une fois, au montage, puis tenues à jour : lister et enregistrer ne lisent pas la mémoire dans la boucle de
l’appareil. Une image enregistrée pour une autre taille (le YAML a changé depuis) est marquée `other_size`, et sa
lecture est refusée.

## La fonction `storage`

| Type | Sens | Rôle |
|---|---|---|
| `LIST` / `ITEMS` | client → appareil → client | la liste (JSON) : images, volumes, place |
| `SAVE`, `DATA`, `NEXT` | client → appareil | un enregistrement, en morceaux : un `DATA` à la fois, l’appareil dit l’offset attendu |
| `GET` / `IMAGE` | client → appareil → client | lire une image |
| `DELETE` | client → appareil | supprimer une image ; la nouvelle liste va à tous les clients |

Pour une icône, `SAVE` ajoute après le nom le genre (1), la longueur du fichier (u32) et le volume (un nom d’icône :
`a-z`, `0-9`, `_`) ; `ITEMS` la marque `"icon": true` avec sa `length`, `IMAGE` porte le fichier, et les listes de
l’onglet de dessin la laissent de côté. Une icône renvoyée sous son nom remplace l’ancien fichier sur son volume. L’envoyer (ou la
supprimer) fait recharger aussitôt par l’afficheur les icônes de cette adresse, et son journal dit ce qu’il a montré
(`storage_icons.h`).

Un seul enregistrement à la fois : un autre reçoit `BUSY`, sauf si le premier n’envoie plus rien depuis un moment (sa
page fermée).

## Dans le simulateur

Le simulateur garde ses images dans un dossier de l’hôte, les mêmes fichiers `.zsi`, d’un redémarrage à l’autre :
`web/simulator/.state/<projet>/storage/flash`, et `storage/sd` pour la carte, qu’on insère ou retire depuis la carte
**Capabilities** de sa page. `ZS_WEB_STORAGE` donne une autre taille, `ZS_STORAGE_DIR` un autre dossier.
