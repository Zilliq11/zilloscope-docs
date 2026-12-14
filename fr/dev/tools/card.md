# La carte

La carte Home Assistant `custom:zilloscope-card` et les modules miroirs des projets se servent depuis
`/config/www/zilloscope/` de Home Assistant. Ce que la carte montre : [La carte](/fr/user/home-assistant/card).

| Fichier | Ce que c’est | Change quand |
|---|---|---|
| `zilloscope-card.js` | la carte, une ressource du tableau de bord | le code de `web/card/` change |
| `<projet>.js` | le module miroir d’un projet, son WebAssembly inclus | le YAML ou le code qui dessine change |

## Avec l’agent

```text
Déploie la carte.
Recopie le module miroir de Megazillo.
```

Le skill `card-deploy` mène tout ce qui suit : construire, copier dans Home Assistant les seuls fichiers changés, par
la méthode choisie à `/setup`, monter la version de la ressource quand la carte elle-même a changé, puis vérifier la
carte dans le navigateur. `/setup` ne l’écrit que si vous avez un Home Assistant
([Les skills du dépôt](/fr/dev/agent/skills)).

## Construire

```sh
cd web && npm run card
```

Vite construit la carte, puis `tools/build_card.py` rassemble dans `build/card/` la carte et le module miroir de chaque
afficheur construit en WebAssembly (`build/wasm/<projet>_web.mjs` devient `<projet>.js`). Tout autre fichier en est
retiré, comme le module d’un projet renommé : le dossier ne garde que ce que Home Assistant doit servir.

## Copier dans Home Assistant

```sh
python3 tools/deploy_card.py [--dry-run] [--no-build] [projet…]
```

Il construit les modules miroirs (`build_wasm.py <projet> web`) et la carte, puis copie dans `/config/www/zilloscope/`
**seulement les fichiers qui ont changé** (comparés par SHA-256) :

- **les modules avant la carte** : une carte nouvelle ne cherche jamais un module absent ;
- **chaque fichier entier** : il est écrit sous un nom temporaire, puis renommé ; une copie coupée laisse l’ancien
  fichier, jamais un fichier tronqué ;
- par défaut, tous les afficheurs sauf `testbed`.

La copie passe par `ZS_HA_COPY` : le partage Samba (`unc` sous Windows, `smb` avec un utilisateur), un dossier monté
(`mount`), le module SSH (`ssh`), ou `manual` (rien n’est copié, le script dit quels fichiers vont où).

## La version de la ressource

**Un module miroir** n’a besoin de rien d’autre : la carte le charge sous `<projet>.js?v=<empreinte>`, et l’empreinte
change avec le YAML et le code qui dessine.

**La carte** est une ressource du tableau de bord, `/local/zilloscope/zilloscope-card.js?v=<n>`. Quand elle a changé,
le script le dit, et sa version doit monter dans Home Assistant, sinon les navigateurs gardent l’ancienne :

```sh
python3 tools/ha_api.py card-resource --bump
```
