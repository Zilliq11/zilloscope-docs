# Ce qu’il vous faut

Avant de commencer, de quoi monter un afficheur, l’installer et s’en servir.

| Pour | Il faut | Voir |
|---|---|---|
| l’afficheur | le matériel d’un projet (Megazillo, la Zillominee…), monté | [Projets avec Zilloscope](../projects/) |
| Home Assistant | une installation, quelle qu’elle soit : l’heure de l’afficheur, la météo et la carte en viennent | [Ajouter l’appareil](../home-assistant/device) |
| le firmware | un PC avec ESPHome et le [dépôt Zilloscope](https://github.com/docteurzoidberg/zilloscope-sdk), ou plus tard l’application ESPHome Device Builder de Home Assistant | [Flasher l’afficheur](../firmware/flash) |
| le premier flash | un câble USB de données (pas seulement de charge) ; pour flasher depuis une page web, Chrome ou Edge | [Flasher l’afficheur](../firmware/flash#le-premier-flash) |
| le réseau | l’afficheur et Home Assistant sur le même réseau local, en Wi-Fi 2,4 GHz pour l’afficheur | [Dépannage](../appendix/troubleshooting#l-afficheur) |
| la page de l’afficheur | un navigateur sur le même réseau ; rien à installer | [La page web](../web/overview) |
| en option, le matériel en plus | selon le projet : une carte microSD en FAT32, un haut-parleur, des capteurs, une pile pour l’horloge | [Matériel en option](../capabilities/overview) |
| en option, la diffusion | l’add-on Zilloscope Cast : Home Assistant OS ou Supervised, sur un processeur amd64 ou aarch64 (64 bits) | [L’add-on Cast](../home-assistant/cast-addon) |
| en option, les flux de pixels | un émetteur E1.31 : xLights, pixel-cast… | [Envoyer des pixels](../streaming/e131) |

## L’ordre des étapes

1. [Flasher l’afficheur](../firmware/flash) avec le firmware de son projet.
2. [L’ajouter à Home Assistant](../home-assistant/device) : il prend l’heure et affiche son mode.
3. [Installer la carte](../home-assistant/card) et le [tableau de bord](../home-assistant/dashboard).
4. Au besoin, [personnaliser ses modes et ses effets](../customize/modes), puis le
   [mettre à jour](../firmware/update).
