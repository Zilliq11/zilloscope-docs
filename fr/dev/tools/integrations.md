# Les intégrations de Home Assistant

Les intégrations de Home Assistant du dépôt vivent dans `integrations/zilloscope-<nom>/`, domaine
`zilloscope_<nom>` ; la première est [Zilloscope Flights](/fr/user/home-assistant/flights-integration). Chacune a le
dossier que lit Home Assistant, `custom_components/<domaine>/`, ses tests (`tests/`, lancés par `tools/run_tests.py`
dans un venv à eux : [Les tests](/fr/dev/tools/tests)) et un README.

## Déployer

```sh
python3 tools/deploy_integration.py --dry-run           # compare avec Home Assistant, ne copie rien
python3 tools/deploy_integration.py [nom…]              # toutes les intégrations, ou celles nommées
```

Il copie `integrations/<nom>/custom_components/<domaine>/` dans le dossier `/config/custom_components/<domaine>/` de
Home Assistant, par la méthode de copie de `ZS_HA_COPY` (comme la carte : Samba, SSH, un dossier monté, ou `manual`,
qui dit seulement quoi va où). Seuls les fichiers dont le contenu diffère sont copiés (SHA-256), jamais
`__pycache__`. Un fichier présent sur Home Assistant que le dépôt n’a plus est listé, pas supprimé.

Home Assistant charge le code d’une intégration au démarrage : après une copie, le redémarrer, puis contrôler.

```sh
python3 tools/ha_api.py restart                          # redémarre Home Assistant, attend que son API réponde
python3 tools/ha_api.py integration zilloscope_flights   # ses entrées, ses entités et leurs états
```

Les deux demandent le jeton de `ZS_HA_TOKEN`. `integration` ne fait que lire : chaque entrée et son état (`loaded`,
`setup_error`…), chaque entité du domaine et son état, et pour une entité qui a un attribut `contract`, son en-tête,
sa taille et son nombre d’avions. Un redémarrage coupe Home Assistant une minute ou deux : l’agent demande d’abord, à
chaque fois.

L’agent fait tout cela avec le skill `integration-deploy` ([Les skills du dépôt](/fr/dev/agent/skills)).
