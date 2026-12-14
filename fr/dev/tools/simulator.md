# Le simulateur

`tools/simulator.py` construit, lance, arrête et teste les simulateurs des afficheurs. Chaque afficheur a son instance
: un processus Node qui fait tourner l’appareil simulé, sert sa page et répond à l’API native d’ESPHome. Ce qu’il est :
[Simulateur et miroir](/fr/dev/architecture/simulator-and-mirror) ; sa page : [La page du simulateur](/fr/dev/tools/simulator-page).

## Avec l’agent

```text
Lance le simulateur de Megazillo.
Où en sont les simulateurs ?
Reconstruis le simulateur de la Zillominee et lance les tests du miroir.
Arrête tous les simulateurs.
```

Le skill `simulator` passe par les commandes de cette page. Pas à pas : [Votre premier
simulateur](/fr/dev/start/first-simulator).

## Les commandes

```sh
python3 tools/simulator.py list                          # les afficheurs : ports, mDNS, date de construction
python3 tools/simulator.py status                        # les instances en marche : état, mode, images/s, HA
python3 tools/simulator.py <projet> [sim|web] build      # gen_config --check, puis le WebAssembly
python3 tools/simulator.py <projet> run [--watch] [--mdns|--no-mdns]
python3 tools/simulator.py <projet> stop | restart | status | logs [n]
python3 tools/simulator.py <projet> test [config|native|mirror|all] [secondes]
python3 tools/simulator.py all stop
```

| Commande | Rôle |
|---|---|
| `build` | la configuration vérifiée contre celle de l’appareil, puis l’appareil simulé (`sim`) et le miroir (`web`) |
| `run` | lance l’instance **détachée** : elle survit au terminal et à la session de l’agent ; pid et journal dans `web/simulator/.state/<projet>/` |
| `--watch` | l’instance redémarre seule quand `build` refait son WebAssembly |
| `test config` | la configuration du simulateur face à celle de l’appareil |
| `test mirror` | le miroir face à l’appareil simulé, pas à pas, en temps virtuel |
| `test native` | les tests natifs |

Les sorties sont courtes : `OK`, ou `FAILED` et les lignes utiles ; le journal complet reste dans le cache des outils.
En mode `docker`, l’instance est un conteneur `zs-sim-<projet>` de l’image des outils.

**`npm run dev -- <projet>`**, dans `web/`, lance le même serveur au premier plan, sans le script.

## Les ports et le mDNS

Chaque afficheur a ses ports dans `projects/<projet>/esphome/devices/<projet>.simulator.json` :

| Clé | Rôle | Megazillo |
|---|---|---|
| `port` | la page du simulateur | 8773 |
| `api_port` | l’API native d’ESPHome, pour Home Assistant | 6054 |
| `web_port` | la page de l’afficheur (avec `zilloscope_web`) | 8783 |
| `e131_port` | l’E1.31 | 5588 |
| `mac` | l’identité de l’appareil dans Home Assistant | |
| `mdns` | l’annonce sur le réseau | `false` |

**La MAC identifie l’appareil** pour Home Assistant : deux simulateurs avec la même MAC se prennent l’un pour l’autre.
`new_display.py` en donne une propre à chaque projet. Le **mDNS** fait découvrir l’appareil par Home Assistant ; il
est coupé par défaut, `--mdns` l’allume. Sans lui, on ajoute l’appareil à Home Assistant par l’adresse du PC et son
port d’API ([Le simulateur dans Home Assistant](/fr/dev/start/simulator-in-ha)).

## Ce que le réseau atteint

| Quoi | Qui |
|---|---|
| les pages (simulateur, afficheur) et les fichiers sous `web/` | tout le réseau, sauf l’état des simulateurs (`.state/`, les clés de Home Assistant) et ce qui est hors de `web/` |
| la WebSocket `/ws` de la page | un client qui n’est pas un navigateur (les outils) ; la page du simulateur elle-même ; les origines listées dans `ZS_SIM_ORIGINS` (celle de Home Assistant, dont la carte a le banc de test) |
| l’API native | comme un appareil ESPHome : chiffrée avec la clé que pose Home Assistant |

Une WebSocket n’est pas tenue par CORS : sans ce contrôle de l’origine, n’importe quelle page ouverte dans un
navigateur du réseau pourrait piloter le simulateur. Une carte dont le banc reste muet (`/ws: origin … refused` dans le
journal) ouvre Home Assistant par une adresse absente de `ZS_SIM_ORIGINS`.

## Ce qu’il garde

Dans `web/simulator/.state/<projet>/`, d’un redémarrage à l’autre :

| Quoi | Où |
|---|---|
| la clé de chiffrement posée par Home Assistant | `api_key` |
| les réglages déclarés des extensions, les résultats des assistants | `settings/<extension>.txt` |
| les images gardées par l’afficheur (`.zsi`) | `storage/flash`, `storage/sd` |
| le pid et le journal | à la racine du dossier |

`ZS_WEB_STORAGE` donne une autre taille au stockage des images, `ZS_STORAGE_DIR` un autre dossier, `ZS_SD_STORAGE` la
taille de la carte SD simulée. `ZS_HA_URL` (ou `homeassistant_url` dans le `simulator.json`) est l’adresse de Home
Assistant pour les images qu’il sert (la pochette d’un lecteur, `cover: true`) ; sans elle, le simulateur prend
l’adresse d’où se connecte son client d’API « Home Assistant », comme l’appareil : à donner dans un conteneur, où cette
adresse est celle du réseau du conteneur.
