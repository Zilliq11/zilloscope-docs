# Vue d’ensemble

Un afficheur Zilloscope est un appareil ESPHome. Il parle à Home Assistant par l’API native d’ESPHome, comme
n’importe quel autre appareil ESPHome : pas d’intégration à installer pour lui.

<svg class="zs-diagram" viewBox="0 0 760 310" role="img" aria-label="L’afficheur relié à Home Assistant par l’API native d’ESPHome ; l’add-on Zilloscope Cast lui envoie un flux E1.31 et reçoit la diffusion DLNA d’un téléphone ; la carte lit les entités et le flux du relais.">
  <defs>
    <marker id="zs-arrow-ov-fr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="zs-diagram-head" d="M0 0 L10 5 L0 10 z" />
    </marker>
  </defs>
  <rect class="zs-diagram-box zs-diagram-lit" x="20" y="110" width="180" height="90" rx="8" />
  <text class="zs-diagram-title" x="110" y="148" text-anchor="middle">AFFICHEUR</text>
  <text class="zs-diagram-text" x="110" y="174" text-anchor="middle">ESP32 · ESPHome</text>
  <rect class="zs-diagram-box" x="20" y="234" width="180" height="56" rx="8" />
  <text class="zs-diagram-text" x="110" y="258" text-anchor="middle">Téléphone</text>
  <text class="zs-diagram-small" x="110" y="277" text-anchor="middle">une vidéo, une image</text>
  <rect class="zs-diagram-frame" x="300" y="20" width="440" height="280" rx="12" />
  <text class="zs-diagram-title" x="320" y="48">HOME ASSISTANT</text>
  <rect class="zs-diagram-box" x="320" y="66" width="125" height="50" rx="6" />
  <text class="zs-diagram-text" x="382" y="96" text-anchor="middle">Entités</text>
  <rect class="zs-diagram-box" x="460" y="66" width="125" height="50" rx="6" />
  <text class="zs-diagram-text" x="522" y="96" text-anchor="middle">Services</text>
  <rect class="zs-diagram-box" x="600" y="66" width="125" height="50" rx="6" />
  <text class="zs-diagram-text" x="662" y="96" text-anchor="middle">Automatisations</text>
  <rect class="zs-diagram-box" x="320" y="132" width="405" height="50" rx="6" />
  <text class="zs-diagram-text" x="522" y="162" text-anchor="middle">Tableau de bord, avec la carte zilloscope-card</text>
  <rect class="zs-diagram-box" x="320" y="214" width="405" height="66" rx="6" />
  <text class="zs-diagram-text" x="522" y="242" text-anchor="middle">Add-on Zilloscope Cast</text>
  <text class="zs-diagram-small" x="522" y="263" text-anchor="middle">relais E1.31 · lecteur DLNA</text>
  <path class="zs-diagram-line" d="M200 130 H300" marker-start="url(#zs-arrow-ov-fr)" marker-end="url(#zs-arrow-ov-fr)" />
  <text class="zs-diagram-small" x="250" y="121" text-anchor="middle">API native</text>
  <path class="zs-diagram-line" d="M320 226 L202 192" marker-end="url(#zs-arrow-ov-fr)" />
  <text class="zs-diagram-small" x="272" y="222" text-anchor="middle">E1.31</text>
  <path class="zs-diagram-line" d="M200 262 H318" marker-end="url(#zs-arrow-ov-fr)" />
  <text class="zs-diagram-small" x="258" y="254" text-anchor="middle">DLNA</text>
  <path class="zs-diagram-line" d="M600 91 H587" marker-end="url(#zs-arrow-ov-fr)" />
  <path class="zs-diagram-line" d="M382 116 V130" marker-end="url(#zs-arrow-ov-fr)" />
  <path class="zs-diagram-line" d="M620 214 V184" marker-end="url(#zs-arrow-ov-fr)" />
  <text class="zs-diagram-small" x="628" y="204">flux</text>
</svg>

## Ce qui passe par l’API d’ESPHome

| Sens | Quoi |
|---|---|
| afficheur → Home Assistant | ses **entités** : le mode et l’effet courants, la luminosité, l’interrupteur de l’écran, les champs de notification, et l’état complet de l’affichage, que lit la carte |
| Home Assistant → afficheur | ses **services** : changer de mode ou d’effet, envoyer une notification, garder ou quitter le flux de pixels |
| Home Assistant → afficheur | les **valeurs lues** par les modes : l’heure pour l’horloge, une entité `weather` pour la météo |

Vos automatisations appellent les services, comme pour tout appareil ESPHome. La page
[Ajouter l’appareil](./device) montre leurs noms.

## La carte

La carte `zilloscope-card` montre l’afficheur dans un tableau de bord. Elle ne reçoit pas d’images : elle lit l’état
publié par l’afficheur et dessine elle-même les mêmes pixels, au même moment. L’animation reste donc fluide, sans
charger le réseau. Voir [La carte](./card).

## L’add-on Zilloscope Cast

L’add-on est facultatif. Il ajoute, pour chaque afficheur :

- un **lecteur DLNA** (`media_player`), pour diffuser une vidéo ou une image depuis un téléphone ;
- un **relais E1.31**, qui reçoit les flux de pixels, les envoie à l’afficheur et les passe à la carte, qui ne
  peut pas calculer ces images-là.

Voir [L’add-on Cast](./cast-addon).

## Par où commencer

1. [Ajouter l’appareil](./device) à Home Assistant.
2. Installer [la carte](./card), puis composer [un tableau de bord](./dashboard).
3. Piloter l’afficheur depuis vos automatisations : [les services](./services),
   [les notifications](./notifications), [des exemples](./automations).
4. S’il a un haut-parleur, en faire [une enceinte](./media-player) ; avec un micro en plus,
   [un assistant vocal](./voice-assistant).
