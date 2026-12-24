# L’intégration Zilloscope Flights

Zilloscope Flights est une intégration de Home Assistant qui suit les avions autour de la maison. Elle les lit sur
les réseaux ADS-B publics, ou sur votre propre récepteur. Elle sert sans afficheur : elle donne le nombre d’avions,
le plus proche, les dix plus proches et un suivi par avion. Pour les afficheurs, elle publie en plus tout ce dont
leur [mode `flights`](/fr/user/customize/modes#les-avions) a besoin, en un seul texte.

Elle vit dans le dépôt, dans `integrations/zilloscope-flights/`. C’est un fork
d’[ADSB Nearby Aircraft](https://github.com/matthewgall/homeassistant-nearbyaircraft) de Matthew Gall (MIT).

## Ce que ça donne sur un afficheur

Voici Megazillo avec un ciel inventé de quatorze avions, dans un rayon de 40 km autour de la maison :

![Le mode flights de Megazillo, un ciel chargé : le radar à gauche, les fiches de trois avions tour à tour à droite](/media/megazillo/views/flights-nearby.webp)

- **Sur le radar**, chaque avion avance sur sa route, dans la couleur de son altitude. Celui dont la fiche est affichée
  est cerclé.
- **`SOL214`**, un avion de ligne en approche, est l’avion que l’intégration suit : il va passer au-dessus de la maison,
  et sa fiche compte les secondes.
- **`SKY07`** est un avion léger : ni compagnie ni trajet, mais sa distance et sa direction.
- **`PXL77`** signale une urgence : il est rouge, quelle que soit son altitude.

Les autres dispositions, les couleurs et les réglages : [le mode `flights`](/fr/user/customize/modes#les-avions).

## L’installer

L’intégration n’est pas dans HACS. Copiez le dossier `custom_components/zilloscope_flights/` de
`integrations/zilloscope-flights/` dans le dossier `config/custom_components/` de Home Assistant, redémarrez Home
Assistant, puis **Paramètres → Appareils et services → Ajouter une intégration → Zilloscope Flights**. Depuis le
dépôt, `tools/deploy_integration.py` la copie pour vous : [Les intégrations](/fr/dev/tools/integrations).

## La configurer

Choisissez d’abord la **source principale** (plus bas), puis :

| Option | Par défaut | Rôle |
|---|---|---|
| Search radius | 50 | le périmètre, en km (ou en miles, selon le réglage de Home Assistant) |
| Update interval | 10 s | à quel rythme l’intégration lit ; les limites des sources peuvent la faire lire moins souvent (plus bas) |
| Enable flight route lookup | oui | l’origine et la destination des avions de ligne, d’après des bases de routes publiques |
| Minimum altitude | 0 | les avions plus bas sont écartés ; 0 garde ceux au sol |
| Window | tout autour | la direction vers laquelle regarde un afficheur : l’avion qu’il suit y est cherché d’abord (à moins de 60°) |
| Latitude, Longitude | votre maison | le point autour duquel est le périmètre |
| Additional sources | les autres sans clé | des sources en ligne lues à tour de rôle avec la principale |

Tout se change ensuite dans la fenêtre **Configurer** de l’intégration ; elle repart alors avec les nouveaux réglages.

## Les sources

| Source | Clé | Limites | Conditions |
|---|---|---|---|
| **adsb.fi** | aucune | 1 requête par seconde, sans quota par jour ; les erreurs comptent aussi | usage personnel, non commercial ; citer adsb.fi |
| **adsb.lol** | aucune | **500 requêtes par jour** par adresse sans clé (une toutes les 3 minutes) ; davantage avec une clé gratuite | données sous licence ODbL 1.0 |
| airplanes.live | exigée depuis fin 2026 | 1 requête par seconde | non commercial |
| ADS-B Exchange | payante | celles de votre formule | celles de votre formule |
| **Un récepteur local** (readsb, tar1090, dump1090) | aucune | aucune : rien ne sort de la maison | — |

Les réseaux communautaires partagent la plupart de leurs récepteurs : adsb.fi et adsb.lol voient les mêmes avions.
Les avions légers manquent souvent partout. Beaucoup ont un transpondeur sans ADS-B, et un avion bas n’est entendu
que par un récepteur proche. Un récepteur à vous (une clé RTL-SDR sur un Raspberry Pi ou sur la machine de Home
Assistant, avec readsb) comble ce manque.

### Plusieurs à la fois

L’intégration lit plusieurs sources, pour lire plus souvent que ne le permettent les limites d’une seule, et pour
continuer quand l’une tombe ou change :

- un **récepteur local** est lu à chaque mise à jour ;
- les **sources en ligne lisent à tour de rôle** : à chaque mise à jour, celle lue il y a le plus longtemps parmi
  celles qui en ont le droit (adsb.lol une fois toutes les 3 minutes, adsb.fi entre-temps). Avec adsb.lol seule, les
  avions sont lus une fois toutes les 3 minutes ;
- quand une source **échoue** (pas de réponse, une erreur, une réponse qui n’est pas une liste d’avions), la suivante
  est lue dans la même mise à jour, et celle qui échoue est mise de côté 30 s, puis 1, 2, 4 minutes… jusqu’à
  15 minutes ;
- quand une source **refuse** (HTTP 429), elle est mise de côté jusqu’à l’heure qu’elle demande (10 minutes si elle
  ne le dit pas) ;
- les avions vus par plusieurs sources sont **fusionnés** par leur adresse ICAO : la position la plus fraîche
  l’emporte.

Le capteur **Aircraft in Range** donne, dans son attribut `sources`, l’état de chaque source (`ok`, `failing`,
`limited`), ses requêtes et ses erreurs.

### Votre position

Les sources en ligne sont interrogées sur les avions autour de **votre position arrondie à 1 km environ**, dans un
rayon élargi d’autant ; l’intégration garde ensuite les avions du périmètre d’après votre position exacte. Cette
position ne figure dans aucun attribut, ni dans le nom de l’appareil. Le texte donné aux afficheurs ne porte que des
positions **relatives à la maison**.

## Ses entités

| Entité | Ce que c’est |
|---|---|
| `switch.zilloscope_flights_reading` | **Reading**, allumé par défaut : éteint, l’intégration ne lit rien (aucune requête), n’a aucun avion, et les afficheurs montrent qu’elle est coupée ; pour une automatisation, par exemple quand aucun afficheur ne montre les vols. Gardé d’un redémarrage à l’autre |
| `sensor.zilloscope_flights_closest_aircraft` | l’avion le plus proche (son indicatif), ses détails en attributs |
| `sensor.zilloscope_flights_aircraft_in_range` | le nombre d’avions ; l’état des sources |
| `sensor.zilloscope_flights_nearest_aircraft` | les dix plus proches, en attributs |
| `sensor.zilloscope_flights_display_feed` | **pour les afficheurs** : le nombre d’avions qui leur est donné ; son attribut `contract`, le texte que lit leur mode `flights` (gardé hors de l’historique). Il reste disponible quand les sources tombent : le texte le dit alors, avec les derniers avions |
| `binary_sensor.zilloscope_flights_aircraft_nearby`, `…_emergency_aircraft` | un avion dans le périmètre ; un avion qui signale une urgence |
| `device_tracker.zilloscope_flights_<adresse>` | un par avion du périmètre, sur la carte de Home Assistant ; retiré quand il en sort |

L’avion que suit un afficheur (son avion « suivi ») est choisi par l’intégration : le plus proche en vol, cherché
d’abord dans la direction de **Window**, gardé tant qu’un autre n’est pas nettement plus proche (d’1 km et de 20 %).
