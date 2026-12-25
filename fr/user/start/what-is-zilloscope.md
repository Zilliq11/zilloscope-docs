# Qu’est-ce que Zilloscope ?

Zilloscope est une famille d’afficheurs à matrice de LED pour Home Assistant, construits sur ESPHome. Un afficheur
montre l’heure, la météo ou des effets animés. Il affiche les notifications de vos automatisations et peut recevoir
un flux de pixels envoyé par un autre programme.

![L’horloge de Megazillo](/media/megazillo/views/clock.webp)

## Un socle, des afficheurs

Zilloscope n’est pas un afficheur. C’est le socle commun de plusieurs afficheurs, qui ont chacun leur taille et leur
style.

| Partie | Ce qu’elle apporte |
|---|---|
| **Le socle** | ce que tous les afficheurs font de la même façon : les modes, les notifications, la luminosité, le flux de pixels, les entités et les services vus par Home Assistant, la carte de tableau de bord |
| **Un projet d’afficheur** | ce qui dépend de sa taille : ses écrans, ses effets, son matériel |

Tous les afficheurs se pilotent donc de la même manière depuis Home Assistant. Une automatisation écrite pour l’un
marche sur l’autre, au nom de l’appareil près.

## Les afficheurs qui existent

| Afficheur | Taille | LED | Carte |
|---|---|---|---|
| **Megazillo** | 192 × 64 | six dalles HUB75 de 64 × 32 | ESP32-S3 |
| **Zillominee** | 35 × 25 | une bande WS2815 | ESP32 |
| **[Zilloscope 32 × 8](/fr/user/projects/zillo)** (en cours) | 32 × 8 | à compléter | à compléter |

Les images de ce guide viennent de Megazillo. La Zillominee fait les mêmes choses, avec ses propres dessins. La
section [Projets avec Zilloscope](/fr/user/projects/) présente chaque afficheur.

## Ce que fait un afficheur

| Fonction | En bref |
|---|---|
| **Modes** | l’afficheur montre un mode à la fois : l’horloge, la météo, les effets ou le dessin |
| **Effets** | des animations propres à chaque afficheur : feu, neige, plasma, aurore boréale… Voir ceux de [Megazillo](../projects/megazillo-effects) et de [la Zillominee](../projects/zillominee-effects) |
| **Dessin** | dessiner sur l’afficheur depuis sa page web, garder ses dessins et les remontrer |
| **Notifications** | un texte qui interrompt le mode, puis le mode revient ; elles attendent leur tour |
| **Luminosité** | réglable de 0 à 100 %, et un interrupteur pour éteindre l’écran |
| **Flux de pixels** | un programme qui envoie des images en E1.31 (sACN) prend l’écran, puis le rend |
| **Écrans système** | le démarrage, l’attente du réseau, la progression d’une mise à jour |
| **Matériel en option** | selon sa carte : une horloge sur pile, des capteurs de luminosité, de mouvement ou de présence, une carte microSD, un haut-parleur, des micros |

La page [Au quotidien](./everyday-use) montre chacune de ces fonctions.

## Dans Home Assistant

Un afficheur est un appareil ESPHome. Home Assistant le découvre sur le réseau, puis :

- ses **entités** donnent le mode, l’effet, la luminosité et l’état de l’écran ;
- ses **services** changent de mode ou d’effet et envoient des notifications, depuis vos automatisations ;
- la **carte** `zilloscope-card` montre l’afficheur en direct dans un tableau de bord, avec les mêmes pixels que
  l’appareil.

Un add-on, Zilloscope Cast, ajoute la diffusion depuis un téléphone (DLNA) et un relais pour le flux de pixels. La
section [Intégration à Home Assistant](/fr/user/home-assistant/overview) décrit tout cela.

## Sa page web

Chaque afficheur sert aussi sa propre page, embarquée dans son firmware et servie par le serveur web intégré
d’ESPHome, à ouvrir dans un navigateur du réseau : l’afficheur en direct, ses
modes, ses effets et sa luminosité, le dessin, la mise en place de son matériel en option, ses journaux. Elle marche
sans Home Assistant. La section [La page web](/fr/user/web/overview) la décrit.

## Les deux guides

| Guide | Pour qui |
|---|---|
| **Guide utilisateur** (celui-ci) | vous avez un afficheur et vous voulez vous en servir dans Home Assistant |
| [Guide développeur](/fr/dev/start/overview) | vous voulez construire un afficheur, écrire vos effets ou vos écrans, ou travailler sur le dépôt |
