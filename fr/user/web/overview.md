# Vue d’ensemble

Chaque afficheur sert sa propre page web. Elle est **embarquée dans son firmware** et servie par l’afficheur
lui-même, par le serveur web intégré d’ESPHome : ni Home Assistant, ni l’add-on, ni aucun autre serveur n’est
nécessaire. Elle pilote l’afficheur sans passer par Home Assistant, et elle fait ce que Home Assistant ne fait pas :
dessiner sur l’afficheur, mettre en place son matériel en option, lire ses journaux.

## Ouvrir la page

Ouvrez l’adresse de l’afficheur dans un navigateur du même réseau : `http://megazillo.local/` pour Megazillo,
`http://zillominee.local/` pour la Zillominee, ou son adresse IP. Rien à installer : la page arrive avec le firmware, et
une mise à jour du firmware la met à jour aussi.

En haut de la page : le nom de l’afficheur et sa taille, un bouton par onglet, un cœur qui bat à chaque réponse de
l’afficheur, et le choix du thème, clair ou sombre.

## Où vit la page

| Partie | Ce qui la sert |
|---|---|
| la page elle-même, à l’adresse `/` | le serveur web intégré d’ESPHome (`web_server_base`) ; la page de Zilloscope y prend la place de celle d’ESPHome, qui passe dans l’onglet **ESPHome** |
| le canal de la page (l’afficheur en direct, le dessin, les assistants) | une WebSocket, sur un second serveur HTTP de l’ESP32, au port 81 ; en repli, des requêtes HTTP sur le serveur d’ESPHome |
| les onglets **Logs** et **ESPHome** | le `web_server` d’ESPHome (les états des entités, les journaux), avec `esphome_ui` ; l’interface d’ESPHome est prise à la compilation dans l’ESPHome installé, et servie par l’afficheur |

La page et l’afficheur en direct sont compilés dans le firmware : l’image affichée par la page sort du même code que
celle des LED.

## Les onglets

L’afficheur dit lui-même quels onglets il a, selon ce que son firmware contient.

| Onglet | Ce qu’il fait | Quand il est là |
|---|---|---|
| **Home** | l’afficheur en direct, et ce qui le pilote au quotidien | toujours |
| **Paint** | dessiner sur l’afficheur, garder et remontrer des images : voir [Le dessin](./paint) | avec l’extension paint |
| **Setup** | mettre en place le matériel en option : voir [L’onglet Setup](./setup) | quand une capability a un assistant de mise en place |
| **Logs** | les journaux de l’afficheur | avec `esphome_ui` (par défaut) |
| **ESPHome** | les entités de l’afficheur et leurs états | avec `esphome_ui` (par défaut) |

Une adresse qui finit par `#setup` (`http://megazillo.local/#setup`) ouvre directement l’onglet **Setup** ; de même
`#paint` pour l’onglet **Paint**.

## L’onglet Home

![L’onglet Home de la page de Megazillo : l’afficheur en direct, les boutons rapides, les modes](/media/web/home-dark.webp){.zs-dark}
![L’onglet Home de la page de Megazillo : l’afficheur en direct, les boutons rapides, les modes](/media/web/home-light.webp){.zs-light}

En haut, **l’afficheur en direct** : la page dessine les mêmes pixels que lui, avec son propre code, comme la carte
de Home Assistant. Il faut pour cela `mirror: true` dans le YAML de l’afficheur ; sans lui, la page montre le mode et
l’effet en grand. En mode `paint`, un lien mène à l’onglet **Paint**, qui montre le dessin.

Dessous, quatre **boutons rapides** :

| Bouton | Un clic |
|---|---|
| allumage | allume ou éteint l’écran |
| luminosité | monte la luminosité de 10 %, et repart de 0 après 100 % |
| mode | passe au mode suivant |
| effet | passe à l’effet suivant, dans le mode `effects` |

Puis des **sections qui se replient** ; la page se souvient de celles qui sont ouvertes :

| Section | Ce qu’elle contient |
|---|---|
| **Modes** | un bouton par mode |
| **Effects** | un bouton par effet, et **stop** pour arrêter l’effet en cours |
| **Brightness and power** | l’interrupteur de l’écran et le curseur de luminosité |
| **Notification** | un type, un texte, **Send** : la notification s’affiche aussitôt |
| **Icons** | avec le `storage:` de la page : les icônes du mode tiles que garde l’afficheur (`source: storage` ou `sd`), chacune avec sa taille et un bouton pour la supprimer ; un GIF ou un PNG envoyé sous le nom de l’icône (proposé d’après celui du fichier), sur un volume quand la carte mémoire est là. Renvoyée sous son nom, elle est montrée aussitôt |
| **Device** | le nom de l’afficheur, son projet, sa taille, son empreinte, l’état de la liaison avec la page et son délai |

## L’onglet Logs

![L’onglet Logs de la page de la Zillominee : des lignes de journal, colorées par niveau](/media/web/logs-dark.webp){.zs-dark}
![L’onglet Logs de la page de la Zillominee : des lignes de journal, colorées par niveau](/media/web/logs-light.webp){.zs-light}

Les journaux d’ESPHome, ligne par ligne, en couleur selon leur niveau. On peut masquer un niveau (erreur,
avertissement, info, config, debug…), filtrer par un texte, mettre en pause et télécharger les lignes dans un
fichier. Les journaux ne sont lus que tant que l’onglet est ouvert.

## L’onglet ESPHome

![L’onglet ESPHome de la page de la Zillominee : ses entités, et son état](/media/web/esphome-dark.webp){.zs-dark}
![L’onglet ESPHome de la page de la Zillominee : ses entités, et son état](/media/web/esphome-light.webp){.zs-light}

Les entités de l’afficheur, telles qu’ESPHome les publie, avec leur état et de quoi les changer. Celles que l’onglet
**Home** pilote déjà sont cachées, sauf si on choisit de tout montrer. L’interface d’ESPHome elle-même s’ouvre aussi
depuis cet onglet, pour ce que la page ne dessine pas. Utile pour un afficheur utilisé sans Home Assistant.

## Plusieurs navigateurs

Tous les navigateurs ouverts sur la page montrent le même afficheur, et le même dessin en mode `paint`. Quand la page
ne peut pas ouvrir sa WebSocket (port 81), elle continue en HTTP, un peu plus lentement.

## Qui peut s’y connecter

La page et ses requêtes HTTP sont celles du `web_server` d’ESPHome : son `auth:` (un mot de passe) et sa règle sur
les autres sites s’appliquent. La WebSocket suit la même règle : un navigateur ne peut l’ouvrir que depuis la page de
l’afficheur elle-même (une page d’un autre site est refusée) ; un programme qui n’est pas un navigateur, comme
l’add-on Cast, le peut. Avec un mot de passe sur `web_server`, la page reçoit de l’afficheur un jeton, derrière ce mot
de passe, et la WebSocket le demande.

N’importe qui sur votre réseau peut toutefois joindre l’afficheur : gardez-le sur un réseau de confiance.

## La configurer

Les options de la page (son port, l’afficheur en direct, la galerie, les images gardées sur l’afficheur) sont
décrites dans [Les options de la page](../customize/web-page).
