# La page du simulateur

La page du simulateur (`http://localhost:<port>`, 8773 pour Megazillo) montre l’afficheur et son miroir, et réunit ce
qu’il faut pour l’essayer sans matériel. Ses cartes :

| Carte | Rôle |
|---|---|
| l’afficheur | l’image de l’appareil simulé, au rendu LED du projet, et celle du miroir de la page |
| **Inputs** | les valeurs de Home Assistant que lisent les modes, une carte par mode, réglables à la main (les températures de la météo en nombres, toute autre valeur en texte : un état, un horodatage) ; un simulateur relié à Home Assistant les reçoit de lui |
| **Test bench** | un type essayé avec ses options |
| **Capabilities** | chaque capability présente ou non, et ses valeurs |
| **Extensions** | les entités des extensions, comme Home Assistant les voit |
| **Tests** | les états difficiles à provoquer : redémarrage, OTA, hors ligne |
| **LED look** | le rendu des LED, essayé en direct |

## Le banc de test

Le banc redéfinit, sur l’appareil simulé et sur le miroir de la page :

- **un effet** par son type (il s’essaie sous le nom `lab`) ;
- **un écran** par son emplacement ;
- **la vue d’un mode**.

Les formulaires viennent du catalogue de `config.json` : chaque type compilé, et ses options décrites depuis son
schéma ([Les options](/fr/dev/custom/component-options)). Une valeur hors des bornes du schéma est refusée. Le banc
propose **tous** les types des composants du projet, même ceux que le YAML n’utilise pas. Un essai reste après un
`restart` ; `back to the YAML` redémarre sans lui. Les cartes Home Assistant qui ont l’option `simulator:` ont le même
banc, replié sous l’afficheur.

**L’heure.** La ligne **time** change l’heure affichée par l’appareil simulé : une date et une heure, puis elle avance
(`23:59:50` pour voir minuit) ; `real time` pour revenir. Seule l’heure affichée bouge, les pas gardent l’horloge du
PC ; le changement prend effet au même pas sur l’appareil et sur les miroirs reliés.

**Les sources E1.31.** La ligne **E1.31** a deux sources intégrées, sans outil à part : une mire (`grid`, `plasma`,
`gradient`, `chase`, `universes`, `solid` et sa couleur) à 30 images par seconde, avec une priorité. L’afficheur passe
seul en mode stream ; à priorité égale, la source 1 l’emporte (son CID est plus petit). `stop` envoie la fin du flux.

## Capabilities et Extensions

La carte **Capabilities** liste les capabilities que le YAML active. Chacune peut être présente ou non, et a ses
commandes : l’inclinaison et une tape pour `motion`, le niveau du son pour `mic`, la lumière pour `light`, la présence,
la carte SD à insérer ou retirer. Un effet qui se sert d’une capability s’essaie donc sans le matériel.

La carte **Extensions** montre les entités des extensions comme Home Assistant les voit, avec leurs valeurs. Les
réglages déclarés (⚙) et les autres entités modifiables se règlent depuis la page, comme Home Assistant le ferait ; un
réglage déclaré est gardé d’un redémarrage à l’autre.

Les **assistants de mise en place** se mènent depuis l’onglet **Setup** de la page de l’afficheur
(`http://localhost:<web_port>/#setup`) ; la carte Capabilities y mène.

## Les tests

| Bouton | Ce qu’il joue |
|---|---|
| `restart` | le démarrage, puis le mode |
| `restart without time (10 s)` | l’écran d’attente |
| `OTA ok`, `OTA error` | une mise à jour en 8 s, réussie (puis redémarrage) ou en erreur à 60 % (puis retour au mode) |
| `offline` | l’écran hors ligne du miroir, comme une carte devant un appareil absent |
| `hide the relayed frames` | en mode stream, l’écran `stream_remote` du miroir |

## Le rendu des LED

La carte **LED look** essaie le rendu en direct (fenêtre de chaque LED, grille, halo, acrylique fumé) et donne la ligne
`"led"` à recopier dans le `simulator.json` du projet. Le même rendu sert à la carte Home Assistant et aux
illustrations.
