# Glossaire

Les mots de cette documentation, et ce qu’ils désignent dans Zilloscope.

| Mot | Ce qu’il désigne |
|---|---|
| **Afficheur** | un appareil à LED fait avec Zilloscope : Megazillo, la Zillominee… Un ESP32 sous ESPHome pilote ses LED. |
| **API native** | le lien d’ESPHome entre l’afficheur et Home Assistant, chiffré par une clé : entités, services, heure. Voir [Ajouter l’appareil](../home-assistant/device). |
| **Assistant de mise en place** | quelques étapes, dans l’onglet **Setup** de la page de l’afficheur, qui vérifient le matériel d’une capability et en gardent souvent un réglage. Voir [L’onglet Setup](../web/setup). |
| **Capability** | une fonction matérielle facultative d’un afficheur : horloge, lumière, mouvement, présence, carte mémoire, son, micro. Voir [Les capabilities](../capabilities/overview). |
| **Carte** | la carte `zilloscope-card` d’un tableau de bord de Home Assistant, qui montre ce que montre l’afficheur et le pilote. Voir [La carte](../home-assistant/card). |
| **CID** | l’identifiant d’un émetteur E1.31, le même d’un lancement à l’autre ; il départage deux sources de même priorité. |
| **DLNA** | la norme qui permet de « lire sur » un appareil du réseau ; l’add-on Zilloscope Cast en fait un lecteur par afficheur. Voir [Relais et DLNA](../streaming/relay-and-dlna). |
| **E1.31**, **sACN** | le protocole d’éclairage qui transporte des pixels par le réseau ; l’afficheur le reçoit sur le port UDP 5568. Voir [Envoyer des pixels](../streaming/e131). |
| **Écran** | ce que l’afficheur montre en dehors de ses modes : démarrage, attente, notification, mise à jour, attente d’un flux, hors ligne ; et l’écran **NO** d’un effet privé de sa capability, l’écran d’un assistant de mise en place. |
| **Effet** | une animation du mode `effects` : `aurora`, `fire`, `aliens`… Voir [Au quotidien](../start/everyday-use#les-effets). |
| **Effet live** | un effet qui dessine ce que capte l’afficheur, comme `marbles` et l’IMU de Megazillo ; la carte le suit par le relais. Voir [La carte](../home-assistant/card#les-effets-live). |
| **Emplacement** | l’une des sept places d’écran que chaque projet remplit : démarrage, attente, notification, mise à jour, attente d’un flux, flux vu de la carte, hors ligne. |
| **Empreinte** | le code qui identifie la configuration d’un afficheur et la version du code qui la dessine. La carte compare la sienne à celle de l’afficheur : différentes, elle le dit (« built from another configuration »). |
| **État d’affichage** | le capteur `display_state` que l’afficheur publie dans Home Assistant : son mode, son effet, son heure… La carte en recalcule les images. |
| **Extension** | ce qu’un composant ajoute à l’afficheur en plus de ses modes et de ses effets : des entités, des services, un onglet de sa page. Le dessin (`paint`) et chaque capability sont des extensions. |
| **Flux de pixels** | des images toutes faites envoyées en E1.31 ; l’afficheur passe au mode `stream` le temps du flux. |
| **Images gardées** | des dessins enregistrés depuis l’onglet **Paint** : dans le navigateur, sur l’afficheur (sa flash, sa carte mémoire) ou dans la galerie de l’add-on. Voir [Le dessin](../web/paint#garder-des-images). |
| **Liaison** | le bloc du YAML du matériel qui dit d’où une capability prend sa mesure : `zilloscope_light`, `zilloscope_motion`… Voir [Les capabilities](../capabilities/overview#l-activer-et-la-lier). |
| **Miroir** | le dessin de l’afficheur refait ailleurs, pixel pour pixel : dans la carte et dans la page du simulateur. Le miroir reçoit l’état de l’afficheur, pas ses images ; pour un effet live, aussi les valeurs captées. |
| **Mode** | ce que l’afficheur montre en temps normal : `clock`, `weather`, `effects`, `paint` (le dessin), et `stream` pendant un flux. Voir [Les services](../home-assistant/services#les-modes). |
| **Notification** | un texte qui passe devant le mode, avec un bandeau selon son type, puis rend la main. Voir [Les notifications](../home-assistant/notifications). |
| **OTA** | la mise à jour du firmware par le réseau, sans câble ; l’afficheur en montre la progression. |
| **Page de l’afficheur** | la page web que sert chaque afficheur, embarquée dans son firmware : l’afficheur en direct, le dessin, les assistants, les journaux. Voir [La page web](../web/overview). |
| **Pas** | le tic de 33 ms auquel avancent toutes les animations, compté depuis une date fixe : l’afficheur et ses miroirs calculent la même image au même pas. |
| **Priorité** | le rang d’une source E1.31, de 0 à 200 : la plus haute est montrée. Voir [Plusieurs sources](../streaming/priorities). |
| **Projet** | ce qui est propre à un afficheur : sa taille, ses écrans, ses effets, son YAML. Megazillo et la Zillominee sont deux projets. |
| **Relais** | le programme de l’add-on Zilloscope Cast qui reçoit les flux E1.31, choisit la source de chaque afficheur, la lui renvoie et la passe aux cartes. |
| **Satellite vocal** | un appareil qui écoute et répond pour l’assistant de Home Assistant ; un afficheur avec un micro et un haut-parleur peut en être un. Voir [L’assistant vocal](../home-assistant/voice-assistant). |
| **Simulateur** | l’afficheur reproduit sur un PC, dans une page web, avec le même code ; Home Assistant le voit comme un vrai appareil. |
| **Socle** | le code commun à tous les afficheurs : le contrôleur, les modes, les services, la carte, le simulateur. Chaque projet s’y ajoute. |
| **Univers** | un paquet E1.31 de 170 pixels ; un afficheur en occupe autant que ses pixels en demandent, Megazillo 73. |
| **Vue** | le dessin d’un mode pour un projet : la vue de l’heure de Megazillo, celle de la Zillominee. Le socle calcule les données du mode, la vue les dessine. |
