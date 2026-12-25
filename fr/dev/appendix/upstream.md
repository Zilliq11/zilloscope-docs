# Ce qui vient d’ailleurs

Le socle s’appuie sur d’autres projets libres, et leur rend ce qu’il y améliore.

## Ce qu’il prend

| Projet | Pour |
|---|---|
| [ESPHome](https://esphome.io) | le firmware : réseau, API de Home Assistant, OTA, pilotes des LED et des capteurs, serveur web |
| [esp-hub75](https://github.com/esphome-libs/esp-hub75) | la sortie des dalles HUB75, à travers le composant `hub75` d’ESPHome |
| [Emscripten](https://emscripten.org) | le simulateur et les miroirs en WebAssembly |
| [Lit](https://lit.dev), [Vite](https://vite.dev) | la page de l’afficheur et la carte |
| [VitePress](https://vitepress.dev) | ce site |

Les polices bitmap du socle sont converties de polices pixel libres (`components/zilloscope_fonts/`).

## Ce qu’il rend

### ESPHome : les priorités E1.31

Le composant `e131` d’ESPHome ne savait pas choisir entre plusieurs sources : la dernière arrivée l’emportait. Ce
projet lui a ajouté l’**arbitrage des sources** de la norme E1.31 (priorité, CID, fin de flux, perte de données),
désactivé par défaut :

- la demande de fusion du code, [esphome/esphome#23329](https://github.com/esphome/esphome/pull/23329), et celle de sa
  documentation, [esphome/esphome.io#8261](https://github.com/esphome/esphome.io/pull/8261) ;
- **fusionnées le 2026-11-27**, attendues dans ESPHome 2026.12.

Le socle a réécrit les mêmes règles dans son propre arbitre (`components/zilloscope/e131_arbiter.h`), pour que
l’appareil, le simulateur et le relais de l’add-on choisissent la même source qu’ESPHome
([E1.31](/fr/dev/architecture/e131)).

### esp-hub75 : le dessin rapide d’une image entière

Pour tenir 30 images par seconde sur Megazillo, une demande de fusion vers esp-hub75 ([#201](https://github.com/esphome-libs/esp-hub75/pull/201)), fusionnée le
2026-12-14 et publiée dans la 0.4.2, ajoute un chemin pour les images entières : les tampons du DMA sont parcourus dans leur propre ordre, chaque mot lu et écrit une fois
par plan de bits. Une image passe aux dalles en 13,7 ms au lieu de 29, à 16 MHz, sans rien changer d’autre
([La sortie HUB75](/fr/dev/build/hub75)).

Elle vient du fork de Megazillo (tag `v0.4.0-fastdraw.1`), où elle a d’abord été mesurée. Megazillo prend le pilote dans
son YAML, jusqu’à ce qu’ESPHome fournisse lui-même une version assez récente.

Deux autres changements sont dans le fork et pas encore proposés en amont : l’option `HUB75_LSB_OE_WEIGHTING`, qui
donne aux dalles 174 niveaux par couleur en 8 bits au lieu de 33, et le même dessin rapide au-dessus de 8 bits, qui
laisse Megazillo tourner en 10 bits (236 niveaux). En attendant, Megazillo prend son pilote dans le fork.

## Les règles

Une contribution à un autre projet suit ses règles. ESPHome, par exemple, refuse les contributions d’un agent
autonome : l’auteur comprend et défend chaque ligne, écrit lui-même la description et les réponses aux revues. L’agent
aide à concevoir, écrire et essayer en local ; la personne relit, envoie et répond.
