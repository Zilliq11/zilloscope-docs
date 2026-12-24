# Créer un afficheur

Un afficheur, c’est le socle plus un projet, `projects/<nom>/`, qui apporte **tous** ses écrans, les vues de ses modes
et ses effets, dessinés pour sa taille. Le skill `new-display` mène sa création du squelette jusqu’à Home Assistant.

## Ce qu’on demande

```text
Crée un afficheur de 64 × 32 appelé hallway.
```

Dites ce que vous savez déjà : la taille, les LED (WS2812, dalles HUB75), la carte (ESP32, ESP32-S3 ; pas encore de carte : [les cartes
conseillées](/fr/dev/build/hardware#les-cartes-conseillees)), et si l’appareil existe ou si vous commencez par le simulateur. Le nom (minuscules, chiffres, `_`) est aussi le nom ESPHome, l’espace de
noms C++ et le préfixe des types.

## Les étapes

```text
squelette ─► écrans, vues, effets ─► YAML du matériel ─► Home Assistant
```

### 1. Le squelette

L’agent lance `tools/new_display.py <nom> --size 64x32`, d’abord à blanc, puis pour de bon. Le squelette suffit au
socle pour valider la configuration, construire le simulateur et le miroir, et montrer l’afficheur dans Home Assistant
avant tout vrai dessin :

| Créé | Contenu |
|---|---|
| `esphome/components/<nom>_screens/` | un écran provisoire pour chaque emplacement (son nom, une couleur, la ligne d’état), un écran de notification et une vue d’horloge, pour cette taille seulement |
| `esphome/components/<nom>_effects/` | un effet d’exemple, `gradient`, et `pen.h`, le crayon du pixel art du socle à cette taille |
| `esphome/devices/<nom>.yaml` | le YAML partagé : écrans, modes `clock`, `effects` et `paint`, entités du tableau de bord |
| `esphome/devices/<nom>.simulator.json` | des ports libres pour le simulateur et une MAC à lui, mDNS coupé |
| `CLAUDE.md`, `README.md` | les consignes et la présentation du projet |

Puis il construit le simulateur, rejoue le miroir et le lance : vous voyez l’afficheur dans votre navigateur.

### 2. Les écrans, les vues, les effets

Les écrans provisoires se remplacent un à un par les vrais dessins. Sept emplacements sont obligatoires : `splash`,
`waiting`, `notification`, `ota`, `stream_waiting`, `stream_remote` et `offline` ; sans l’un d’eux, la configuration
est refusée. Chaque mode a sa vue dans le projet (l’horloge, la météo…). Pour les effets, l’agent passe au skill
`new-effect` ([Écrire un effet](/fr/dev/agent/new-effect)).

Après chaque ajout : le simulateur reconstruit, le miroir rejoué (aucune différence attendue), et le banc de test de la
page du simulateur pour essayer les options.

### 3. Le YAML du matériel

Un fichier `esphome/devices/<nom>-<puce>.yaml` inclut le YAML partagé et apporte le matériel : l’affichage, l’heure,
le Wi-Fi, l’API chiffrée, l’OTA, et si vous voulez la page web de l’afficheur, ses capabilities. Les secrets
(`wifi_ssid`, `wifi_password`, `<nom>_api_key`) vont dans un `secrets.yaml` à côté, hors de git, que vous écrivez
vous-même.

L’agent vérifie la configuration (`esphome config`) ; il ne compile et ne flashe qu’à votre demande.

### 4. Home Assistant

Chaque étape visible dans Home Assistant attend votre demande :

1. le simulateur dans Home Assistant ([Le simulateur dans Home Assistant](/fr/dev/start/simulator-in-ha)) ;
2. le module miroir, copié par le skill `card-deploy` ;
3. le tableau de bord, écrit par un `home-assistant/dashboard.py` du projet, sur le modèle de celui de la Zillominee ;
4. l’entrée de l’afficheur dans l’add-on Cast, par le skill `cast-addon`.

## Ce qu’il faut vérifier

- Le simulateur montre chaque écran : la carte **Tests** de sa page rejoue le démarrage, l’attente, l’OTA et le hors
  ligne.
- Le miroir rejoué n’a aucune différence.
- Rien de propre à votre taille n’est entré dans le socle (`components/`).

Pour le faire à la main : [Un nouvel afficheur](/fr/dev/tools/new-display), [Le matériel](/fr/dev/build/hardware),
[Les fichiers YAML](/fr/dev/build/yaml-layout).
