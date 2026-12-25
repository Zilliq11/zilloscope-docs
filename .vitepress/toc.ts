/* The table of contents of the site, in both languages: two guides, the user
   guide (a display at home, its Home Assistant integration: /user/) and the developer guide (the repository, its tools,
   the code: /dev/), every page planned with what it will cover. The navigation bar and the sidebar are built from it; a page not written yet is served as an
   "under construction" page (stubs.ts), so that the whole tree can be reviewed before it is written. Sections and
   pages marked toSort are still to be kept or dropped. */

type Text = { en: string; fr: string };

export interface TocPage {
  path: string;   // without the language prefix nor ".md": "guide/install"
  title: Text;
  about: Text;    // what the page will cover
  toSort?: boolean;
  // While the page is not written: the list of what will be added, shown on its "under construction" page
  planned?: { en: string[]; fr: string[] };
}

export type Guide = 'user' | 'dev';

export const GUIDES: Record<Guide, { title: Text }> = {
  user: { title: { en: 'User guide', fr: 'Guide utilisateur' } },
  dev: { title: { en: 'Developer guide', fr: 'Guide développeur' } },
};

export interface TocSection {
  key: string;
  guide: Guide;
  title: Text;
  toSort?: boolean;
  pages?: TocPage[];
  groups?: { title: Text; pages: TocPage[] }[];
}

const page = (path: string, en: string, fr: string, aboutEn: string, aboutFr: string, toSort = false): TocPage =>
  ({ path, title: { en, fr }, about: { en: aboutEn, fr: aboutFr }, toSort });

export const TOC: TocSection[] = [
  // ---- user guide
  {
    key: 'start',
    guide: 'user',
    title: { en: 'Getting started', fr: 'Prise en main' },
    pages: [
      page('user/start/what-is-zilloscope', 'What is Zilloscope?', 'Qu’est-ce que Zilloscope ?',
        'What a display is and does, the displays that exist, the two guides.',
        'Ce qu’est et ce que fait un afficheur, les afficheurs qui existent, les deux guides.'),
      {
        ...page('user/start/requirements', 'What you need', 'Ce qu’il vous faut',
          'The hardware, Home Assistant, the tools and the network needed before starting.',
          'Le matériel, Home Assistant, les outils et le réseau nécessaires avant de commencer.'),
        planned: {
          en: [
            'The display: the hardware of a project (Megazillo, the Zillominee…), assembled.',
            'Home Assistant, any installation: the time, the weather and the card come from it.',
            'To flash and update: the ESPHome Device Builder app; a USB cable and a browser that can talk serial (Chrome, Edge) for the first flash.',
            'The network: the display and Home Assistant on the same local network (mDNS discovery).',
            'Optional, casting: the Zilloscope Cast add-on, on Home Assistant OS or Supervised, amd64.',
            'Optional, pixel streams: an E1.31 sender (xLights, pixel-cast…).',
            'Each line linking to the page that gives the details.',
          ],
          fr: [
            'L’afficheur : le matériel d’un projet (Megazillo, la Zillominee…), monté.',
            'Home Assistant, une installation quelconque : l’heure, la météo et la carte en viennent.',
            'Pour flasher et mettre à jour : l’application ESPHome Device Builder ; un câble USB et un navigateur qui sait parler en série (Chrome, Edge) pour le premier flash.',
            'Le réseau : l’afficheur et Home Assistant sur le même réseau local (découverte mDNS).',
            'En option, la diffusion : l’add-on Zilloscope Cast, sur Home Assistant OS ou Supervised, amd64.',
            'En option, les flux de pixels : un émetteur E1.31 (xLights, pixel-cast…).',
            'Chaque ligne renvoyant à la page qui détaille.',
          ],
        },
      },
      page('user/start/everyday-use', 'Everyday use', 'Au quotidien',
        'Modes, effects, drawing, brightness, display on and off, notifications, the display’s page, the optional hardware: what a display does once in Home Assistant.',
        'Modes, effets, dessin, luminosité, écran allumé ou éteint, notifications, la page de l’afficheur, le matériel en option : ce que fait un afficheur une fois dans Home Assistant.'),
    ],
  },
  {
    key: 'firmware',
    guide: 'user',
    title: { en: 'Installing the firmware', fr: 'Installer le firmware' },
    pages: [
      {
        ...page('user/firmware/flash', 'Flashing the display', 'Flasher l’afficheur',
          'The project’s YAML and its secrets, the first flash by USB, the first start.',
          'Le YAML du projet et ses secrets, le premier flash par USB, le premier démarrage.'),
        planned: {
          en: [
            'The YAML of the project and its secrets (Wi-Fi, the API key).',
            'The first flash by USB, from ESPHome Device Builder or a browser (Chrome, Edge).',
            'What the display shows at its first start, then adding it to Home Assistant.',
          ],
          fr: [
            'Le YAML du projet et ses secrets (Wi-Fi, clé de l’API).',
            'Le premier flash par USB, depuis ESPHome Device Builder ou un navigateur (Chrome, Edge).',
            'Ce que montre l’afficheur à son premier démarrage, puis son ajout à Home Assistant.',
          ],
        },
      },
      {
        ...page('user/firmware/update', 'Updating', 'Mettre à jour',
          'Updates over the network (OTA), from another ESPHome firmware, the card’s module to copy again.',
          'Les mises à jour par le réseau (OTA), depuis un autre firmware ESPHome, le module de la carte à recopier.'),
        planned: {
          en: [
            'Updates over the network (OTA) from ESPHome Device Builder, and the update screen.',
            'After a new firmware: copying the card’s module again, otherwise the card says “built from another configuration”.',
            'An interrupted update.',
          ],
          fr: [
            'Les mises à jour par le réseau (OTA) depuis ESPHome Device Builder, et l’écran de mise à jour.',
            'Après un nouveau firmware : recopier le module de la carte, sinon la carte affiche « built from another configuration ».',
            'Une mise à jour interrompue.',
          ],
        },
      },
    ],
  },
  {
    key: 'home-assistant',
    guide: 'user',
    title: { en: 'Home Assistant integration', fr: 'Intégration à Home Assistant' },
    pages: [
      page('user/home-assistant/overview', 'Overview', 'Vue d’ensemble',
        'How a display connects to Home Assistant: ESPHome native API, entities, services, inputs, card, add-on; a diagram.',
        'Comment un afficheur se branche à Home Assistant : API native d’ESPHome, entités, services, entrées, carte, add-on ; un schéma.'),
      page('user/home-assistant/device', 'Adding the device', 'Ajouter l’appareil',
        'ESPHome discovery, API key, names of the entities and services, homeassistant_states for the modes’ inputs.',
        'Découverte ESPHome, clé de l’API, noms des entités et des services, homeassistant_states pour les entrées des modes.'),
      page('user/home-assistant/card', 'The card', 'La carte',
        'Lovelace resource and its version, options (device, led, frame, relay, delay, simulator…), LED presets, mirror, test bench; pixel streams, the drawing and live effects through the relay; the NO and setup screens; the messages.',
        'Ressource Lovelace et sa version, options (device, led, frame, relay, delay, simulator…), préréglages LED, miroir, banc de test ; flux de pixels, dessin et effets live par le relais ; écrans NO et d’assistant ; les messages.'),
      page('user/home-assistant/dashboard', 'The dashboard', 'Le tableau de bord',
        'The dashboard each project provides, and how to adapt it.',
        'Le tableau de bord fourni par chaque projet, et comment l’adapter.'),
      page('user/home-assistant/entities', 'Entities', 'Les entités',
        'Published sensors, switch, brightness, notification fields; the paint extension’s button and image count; the capabilities’ present and setup_state entities.',
        'Capteurs publiés, interrupteur, luminosité, champs de notification ; le bouton et le nombre d’images de l’extension paint ; les entités present et setup_state des capabilities.'),
      page('user/home-assistant/services', 'Services', 'Les services',
        'The 11 services: mode, mode_next, mode_prev, start_effect, stop_effect, next_effect, previous_effect, notify, notify_timed, start_stream, stop_stream; with the paint extension, paint_show and paint_clear.',
        'Les 11 services : mode, mode_next, mode_prev, start_effect, stop_effect, next_effect, previous_effect, notify, notify_timed, start_stream, stop_stream ; avec l’extension paint, paint_show et paint_clear.'),
      page('user/home-assistant/notifications', 'Notifications', 'Les notifications',
        'Types, scrolling, duration, queue, the sound.',
        'Types, défilement, durée, file d’attente, le son.'),
      page('user/home-assistant/automations', 'Automations', 'Automatisations',
        'Examples: doorbell, washing machine done, morning weather, an effect in the evening.',
        'Exemples : sonnette, fin de lave-linge, météo du matin, effet le soir.'),
      page('user/home-assistant/media-player', 'The speaker’s media player', 'Le lecteur multimédia du haut-parleur',
        'A display’s speaker as a Home Assistant media player: music, announcements and text-to-speech, a text with a voice, one sound at a time, the volume.',
        'Le haut-parleur d’un afficheur, lecteur multimédia de Home Assistant : la musique, les annonces et la synthèse vocale, un texte avec une voix, un son à la fois, le volume.'),
      page('user/home-assistant/voice-assistant', 'The voice assistant', 'L’assistant vocal',
        'A display with a microphone and a speaker as a voice satellite of Home Assistant: the YAML to add, the wake word, the entities, showing that it listens, making it speak first.',
        'Un afficheur à micro et haut-parleur, satellite vocal de Home Assistant : le YAML à ajouter, le mot d’activation, les entités, montrer qu’il écoute, le faire parler le premier.'),
      page('user/home-assistant/flights-integration', 'The Zilloscope Flights integration', 'L’intégration Zilloscope Flights',
        'The aircraft around the home, for the flights mode: installing, options, the sources (adsb.fi, adsb.lol, a local receiver…) with their limits and conditions, several at once, the rounded position, the Reading switch, the entities and the display feed.',
        'Les avions autour de la maison, pour le mode flights : installation, options, les sources (adsb.fi, adsb.lol, un récepteur local…) avec leurs limites et leurs conditions, plusieurs à la fois, la position arrondie, l’interrupteur Reading, les entités et le flux des afficheurs.'),
      page('user/home-assistant/cast-addon', 'The Cast add-on', 'L’add-on Cast',
        'Add-on repository, options (displays, universes, ports, priorities, web page, gallery), one media_player per display, updates.',
        'Dépôt d’add-ons, options (afficheurs, univers, ports, priorités, page web, galerie), un media_player par afficheur, mise à jour.'),
    ],
  },
  {
    key: 'web',
    guide: 'user',
    title: { en: 'The web page', fr: 'La page web' },
    pages: [
      {
        ...page('user/web/overview', 'Overview', 'Vue d’ensemble',
          'The page each display serves, without Home Assistant: opening it, its tabs, the Home tab, the Logs and ESPHome tabs, several browsers, who can connect.',
          'La page que sert chaque afficheur, sans Home Assistant : l’ouvrir, ses onglets, l’onglet Home, les onglets Logs et ESPHome, plusieurs navigateurs, qui peut s’y connecter.'),
        planned: {
          en: [
            'Opening the page: http://megazillo.local/, or the display’s address, from any browser of the network; no Home Assistant needed.',
            'Its tabs, as the display declares them: Home; Paint, with the paint extension; Setup, when a capability has a setup assistant; Logs and ESPHome (esphome_ui). #setup in the address opens the Setup tab.',
            'The Home tab: the display live (mirror), the four quick buttons (on and off, brightness, mode, effect), then the sections that fold: the modes, the effects, brightness and power, a notification to send, the device.',
            'The Logs tab (filtered by level, paused, downloaded) and the ESPHome tab (the entities and their states).',
            'Several browsers at once: the same display for all; the WebSocket, and the slower HTTP fallback.',
            'Who can connect: the auth: of ESPHome’s web_server, the WebSocket from the display’s own page only, a trusted network.',
            'Screenshots of the page, in dark and light mode.',
          ],
          fr: [
            'Ouvrir la page : http://megazillo.local/, ou l’adresse de l’afficheur, depuis n’importe quel navigateur du réseau ; sans Home Assistant.',
            'Ses onglets, tels que l’afficheur les déclare : Home ; Paint, avec l’extension paint ; Setup, quand une capability a un assistant de mise en place ; Logs et ESPHome (esphome_ui). #setup dans l’adresse ouvre l’onglet Setup.',
            'L’onglet Home : l’afficheur en direct (miroir), les quatre boutons rapides (allumage, luminosité, mode, effet), puis les sections qui se replient : les modes, les effets, la luminosité et l’allumage, une notification à envoyer, l’appareil.',
            'L’onglet Logs (filtré par niveau, mis en pause, téléchargé) et l’onglet ESPHome (les entités et leurs états).',
            'Plusieurs navigateurs à la fois : le même afficheur pour tous ; la WebSocket, et le repli en HTTP, plus lent.',
            'Qui peut s’y connecter : l’auth: du web_server d’ESPHome, la WebSocket depuis la page de l’afficheur seulement, un réseau de confiance.',
            'Des captures de la page, en mode sombre et clair.',
          ],
        },
      },
      {
        ...page('user/web/paint', 'Drawing', 'Le dessin',
          'Drawing on the display from the Paint tab, keeping images and showing them again, from the page or from Home Assistant.',
          'Dessiner sur l’afficheur depuis l’onglet Paint, garder des images et les remontrer, depuis la page ou depuis Home Assistant.'),
        planned: {
          en: [
            'The paint mode: drawing from the page switches the display to it; the drawing stays until the display restarts.',
            'The tools: pencil, eraser, fill, picker, line, rectangle, ellipse, undo; the colours.',
            'Several browsers drawing at once: the same drawing for all.',
            'Keeping images, in the drawer: in the browser, on the display itself (storage), on its memory card (the sd capability, marked SD), in the Cast add-on’s gallery (shared by every browser); Save, opening an image.',
            'From Home Assistant: showing a kept image by its name (paint_show), clearing the drawing (paint_clear, the Clear drawing button), the number of images kept (Paint images).',
            'The drawing in the Home Assistant card, through the add-on’s relay.',
            'Screenshots of the Paint tab and its drawer.',
          ],
          fr: [
            'Le mode paint : dessiner depuis la page fait passer l’afficheur dans ce mode ; le dessin reste jusqu’au redémarrage de l’afficheur.',
            'Les outils : crayon, gomme, remplissage, pipette, ligne, rectangle, ellipse, annulation ; les couleurs.',
            'Plusieurs navigateurs qui dessinent à la fois : le même dessin pour tous.',
            'Garder des images, dans le tiroir : dans le navigateur, sur l’afficheur lui-même (storage), sur sa carte mémoire (la capability sd, marquées SD), dans la galerie de l’add-on Cast (partagée par tous les navigateurs) ; Save, rouvrir une image.',
            'Depuis Home Assistant : montrer une image gardée par son nom (paint_show), effacer le dessin (paint_clear, le bouton Clear drawing), le nombre d’images gardées (Paint images).',
            'Le dessin dans la carte de Home Assistant, par le relais de l’add-on.',
            'Des captures de l’onglet Paint et de son tiroir.',
          ],
        },
      },
      {
        ...page('user/web/setup', 'The Setup tab', 'L’onglet Setup',
          'The capabilities’ setup assistants: running one, what it keeps, the state of each, keeping it after a flash erase.',
          'Les assistants de mise en place des capabilities : en dérouler un, ce qu’il garde, l’état de chacun, le garder après un effacement de la flash.'),
        planned: {
          en: [
            'What a setup assistant is: a capability set up from the page, step by step; the display shows some steps too.',
            'The seven assistants in a few words, each detailed on its capability’s page: rtc (check the chip), light (learn the brightness curve), motion (rotation and tap threshold), presence (check the sensor, the delay), sd (check the card, eject it), speaker (try the sounds, the chimes’ volume), mic (the room’s quiet and a loud noise).',
            'Running one: the steps, the live values, Next and Cancel; the result kept by the display (its NVS).',
            'The state of each capability: set on a date, from YAML or not set; the setup_state entity in Home Assistant; starting again, resetting.',
            'Keeping a result after an erase of the flash: the calibration line the page gives, to copy into the binding.',
            'Screenshots of the tab, an assistant under way.',
          ],
          fr: [
            'Ce qu’est un assistant de mise en place : une capability réglée depuis la page, étape par étape ; l’afficheur montre aussi certaines étapes.',
            'Les sept assistants en quelques mots, chacun détaillé dans la page de sa capability : rtc (vérifier la puce), light (apprendre la courbe de luminosité), motion (rotation et seuil des tapes), presence (vérifier le capteur, le délai), sd (vérifier la carte, l’éjecter), speaker (essayer les sons, le volume des carillons), mic (le calme de la pièce et un bruit fort).',
            'En dérouler un : les étapes, les valeurs en direct, Next et Cancel ; le résultat gardé par l’afficheur (sa NVS).',
            'L’état de chaque capability : réglée à une date, venue du YAML ou pas réglée ; l’entité setup_state dans Home Assistant ; recommencer, effacer.',
            'Garder un résultat après un effacement de la flash : la ligne de calibration que donne la page, à recopier dans la liaison.',
            'Des captures de l’onglet, un assistant en cours.',
          ],
        },
      },
    ],
  },
  {
    key: 'capabilities',
    guide: 'user',
    title: { en: 'Optional hardware', fr: 'Matériel en option' },
    pages: [
      {
        ...page('user/capabilities/overview', 'Capabilities', 'Les capabilities',
          'What a capability is, enabled in the shared YAML and bound in the hardware YAML; present or absent; which display has which.',
          'Ce qu’est une capability, activée dans le YAML partagé et liée dans le YAML du matériel ; présente ou absente ; quel afficheur a laquelle.'),
        planned: {
          en: [
            'What a capability is: an optional hardware function, enabled in the shared YAML (zilloscope: capabilities:), bound in the hardware YAML by any matching ESPHome component.',
            'The seven: rtc, light, motion, presence, sd, speaker, mic, with what each one does in everyday use.',
            'Present or absent while the display runs; the present entity; an effect that needs an absent capability shows its "NO …" screen; a binding without its capability refused.',
            'Their setup assistants, in the Setup tab, and their setup_state entity.',
            'Which display has which: Megazillo’s board (rtc, motion, sd, speaker, mic); the Zillominee, none.',
            'In the simulator: the Capabilities card of its page.',
          ],
          fr: [
            'Ce qu’est une capability : une fonction matérielle facultative, activée dans le YAML partagé (zilloscope: capabilities:), liée dans le YAML du matériel par n’importe quel composant ESPHome qui convient.',
            'Les sept : rtc, light, motion, presence, sd, speaker, mic, avec ce que chacune fait au quotidien.',
            'Présente ou absente pendant que l’afficheur tourne ; l’entité present ; un effet qui exige une capability absente montre son écran « NO … » ; une liaison sans sa capability refusée.',
            'Leurs assistants de mise en place, dans l’onglet Setup, et leur entité setup_state.',
            'Quel afficheur a laquelle : la carte de Megazillo (rtc, motion, sd, speaker, mic) ; la Zillominee, aucune.',
            'Dans le simulateur : la carte Capabilities de sa page.',
          ],
        },
      },
      {
        ...page('user/capabilities/rtc', 'Backed-up clock', 'L’horloge sauvegardée',
          'rtc: the right time at start-up from a battery-backed clock chip, before the network.',
          'rtc : l’heure juste dès le démarrage, par une puce d’horloge sur pile, avant le réseau.'),
        planned: {
          en: [
            'In everyday use: the display starts on time without Wi-Fi or Home Assistant; when Home Assistant’s time comes, the scenes carry on where they were.',
            'Present once the chip gives a valid time: not with a stopped oscillator (no battery, or a dead one).',
            'The binding, zilloscope_rtc: time_id, an ESPHome time source of a chip (PCF85063, PCF8563, DS1307…); read at boot (read_time), written at each sync (write_time).',
            'The setup assistant: the chip running or stopped, its time and drift; Read it again, Write the time now; the chips it can write.',
          ],
          fr: [
            'Au quotidien : l’afficheur démarre à l’heure sans le Wi-Fi ni Home Assistant ; quand l’heure de Home Assistant arrive, les scènes continuent où elles en étaient.',
            'Présente une fois que la puce donne une heure valide : pas avec un oscillateur arrêté (pas de pile, ou une pile morte).',
            'La liaison, zilloscope_rtc : time_id, une source d’heure ESPHome d’une puce (PCF85063, PCF8563, DS1307…) ; lue au démarrage (read_time), écrite à chaque synchronisation (write_time).',
            'L’assistant de mise en place : la puce en marche ou arrêtée, son heure et son écart ; Read it again, Write the time now ; les puces qu’il sait écrire.',
          ],
        },
      },
      {
        ...page('user/capabilities/light', 'Automatic brightness', 'La luminosité automatique',
          'light: the brightness follows the room’s light, by a curve written or learned.',
          'light : la luminosité suit la lumière de la pièce, par une courbe écrite ou apprise.'),
        planned: {
          en: [
            'In everyday use: the display dims in the dark and brightens in daylight; Home Assistant’s Brightness becomes the ceiling.',
            'The curve (lux to brightness, 8 points at most), smoothing, hysteresis and floor; where to place the sensor.',
            'The binding, zilloscope_light: sensor_id, any ESPHome sensor in lux (BH1750, VEML7700, a sensor of another device…).',
            'Learning the curve with the setup assistant: a brightness chosen with the slider, Keep this point, Apply; the calibration line.',
          ],
          fr: [
            'Au quotidien : l’afficheur baisse dans le noir et monte en plein jour ; le Brightness de Home Assistant en devient le plafond.',
            'La courbe (des lux vers la luminosité, 8 points au plus), le lissage, l’hystérésis et le plancher ; où placer le capteur.',
            'La liaison, zilloscope_light : sensor_id, n’importe quel capteur ESPHome en lux (BH1750, VEML7700, un capteur d’un autre appareil…).',
            'Apprendre la courbe avec l’assistant de mise en place : une luminosité choisie au curseur, Keep this point, Apply ; la ligne de calibration.',
          ],
        },
      },
      {
        ...page('user/capabilities/motion', 'Tilt and taps', 'Inclinaison et tapes',
          'motion: effects that follow the display’s tilt, a tap on the frame to change effect.',
          'motion : des effets qui suivent l’inclinaison de l’afficheur, une tape sur le cadre pour changer d’effet.'),
        planned: {
          en: [
            'In everyday use: Megazillo’s marbles roll as the display is tilted; a tap on the frame moves to the next effect (on_tap), unless the effect takes the taps itself.',
            'The display’s axes, those of a phone; the binding, zilloscope_motion: motion_id (QMI8658, BMI270, LSM6DS…), axis_map, update_interval, tap_threshold.',
            'The setup assistant in three steps the display shows too: upright and still, leaning right, three taps; the rotation and the tap threshold it keeps; the calibration line.',
          ],
          fr: [
            'Au quotidien : les billes de Megazillo roulent quand on penche l’afficheur ; une tape sur le cadre passe à l’effet suivant (on_tap), sauf si l’effet prend les tapes pour lui.',
            'Les axes de l’afficheur, ceux d’un téléphone ; la liaison, zilloscope_motion : motion_id (QMI8658, BMI270, LSM6DS…), axis_map, update_interval, tap_threshold.',
            'L’assistant de mise en place en trois étapes que l’afficheur montre aussi : droit et immobile, penché à droite, trois tapes ; la rotation et le seuil des tapes qu’il garde ; la ligne de calibration.',
          ],
        },
      },
      {
        ...page('user/capabilities/presence', 'Presence', 'La présence',
          'presence: the screen goes off when nobody is there, and back on when someone comes back.',
          'presence : l’écran s’éteint quand personne n’est là, et se rallume quand quelqu’un revient.'),
        planned: {
          en: [
            'In everyday use: the screen off after a while without anyone (when_absent), back on as soon as someone comes back; the Display switch of Home Assistant stays apart.',
            'The binding, zilloscope_presence: binary_sensor_id, any ESPHome binary sensor (a radar such as LD2410, a PIR, a sensor of another device).',
            'The setup assistant: the sensor’s state live, to check it; the delay with its slider; the calibration line.',
          ],
          fr: [
            'Au quotidien : l’écran éteint au bout d’un temps sans personne (when_absent), rallumé dès que quelqu’un revient ; l’interrupteur Display de Home Assistant reste à part.',
            'La liaison, zilloscope_presence : binary_sensor_id, n’importe quel capteur binaire ESPHome (un radar comme le LD2410, un PIR, un capteur d’un autre appareil).',
            'L’assistant de mise en place : l’état du capteur en direct, pour le vérifier ; le délai au curseur ; la ligne de calibration.',
          ],
        },
      },
      {
        ...page('user/capabilities/sd', 'Memory card', 'La carte mémoire',
          'sd: a microSD card for the images of the web page, next to those of the flash.',
          'sd : une carte microSD pour les images de la page web, à côté de celles de la flash.'),
        planned: {
          en: [
            'In everyday use: the Paint tab’s drawer lists the card’s images, marked SD; Save goes to the card while it is in.',
            'The card: FAT32 (not exFAT), looked for every 2 s, never formatted.',
            'The binding, zilloscope_sd: the pins of an SDMMC reader, 1 line; it needs zilloscope_web.',
            'The setup assistant: the card checked, a witness file written and read again with the speeds, Eject before taking it out.',
          ],
          fr: [
            'Au quotidien : le tiroir de l’onglet Paint liste les images de la carte, marquées SD ; Save va sur la carte tant qu’elle est là.',
            'La carte : en FAT32 (pas en exFAT), cherchée toutes les 2 s, jamais formatée.',
            'La liaison, zilloscope_sd : les broches d’un lecteur SDMMC, 1 ligne ; elle demande zilloscope_web.',
            'L’assistant de mise en place : la carte vérifiée, un fichier témoin écrit et relu avec les débits, Eject avant de la retirer.',
          ],
        },
      },
      {
        ...page('user/capabilities/speaker', 'Sounds', 'Les sons',
          'speaker: a sound for the notifications, quiet hours, the chimes’ volume.',
          'speaker : un son pour les notifications, des heures calmes, le volume des carillons.'),
        planned: {
          en: [
            'In everyday use: a notification plays its sound as it shows, the music lowered meanwhile; the types that sound; quiet hours.',
            'The sounds of each type: a file built into the firmware or a URL; the volume from Home Assistant; the media player is also Home Assistant’s (music, announcements, text to speech).',
            'The binding, zilloscope_speaker: media_player_id, sounds; Megazillo’s chain, and two lessons from its board.',
            'The setup assistant: each sound tried, the chimes’ volume with its slider; the calibration line.',
          ],
          fr: [
            'Au quotidien : une notification joue son son en s’affichant, la musique baissée pendant ce temps ; les types qui sonnent ; les heures calmes.',
            'Le son de chaque type : un fichier intégré au firmware ou une URL ; le volume depuis Home Assistant ; le lecteur est aussi celui de Home Assistant (musique, annonces, synthèse vocale).',
            'La liaison, zilloscope_speaker : media_player_id, sounds ; la chaîne de Megazillo, et deux leçons tirées de sa carte.',
            'L’assistant de mise en place : chaque son essayé, le volume des carillons au curseur ; la ligne de calibration.',
          ],
        },
      },
      {
        ...page('user/capabilities/mic', 'Sound level', 'Le niveau sonore',
          'mic: the room’s sound level, for the effects that react to sound.',
          'mic : le niveau sonore de la pièce, pour les effets qui réagissent au son.'),
        planned: {
          en: [
            'In everyday use: effects that react to the room’s sound; a mirror (the card, the simulator’s page) does not receive it.',
            'The level in dBFS, and brought between 0 and 1 for the effects (quiet room, loud noise).',
            'The binding, zilloscope_mic: sensor_id, a sensor in dBFS (ESPHome’s sound_level, 100 ms, internal, with a slower copy for Home Assistant); full_duplex with a speaker on the same bus.',
            'The setup assistant in two steps the display shows too: the quiet, then a loud noise; the calibration line.',
          ],
          fr: [
            'Au quotidien : des effets qui réagissent au son de la pièce ; un miroir (la carte, la page du simulateur) ne le reçoit pas.',
            'Le niveau en dBFS, et ramené entre 0 et 1 pour les effets (pièce calme, bruit fort).',
            'La liaison, zilloscope_mic : sensor_id, un capteur en dBFS (le sound_level d’ESPHome, 100 ms, interne, avec une copie plus lente pour Home Assistant) ; full_duplex avec un haut-parleur sur le même bus.',
            'L’assistant de mise en place en deux étapes que l’afficheur montre aussi : le calme, puis un bruit fort ; la ligne de calibration.',
          ],
        },
      },
    ],
  },
  {
    key: 'customize',
    guide: 'user',
    title: { en: 'Customizing your display', fr: 'Personnaliser votre afficheur' },
    pages: [
      {
        ...page('user/customize/modes', 'Modes', 'Les modes',
          'Choosing the modes, their order, the default mode; the clock’s and the weather’s options; tiles, media, the aircraft around the home (flights); the paint mode and its extension.',
          'Choisir les modes, leur ordre, le mode par défaut ; les options de l’horloge et de la météo ; les tuiles, les médias, les avions autour de la maison (flights) ; le mode paint et son extension.'),
        planned: {
          en: [
            'Choosing the modes, their order and the default mode, in the project’s YAML.',
            'The clock’s options (style, colours) and the weather’s entity.',
          ],
          fr: [
            'Choisir les modes, leur ordre et le mode par défaut, dans le YAML du projet.',
            'Les options de l’horloge (style, couleurs) et l’entité de la météo.',
          ],
        },
      },
      {
        ...page('user/customize/effects', 'Effects', 'Les effets',
          'The list of effects, their names, their order and their options.',
          'La liste des effets, leurs noms, leur ordre et leurs options.'),
        planned: {
          en: [
            'The list of effects, their names and their order.',
            'Each effect’s options (speed, style…).',
          ],
          fr: [
            'La liste des effets, leurs noms et leur ordre.',
            'Les options de chaque effet (vitesse, style…).',
          ],
        },
      },
      {
        ...page('user/customize/settings', 'Names and settings', 'Noms et réglages',
          'The names seen by Home Assistant, the maximum brightness, the start, the first E1.31 universe; the capabilities have their own section.',
          'Les noms vus par Home Assistant, la luminosité maximale, le démarrage, le premier univers E1.31 ; les capabilities ont leur section.'),
        planned: {
          en: [
            'The names seen by Home Assistant (entities).',
            'The maximum brightness.',
            'The first E1.31 universe.',
            'Compiling and updating after a change; what stays in the developer guide (new effects, screens).',
          ],
          fr: [
            'Les noms vus par Home Assistant (entités).',
            'La luminosité maximale.',
            'Le premier univers E1.31.',
            'Compiler et mettre à jour après un changement ; ce qui reste au guide développeur (nouveaux effets, écrans).',
          ],
        },
      },
      page('user/customize/web-page', 'The web page’s options', 'Les options de la page',
        'The zilloscope_web options (esphome_ui, ws_port, brightness_light, mirror, gallery, storage), the paint extension’s block zilloscope_paint:, the images kept on the display and the first flash over USB that storage needs.',
        'Les options de zilloscope_web (esphome_ui, ws_port, brightness_light, mirror, gallery, storage), le bloc zilloscope_paint: de l’extension paint, les images gardées sur l’afficheur et le premier flash par USB que demande storage.'),
    ],
  },
  {
    key: 'streaming',
    guide: 'user',
    title: { en: 'Streaming images', fr: 'Diffuser des images' },
    pages: [
      page('user/streaming/e131', 'Sending pixels (E1.31)', 'Envoyer des pixels (E1.31)',
        'Where to send, pixels and universes, pixel-cast, xLights, the stream mode.',
        'Où envoyer, pixels et univers, pixel-cast, xLights, le mode stream.'),
      page('user/streaming/priorities', 'Several sources', 'Plusieurs sources',
        'Priorities, end of stream.',
        'Priorités, fin de flux.'),
      page('user/streaming/relay-and-dlna', 'Relay and DLNA', 'Relais et DLNA',
        'The Cast add-on: relay, casting from a phone.',
        'L’add-on Cast : relais, diffusion DLNA depuis un téléphone.'),
    ],
  },
  {
    key: 'projects',
    guide: 'user',
    title: { en: 'Projects using Zilloscope', fr: 'Projets avec Zilloscope' },
    pages: [
      {
        ...page('user/projects/index', 'All projects', 'Tous les projets',
          'The list of the projects, each with a card: image, name, size, hardware, creator, link to its page.',
          'La liste des projets, chacun avec une carte : image, nom, taille, matériel, créateur, lien vers sa page.'),
        planned: {
          en: [
            'A card for each project: animated image, name, size, hardware, creator, link to its page.',
            'To begin with, the Zillominee and Megazillo; other projects will be added.',
            'The list builds itself from the header of each project page: a new project is one more page.',
          ],
          fr: [
            'Une carte par projet : image animée, nom, taille, matériel, créateur, lien vers sa page.',
            'Pour commencer, la Zillominee et Megazillo ; d’autres projets s’ajouteront.',
            'La liste se construit seule à partir de l’en-tête de chaque page de projet : un nouveau projet n’est qu’une page de plus.',
          ],
        },
      },
      {
        ...page('user/projects/zillominee', 'Zillominee', 'Zillominee',
          '35 × 25 (WS2815, ESP32): creator, story, hardware, YAML, screens and their styles.',
          '35 × 25 (WS2815, ESP32) : créateur, histoire, matériel, YAML, écrans et leurs styles.'),
        planned: {
          en: [
            'Its creator, DrZoid, and the story of the display.',
            'The hardware: an ESP32 and a 35 × 25 WS2812 matrix (875 LEDs) wired as a serpentine, the picture turned by 180°, a power relay.',
            'Its YAML on the Zilloscope base.',
            'Its screens and views, with their styles; its modes (time, meteo, effects) and its effects.',
            'An image from its simulator; photos of the display later.',
            'A link to its firmware, in the zilloscope-sdk repository.',
          ],
          fr: [
            'Son créateur, DrZoid, et l’histoire de l’afficheur.',
            'Le matériel : un ESP32 et une matrice WS2812 de 35 × 25 (875 LED) câblée en serpentin, l’image tournée de 180°, un relais d’alimentation.',
            'Son YAML sur le socle Zilloscope.',
            'Ses écrans et ses vues, avec leurs styles ; ses modes (time, meteo, effects) et ses effets.',
            'Une image tirée de son simulateur ; des photos de l’afficheur plus tard.',
            'Un lien vers son firmware, dans le dépôt zilloscope-sdk.',
          ],
        },
      },
      page('user/projects/zillominee-effects', 'The Zillominee’s effects', 'Les effets de la Zillominee',
        'Every effect of the Zillominee, with its image and its options; the options of its effect types.',
        'Tous les effets de la Zillominee, avec leur image et leurs options ; les options de ses types d’effets.'),
      {
        ...page('user/projects/megazillo', 'Megazillo', 'Megazillo',
          '192 × 64 (HUB75, ESP32-S3): creator, story, hardware, YAML, screens, effects.',
          '192 × 64 (HUB75, ESP32-S3) : créateur, histoire, matériel, YAML, écrans, effets.'),
        planned: {
          en: [
            'Its creator, DrZoid, and the story of the display.',
            'The hardware: six 64 × 32 HUB75 panels with a 2.5 mm pitch (192 × 64 pixels, 480 × 160 mm), a Waveshare ESP32-S3-RGB-Matrix board; panels with green and blue swapped (RBG order), chained in a serpentine with the bottom row upside down, for short ribbons.',
            'The panels at 30 frames a second: esp-hub75 0.4.2, whose whole-frame drawing (from Megazillo’s fork, merged upstream) sends a frame in 13.7 ms instead of 29; the YAML takes it by git, nothing to install. Ten bits a colour (236 levels) with the fork’s option and its fast drawing above 8 bits. The HUB75 clock at 16 MHz (72 refreshes a second; 11.6 ms a frame at 20 MHz): at 20 MHz, the DMA reading the frames from PSRAM ran short under the heaviest effects and the panels went dark until a restart.',
            'The enclosure: 3D printed on a Snapmaker U1, retro military style, khaki frame, smoked acrylic front without a grid.',
            'Its YAML on the Zilloscope base; the reference display of this site, shown by its simulator.',
            'Its screens and its effects, as animated images.',
            'Links to its repositories: its firmware in zilloscope-sdk, and its hardware in github.com/docteurzoidberg/megazillo (studies, datasheets, the enclosure designed in Fusion, printing); and to the 3D mockup of the enclosure, assembled or exploded (docteurzoidberg.github.io/megazillo/?lang=en).',
          ],
          fr: [
            'Son créateur, DrZoid, et l’histoire de l’afficheur.',
            'Le matériel : six panneaux HUB75 de 64 × 32 au pas de 2,5 mm (192 × 64 pixels, 480 × 160 mm), une carte Waveshare ESP32-S3-RGB-Matrix ; des dalles au vert et au bleu échangés (ordre RBG), chaînées en serpentin avec la rangée du bas à l’envers, pour des nappes courtes.',
            'Les dalles à 30 images par seconde : esp-hub75 0.4.2, dont le dessin d’une image entière (venu du fork de Megazillo, fusionné en amont) l’envoie en 13,7 ms au lieu de 29 ; le YAML le prend par git, rien à installer. Dix bits par couleur (236 niveaux) avec l’option du fork et son dessin rapide au-dessus de 8 bits. L’horloge HUB75 à 16 MHz (72 rafraîchissements par seconde ; 11,6 ms par image à 20 MHz) : à 20 MHz, le DMA qui lit les images en PSRAM manquait de débit sous les effets les plus lourds, et les dalles restaient noires jusqu’au redémarrage.',
            'Le boîtier : imprimé en 3D sur une Snapmaker U1, style rétro militaire, cadre kaki, façade en acrylique fumé sans grille.',
            'Son YAML sur le socle Zilloscope ; l’afficheur de référence de ce site, montré par son simulateur.',
            'Ses écrans et ses effets, en images animées.',
            'Les liens vers ses dépôts : son firmware dans zilloscope-sdk, et son matériel dans github.com/docteurzoidberg/megazillo (études, fiches, boîtier conçu dans Fusion, impression) ; et vers la maquette 3D du boîtier, assemblé ou éclaté (docteurzoidberg.github.io/megazillo/?lang=fr).',
          ],
        },
      },
      page('user/projects/megazillo-effects', 'Megazillo’s effects', 'Les effets de Megazillo',
        'Every effect of Megazillo, with its image and its options; the options of its effect types.',
        'Tous les effets de Megazillo, avec leur image et leurs options ; les options de ses types d’effets.'),
      page('user/projects/zillo', 'Zilloscope 32 × 8 (in progress)', 'Zilloscope 32 × 8 (en cours)',
        'The original 32 × 8 display, work in progress: what is done, what is left; its creator, hardware and screens to come.',
        'L’afficheur d’origine en 32 × 8, en cours : ce qui est fait, ce qui reste ; son créateur, son matériel et ses écrans à venir.'),
      {
        ...page('user/projects/add-your-project', 'Add your project', 'Ajouter votre projet',
          'What to send (name, creator, size, hardware, images, repository) and how.',
          'Les renseignements attendus (nom, créateur, taille, matériel, images, dépôt) et la façon de les envoyer.'),
        planned: {
          en: [
            'What to send: name, creator and a link to them, size, hardware, photos or GIFs, a link to its repository.',
            'How to send it.',
            'The page model shared by every project, and how a new project appears in the list.',
          ],
          fr: [
            'Les renseignements attendus : nom, créateur et lien vers lui, taille, matériel, photos ou GIF, lien vers son dépôt.',
            'La façon de les envoyer.',
            'Le modèle de page commun à tous les projets, et comment un nouveau projet apparaît dans la liste.',
          ],
        },
      },
    ],
  },
  {
    key: 'appendix',
    guide: 'user',
    title: { en: 'Appendix', fr: 'Annexes' },
    pages: [
      page('user/appendix/glossary', 'Glossary', 'Glossaire',
        'Step, slot, view, fingerprint, mirror, base, project, capability, extension, setup assistant.', 'Pas, emplacement, vue, empreinte, miroir, socle, projet, capability, extension, assistant de mise en place.'),
      page('user/appendix/troubleshooting', 'Troubleshooting', 'Dépannage',
        'Display offline, “built from another configuration”, no time, E1.31 stream ignored, interrupted OTA; the web page, the NO screen, the microSD card, the assistants.',
        'Écran hors ligne, « built from another configuration », pas d’heure, flux E1.31 ignoré, OTA interrompue ; la page web, l’écran NO, la carte microSD, les assistants.'),
      page('user/appendix/faq', 'FAQ', 'Questions fréquentes', 'Frequently asked questions.', 'Questions fréquentes.'),
    ],
  },
  // ---- developer guide: working with an agent first (decision of 2026-12-10, plans/PLAN-DEV-TOC.md), then what
  // explains the SDK and serves those who code without one
  {
    key: 'start',
    guide: 'dev',
    title: { en: 'Getting started', fr: 'Démarrer' },
    pages: [
      {
        ...page('dev/start/overview', 'The repository', 'Le dépôt',
          'The base and the projects, a repository made to be worked on with an agent, and what it provides.',
          'Le socle et les projets, un dépôt fait pour être mené avec un agent, et ce qu’il fournit.'),
        planned: {
          en: [
            'The base (components/) and the projects (projects/<name>/): what depends on a resolution goes in a project.',
            'The layout of the repository: components, projects, web, tools, addon, tests, docker, .claude.',
            'The files an agent reads first, and a developer too: CLAUDE.md, ARCHITECTURE.md, SPECS.md, PERFORMANCE.md.',
            'Who it is for: building a display with an agent, or by hand.',
          ],
          fr: [
            'Le socle (components/) et les projets (projects/<nom>/) : ce qui dépend d’une résolution va dans un projet.',
            'La disposition du dépôt : components, projects, web, tools, addon, tests, docker, .claude.',
            'Les fichiers qu’un agent lit d’abord, et un développeur aussi : CLAUDE.md, ARCHITECTURE.md, SPECS.md, PERFORMANCE.md.',
            'À qui il s’adresse : construire un afficheur avec un agent, ou à la main.',
          ],
        },
      },
      {
        ...page('dev/start/install', 'Installation', 'Installation',
          'Cloning the repository, then /setup with Claude Code; or everything by hand.',
          'Cloner le dépôt, puis /setup avec Claude Code ; ou tout à la main.'),
        planned: {
          en: [
            'Cloning github.com/docteurzoidberg/zilloscope-sdk.',
            'With Claude Code: /setup, which surveys the machine and prepares the rest (next page).',
            'By hand: Python 3.10 or later, ESPHome 2026.11.3 in a venv (Python 3.12 or later), Emscripten, Node 22.12 or later, Rust for the add-on; or the repository’s Docker image (ZS_TOOLCHAIN=docker).',
            '.env from .env.example, readable by your account only: ZS_HA_URL (and ZS_HA_CA), ZS_PC_HOST, the token; doctor.py, what the machine has and what is missing.',
          ],
          fr: [
            'Cloner github.com/docteurzoidberg/zilloscope-sdk.',
            'Avec Claude Code : /setup, qui relève la machine et prépare le reste (page suivante).',
            'À la main : Python 3.10 ou plus récent, ESPHome 2026.11.3 dans un venv (Python 3.12 ou plus récent), Emscripten, Node 22.12 ou plus récent, Rust pour l’add-on ; ou l’image Docker du dépôt (ZS_TOOLCHAIN=docker).',
            '.env depuis .env.example, lisible par votre seul compte : ZS_HA_URL (et ZS_HA_CA), ZS_PC_HOST, le jeton ; doctor.py, ce qu’a la machine et ce qui manque.',
          ],
        },
      },
      {
        ...page('dev/start/setup', '/setup', '/setup',
          'What /setup surveys, asks and writes, and when to run it again.',
          'Ce que /setup relève, demande et écrit, et quand le relancer.'),
        planned: {
          en: [
            'The survey, read only: the tools, Docker, Home Assistant, the MCP servers; nothing changes in Home Assistant.',
            'The questions: displays, real devices, build tools (this machine or Docker), Home Assistant, how files are copied to it (unc, smb, ssh, mount or by hand), how it is acted on (a token or an MCP server), changes visible in it, the simulators’ mDNS.',
            'What it writes: .env (the secrets pasted by you, never through the conversation), the managed block of CLAUDE.local.md, the skills that fit the machine, from .claude/setup/templates/.',
            '/setup check after a git pull; a skill is changed in its template, then /setup again.',
          ],
          fr: [
            'Le relevé, en lecture seule : les outils, Docker, Home Assistant, les serveurs MCP ; rien ne change dans Home Assistant.',
            'Les questions : afficheurs, appareils réels, outils de construction (ce poste ou Docker), Home Assistant, la façon d’y copier les fichiers (unc, smb, ssh, mount ou à la main), la façon d’y agir (un jeton ou un serveur MCP), les changements visibles, le mDNS des simulateurs.',
            'Ce qu’il écrit : .env (les secrets collés par vous, jamais par la conversation), le bloc géré de CLAUDE.local.md, les skills qui conviennent à la machine, depuis .claude/setup/templates/.',
            '/setup check après un git pull ; un skill se change dans son gabarit, puis /setup de nouveau.',
          ],
        },
      },
      {
        ...page('dev/start/first-simulator', 'Your first simulator', 'Votre premier simulateur',
          'Asking the agent to build and run a display’s simulator, then the same by hand.',
          'Demander à l’agent de construire et de lancer le simulateur d’un afficheur, puis la même chose à la main.'),
        planned: {
          en: [
            'What to ask (“run the Zillominee’s simulator”), and the simulator skill that loads.',
            'Its page and the display’s web page; changing the mode.',
            'By hand: python3 tools/simulator.py zillominee build, run, status, logs, stop.',
          ],
          fr: [
            'Ce qu’on demande (« lance le simulateur de la Zillominee »), et le skill simulator qui se charge.',
            'Sa page et la page web de l’afficheur ; changer de mode.',
            'À la main : python3 tools/simulator.py zillominee build, run, status, logs, stop.',
          ],
        },
      },
      {
        ...page('dev/start/simulator-in-ha', 'The simulator in Home Assistant', 'Le simulateur dans Home Assistant',
          'Adding a simulator to Home Assistant, next to the real device, with a dashboard for each.',
          'Ajouter un simulateur à Home Assistant, à côté de l’appareil réel, avec un tableau de bord pour chacun.'),
        planned: {
          en: [
            'mDNS only with your agreement, or adding it by its address; a MAC of its own ("mac" in <project>.simulator.json).',
            'Encryption: until Home Assistant sets its key, any client of the network may set one.',
            'Its entities and services, as on the device; real inputs (weather); WSL and the network.',
            'The card’s test bench and the origin of Home Assistant’s pages (ZS_SIM_ORIGINS).',
            'Simulator and device together: distinct names, a dashboard for each (dashboard.py, --lang or ZS_LANG).',
          ],
          fr: [
            'Le mDNS seulement avec votre accord, ou l’ajout par son adresse ; une MAC à lui (« mac » dans <projet>.simulator.json).',
            'Le chiffrement : tant que Home Assistant n’a pas posé sa clé, tout client du réseau peut en poser une.',
            'Ses entités et ses services, comme sur l’appareil ; les entrées réelles (météo) ; WSL et le réseau.',
            'Le banc de test de la carte et l’origine des pages de Home Assistant (ZS_SIM_ORIGINS).',
            'Simulateur et appareil ensemble : des noms distincts, un tableau de bord pour chacun (dashboard.py, --lang ou ZS_LANG).',
          ],
        },
      },
      page('dev/start/next-steps', 'Next steps', 'Et ensuite',
        'Where to go next, depending on what you want to do.',
        'Où aller ensuite, selon ce qu’on veut faire.'),
    ],
  },
  {
    key: 'agent',
    guide: 'dev',
    title: { en: 'With the agent', fr: 'Avec l’agent' },
    pages: [
      {
        ...page('dev/agent/working', 'Working with the agent', 'Travailler avec l’agent',
          'How the repository is worked on with Claude Code: what the agent reads, how to ask, what to check.',
          'Comment le dépôt se mène avec Claude Code : ce que lit l’agent, comment demander, quoi vérifier.'),
        planned: {
          en: [
            'What the agent reads: CLAUDE.md (the rules of the core), ARCHITECTURE.md, SPECS.md, PERFORMANCE.md, the skills.',
            'Asking: a study first for anything large, then a plan, then one step at a time; the plans kept out of git.',
            'Checking: the tests, the simulator, test:mirror, the guarantees; commits in English.',
            'What it never does unasked: flashing a firmware, pushing, announcing a simulator by mDNS, a change visible in Home Assistant beyond what /setup’s answers allow.',
          ],
          fr: [
            'Ce que lit l’agent : CLAUDE.md (les règles du socle), ARCHITECTURE.md, SPECS.md, PERFORMANCE.md, les skills.',
            'Demander : une étude d’abord pour tout ce qui est gros, puis un plan, puis une étape à la fois ; les plans gardés hors de git.',
            'Vérifier : les tests, le simulateur, test:mirror, les garanties ; des commits en anglais.',
            'Ce qu’il ne fait jamais sans demande : flasher un firmware, pousser, annoncer un simulateur en mDNS, un changement visible dans Home Assistant au-delà de ce que permettent les réponses à /setup.',
          ],
        },
      },
      {
        ...page('dev/agent/skills', 'The repository’s skills', 'Les skills du dépôt',
          'Each skill of the repository, when it loads and what it does.',
          'Chaque skill du dépôt, quand il se charge et ce qu’il fait.'),
        planned: {
          en: [
            'In git: setup, new-effect, new-icon, zilloscope-review.',
            'Written by /setup for the machine, from .claude/setup/templates/: simulator, card-deploy, cast-addon, integration-deploy, new-display.',
            'When each one loads (its description), and asking for one by name.',
            'Adding a template: SKILL.md (values, if blocks) and manifest.json (requires, questions).',
          ],
          fr: [
            'Dans git : setup, new-effect, new-icon, zilloscope-review.',
            'Écrits par /setup pour la machine, depuis .claude/setup/templates/ : simulator, card-deploy, cast-addon, integration-deploy, new-display.',
            'Quand chacun se charge (sa description), et en demander un par son nom.',
            'Ajouter un gabarit : SKILL.md (valeurs, blocs if) et manifest.json (requires, questions).',
          ],
        },
      },
      {
        ...page('dev/agent/new-display', 'Creating a display', 'Créer un afficheur',
          'The new-display skill: from the skeleton to Home Assistant.',
          'Le skill new-display : du squelette à Home Assistant.'),
        planned: {
          en: [
            'What to ask: the size, the LEDs, the board.',
            'The skeleton new_display.py writes: a placeholder screen for every slot, the notification, a clock view, an example effect, the shared YAML, the simulator’s ports.',
            'The steps that follow: screens and effects, the hardware YAML, the simulator, the card, the dashboard, the add-on’s entry; what to check at each one.',
          ],
          fr: [
            'Ce qu’on demande : la taille, les LED, la carte.',
            'Le squelette qu’écrit new_display.py : un écran provisoire par emplacement, la notification, une vue d’horloge, un effet d’exemple, le YAML partagé, les ports du simulateur.',
            'Les étapes qui suivent : écrans et effets, YAML du matériel, simulateur, carte, tableau de bord, entrée de l’add-on ; quoi vérifier à chacune.',
          ],
        },
      },
      {
        ...page('dev/agent/new-effect', 'Writing an effect', 'Écrire un effet',
          'The new-effect skill: mock-ups first, then the C++, the render budget and the measurement.',
          'Le skill new-effect : des maquettes d’abord, puis le C++, le budget de dessin et la mesure.'),
        planned: {
          en: [
            'What to ask: an idea, an animation to port, an effect too slow on the display.',
            'Animated HTML mock-ups to choose from, before any C++.',
            'The C++ on the drawing kits; determinism and short memory; the render budget of the display’s chip and the measurement in three stages.',
            'The test bench, test:mirror, the illustration, the documentation.',
          ],
          fr: [
            'Ce qu’on demande : une idée, une animation à porter, un effet trop lent sur l’afficheur.',
            'Des maquettes HTML animées à choisir, avant tout C++.',
            'Le C++ sur les kits de dessin ; déterminisme et mémoire courte ; le budget de dessin de la puce de l’afficheur et la mesure en trois étages.',
            'Le banc de test, test:mirror, l’illustration, la documentation.',
          ],
        },
      },
      {
        ...page('dev/agent/modes-and-screens', 'A mode, a view, a screen', 'Un mode, une vue, un écran',
          'What to ask for a new mode, a mode’s view or a screen, and what the agent writes.',
          'Ce qu’on demande pour un nouveau mode, la vue d’un mode ou un écran, et ce que l’agent écrit.'),
        planned: {
          en: [
            'A view of an existing mode in a project; a new mode type, in the core or in a project.',
            'A slot screen, a notification screen.',
            'The rule: nothing tied to a resolution in the core.',
            'What to check: the simulator, the mirror, the card’s fingerprint.',
          ],
          fr: [
            'La vue d’un mode existant dans un projet ; un nouveau type de mode, dans le socle ou dans un projet.',
            'Un écran d’emplacement, un écran de notification.',
            'La règle : rien de propre à une résolution dans le socle.',
            'Quoi vérifier : le simulateur, le miroir, l’empreinte de la carte.',
          ],
        },
      },
      {
        ...page('dev/agent/extensions', 'A capability or an extension', 'Une capability ou une extension',
          'What to ask to bring new hardware or a new feature, and the one way the core takes it.',
          'Ce qu’on demande pour ajouter du matériel ou une fonction, et la seule façon dont le socle les prend.'),
        planned: {
          en: [
            'The rule of extensions: never an entity, a service or a tab written by hand, in a binding or in the simulator.',
            'A capability bound to an ordinary ESPHome component in the hardware YAML; a setup assistant if it needs one.',
            'Trying it in the simulator: its Capabilities and Extensions cards.',
            'The guarantees and their checks updated in the same work.',
          ],
          fr: [
            'La règle des extensions : jamais une entité, un service ou un onglet écrits à la main, dans une liaison ou dans le simulateur.',
            'Une capability liée à un composant ESPHome ordinaire dans le YAML du matériel ; un assistant de mise en place si elle en a besoin.',
            'L’essayer dans le simulateur : ses cartes Capabilities et Extensions.',
            'Les garanties et leurs contrôles mis à jour dans le même travail.',
          ],
        },
      },
      {
        ...page('dev/agent/try-and-ship', 'Trying and shipping', 'Essayer et livrer',
          'The simulator, the card, the add-on and the firmware: what the agent does on its own, and what waits for your request.',
          'Le simulateur, la carte, l’add-on et le firmware : ce que l’agent fait seul, et ce qui attend votre demande.'),
        planned: {
          en: [
            'The simulator skill: build, run, test.',
            'card-deploy: the card and the mirror modules copied to Home Assistant; cast-addon: the add-on rebuilt and redeployed.',
            'The firmware: a trial compile; a flash only on request, every firmware change first, then one flash.',
            'What /setup’s answers allow: changes visible in Home Assistant, the simulators’ mDNS.',
          ],
          fr: [
            'Le skill simulator : construire, lancer, tester.',
            'card-deploy : la carte et les modules miroirs copiés dans Home Assistant ; cast-addon : l’add-on reconstruit et redéployé.',
            'Le firmware : une compilation d’essai ; un flash seulement sur demande, tous les changements du firmware d’abord, puis un seul flash.',
            'Ce que permettent les réponses à /setup : les changements visibles dans Home Assistant, le mDNS des simulateurs.',
          ],
        },
      },
      {
        ...page('dev/agent/review', 'Reviewing the repository', 'Relire le dépôt',
          'The zilloscope-review skill: a read-only review by domain, then corrections lot by lot.',
          'Le skill zilloscope-review : une revue par domaine, en lecture seule, puis les corrections lot par lot.'),
        planned: {
          en: [
            'In full or targeted: one domain, several, or one theme across them.',
            'What it writes: one review per domain and an overview that tracks the corrections; the previous ones archived.',
            'Correcting: a lot per commit, the overview kept up to date.',
          ],
          fr: [
            'Complète ou ciblée : un domaine, plusieurs, ou un thème à travers eux.',
            'Ce qu’elle écrit : une revue par domaine et une vue d’ensemble qui suit les corrections ; les précédentes archivées.',
            'Corriger : un lot par commit, la vue d’ensemble tenue à jour.',
          ],
        },
      },
      {
        ...page('dev/agent/docs', 'Keeping the documentation up to date', 'Tenir la documentation à jour',
          'The rule of the SDK’s CLAUDE.md: a change that touches what this documentation describes updates it in the same work.',
          'La règle du CLAUDE.md du SDK : un changement qui touche ce que décrit cette documentation la met à jour dans le même travail.'),
        planned: {
          en: [
            'The zilloscope-docs repository, next to the SDK (or ZS_DOCS).',
            'What it covers: services, entities, YAML options, modes, effects, notifications, stream, card, add-on, tools, projects.',
            'Both languages, kept in step by npm test; the illustrations (npm run illustrate -- megazillo).',
          ],
          fr: [
            'Le dépôt zilloscope-docs, à côté du SDK (ou ZS_DOCS).',
            'Ce qu’il couvre : services, entités, options YAML, modes, effets, notifications, flux, carte, add-on, outils, projets.',
            'Les deux langues, tenues ensemble par npm test ; les illustrations (npm run illustrate -- megazillo).',
          ],
        },
      },
    ],
  },
  {
    key: 'architecture',
    guide: 'dev',
    title: { en: 'Understanding the core', fr: 'Comprendre le socle' },
    pages: [
      {
        ...page('dev/architecture/overview', 'Overview', 'Vue d’ensemble',
          'The core’s layers, base and project, and the device, the simulator and the mirror made of the same code.',
          'Les couches du socle, socle et projet, et l’appareil, le simulateur et le miroir faits du même code.'),
        planned: {
          en: ['Layers; base and project; what depends on the resolution.', 'Device, simulator and mirror: the same logic.', 'ARCHITECTURE.md, the map the agent reads.'],
          fr: ['Les couches ; socle et projet ; ce qui dépend de la résolution.', 'Appareil, simulateur et miroir : la même logique.', 'ARCHITECTURE.md, la carte que lit l’agent.'],
        },
      },
      {
        ...page('dev/architecture/steps-and-determinism', 'Steps and determinism', 'Pas et déterminisme',
          'The 33 ms step, randomness through the Rng, and the same pixels everywhere.',
          'Le pas de 33 ms, le hasard par le Rng, et les mêmes pixels partout.'),
        planned: {
          en: [
            'Steps numbered from the epoch; one Rng per scene.',
            'A late mirror catching up: the last minute only, effects with a short memory, spread over frames.',
            'A time jump (the clock set, the device stalled): the scenes go on, the shift published.',
            'A live effect followed from a snapshot of its state and the values sensed at each step.',
          ],
          fr: [
            'Des pas numérotés depuis l’epoch ; un Rng par scène.',
            'Un miroir arrivé en route qui rattrape : la dernière minute seulement, des effets à mémoire courte, étalé sur plusieurs images.',
            'Un saut de temps (l’heure réglée, l’appareil bloqué) : les scènes continuent, le décalage publié.',
            'Un effet live suivi depuis un instantané de son état et les valeurs captées à chaque pas.',
          ],
        },
      },
      {
        ...page('dev/architecture/controller', 'The controller', 'Le contrôleur',
          'The display’s life cycle, and the rules applied at each step.',
          'Le cycle de vie de l’afficheur, et les règles appliquées à chaque pas.'),
        planned: {
          en: [
            'Life cycle: splash, waiting, modes; notifications, stream, offline, OTA.',
            'The extensions’ rules at the start of a step (on_step: a brightness limit, the darkness, events, actions; on_display_power; sounds), in a fixed order.',
            'The brightness: the lowest of the limits and of Home Assistant’s number.',
          ],
          fr: [
            'Le cycle de vie : démarrage, attente, modes ; notifications, flux, hors ligne, OTA.',
            'Les règles des extensions au début du pas (on_step : limite de luminosité, extinction, événements, actions ; on_display_power ; sounds), dans un ordre fixe.',
            'La luminosité : la plus basse des limites et du nombre de Home Assistant.',
          ],
        },
      },
      {
        ...page('dev/architecture/registry', 'The registry', 'Le registre',
          'How the types are registered, on the C++ side and on the Python side.',
          'Comment les types s’enregistrent, côté C++ et côté Python.'),
        planned: {
          en: [
            'Registry, Params (values as text), the registration functions.',
            'registry.py: sizes, schemas, source_filter, discover, auto_load; extensions= of the types.',
            'The extensions themselves: see Extensions and capabilities.',
          ],
          fr: [
            'Registry, Params (des valeurs en texte), les fonctions d’enregistrement.',
            'registry.py : tailles, schémas, source_filter, discover, auto_load ; extensions= des types.',
            'Les extensions elles-mêmes : voir Extensions et capabilities.',
          ],
        },
      },
      {
        ...page('dev/architecture/extensions', 'Extensions and capabilities', 'Extensions et capabilities',
          'The one way a component brings more than types, and the capabilities built on it.',
          'La seule façon pour un composant d’apporter plus que des types, et les capabilities bâties dessus.'),
        planned: {
          en: [
            'The contract (extension.h, register_extension); the core itself an extension (core).',
            'Entities, services, settings, declared settings (settings_store.h) and the page’s tab (Tab, /zilloscope/info, tabs.ts and views.ts), made by the core on the device and in the simulator.',
            'The capabilities: capability.declare, a binding in the hardware YAML, present; the values sensed (Sensed) handed to the effects.',
          ],
          fr: [
            'Le contrat (extension.h, register_extension) ; le socle lui-même extension (core).',
            'Entités, services, réglages, réglages déclarés (settings_store.h) et onglet de la page (Tab, /zilloscope/info, tabs.ts et views.ts), faits par le socle sur l’appareil et dans le simulateur.',
            'Les capabilities : capability.declare, une liaison dans le YAML du matériel, present ; les valeurs captées (Sensed) données aux effets.',
          ],
        },
      },
      {
        ...page('dev/architecture/setup-assistants', 'Setup assistants', 'Les assistants de mise en place',
          'Setup assistants described in data and led by the controller.',
          'Des assistants de mise en place décrits en données et menés par le contrôleur.'),
        planned: {
          en: [
            'SetupProcedure (setup.h): steps, live values and commands, drawn by the page without code of its own.',
            'The session: one at a time; begin, command, next, cancel, reset.',
            'The result in the settings store, under the procedure’s version; calibration: and setup_state.',
            'The setup screen, drawn from the display state alone.',
          ],
          fr: [
            'SetupProcedure (setup.h) : étapes, valeurs en direct et commandes, dessinées par la page sans code propre.',
            'La séance : une à la fois ; begin, command, next, cancel, reset.',
            'Le résultat dans le magasin des réglages, sous la version de la procédure ; calibration: et setup_state.',
            'L’écran de consigne, dessiné depuis le seul état d’affichage.',
          ],
        },
      },
      {
        ...page('dev/architecture/screens-modes-views', 'Screens, modes and views', 'Écrans, modes et vues',
          'The seven screen slots, the modes, and one view per mode type in each project.',
          'Les sept emplacements d’écran, les modes, et une vue par type de mode dans chaque projet.'),
        planned: {
          en: ['The 7 slots, all required: Screen, NotificationScreen, ScreenContext.', 'Mode, ModeContext, Inputs, InputSpec.', 'One view per mode type, drawn by the project.'],
          fr: ['Les 7 emplacements, tous obligatoires : Screen, NotificationScreen, ScreenContext.', 'Mode, ModeContext, Inputs, InputSpec.', 'Une vue par type de mode, dessinée par le projet.'],
        },
      },
      {
        ...page('dev/architecture/effects', 'Effects', 'Les effets',
          'The effects and their own canvas, a live effect’s state included.',
          'Les effets et leur canevas propre, l’état d’un effet live compris.'),
        planned: {
          en: ['Effect, start and render.', 'A live effect’s state: saves_state, save_state, load_state, live_state.h.', 'An effect that uses capabilities: draw_step, the unavailable screen.'],
          fr: ['Effect, start et render.', 'L’état d’un effet live : saves_state, save_state, load_state, live_state.h.', 'Un effet qui se sert de capabilities : draw_step, l’écran d’indisponibilité.'],
        },
      },
      {
        ...page('dev/architecture/drawing', 'Drawing', 'Le dessin',
          'The canvas, the colours, the fonts and the fx drawing kit.',
          'Le canevas, les couleurs, les polices et le kit de dessin fx.'),
        planned: {
          en: ['Canvas, colours, fonts.', 'The fx kit: integer sines, the pen of pixel art, noise, hot.h.'],
          fr: ['Canevas, couleurs, polices.', 'Le kit fx : sinus entiers, le crayon du pixel art, bruit, hot.h.'],
        },
      },
      {
        ...page('dev/architecture/esphome-binding', 'The ESPHome binding', 'La liaison ESPHome',
          'The *_esphome.* files that bind the platform-free core to ESPHome.',
          'Les fichiers *_esphome.* qui lient à ESPHome le socle sans plateforme.'),
        planned: {
          en: ['Schemas, actions, published entities, generic brightness.', 'Left out of the WebAssembly build.'],
          fr: ['Schémas, actions, entités publiées, luminosité générique.', 'Laissés hors de la construction WebAssembly.'],
        },
      },
      {
        ...page('dev/architecture/web-channel', 'The web channel and the display’s page', 'Le canal web et la page de l’afficheur',
          'The display’s web page and its channel, on ESPHome’s built-in web server.',
          'La page web de l’afficheur et son canal, sur le serveur web intégré d’ESPHome.'),
        planned: {
          en: [
            'zilloscope_web on web_server_base, without a fork: our page at /, /zilloscope/info, esphome_ui.',
            'The web channel (protocol.h, version 2, generated by gen_protocol.py): a WebSocket on a second HTTP server (port 81), the HTTP fallback.',
            'Its features: home, paint, setup, live, storage.',
            'Security: the page’s origin, the token behind web_server’s auth:.',
          ],
          fr: [
            'zilloscope_web sur web_server_base, sans fork : notre page à /, /zilloscope/info, esphome_ui.',
            'Le canal web (protocol.h, version 2, généré par gen_protocol.py) : une WebSocket sur un second serveur HTTP (port 81), le repli HTTP.',
            'Ses fonctions : home, paint, setup, live, storage.',
            'La sécurité : l’origine de la page, le jeton derrière l’auth: de web_server.',
          ],
        },
      },
      {
        ...page('dev/architecture/image-storage', 'Image storage', 'Le stockage des images',
          'Where the display keeps its images.',
          'Où l’afficheur garde ses images.'),
        planned: {
          en: ['The storage partition (LittleFS), and the new partition table flashed over USB once.', 'The microSD card’s volume (zilloscope_sd, its task).', 'The .zsi files and their index; the volumes the page lists; the simulator’s folders.'],
          fr: ['La partition storage (LittleFS), et la nouvelle table des partitions flashée une fois par USB.', 'Le volume de la carte microSD (zilloscope_sd, sa tâche).', 'Les fichiers .zsi et leur index ; les volumes que liste la page ; les dossiers du simulateur.'],
        },
      },
      {
        ...page('dev/architecture/simulator-and-mirror', 'Simulator and mirror', 'Simulateur et miroir',
          'The simulator and the mirrors: the same code, fed by the display state.',
          'Le simulateur et les miroirs : le même code, nourri par l’état d’affichage.'),
        planned: {
          en: [
            'The native API, its port, the Node server.',
            'The mirror module and the version of its calls (zsm_abi, MIRROR_ABI, in its address).',
            'The display state 2;…: the shift, the offset from UTC, the capabilities present, the setup assistant running; the fingerprint.',
          ],
          fr: [
            'L’API native, son port, le serveur Node.',
            'Le module miroir et la version de ses appels (zsm_abi, MIRROR_ABI, dans son adresse).',
            'L’état d’affichage 2;… : le décalage, l’écart avec UTC, les capabilities présentes, l’assistant en cours ; l’empreinte.',
          ],
        },
      },
      {
        ...page('dev/architecture/live-effects', 'Live effects in the mirrors', 'Les effets live dans les miroirs',
          'An effect that draws what the display senses, followed by the mirrors.',
          'Un effet qui dessine ce que capte l’afficheur, suivi par les miroirs.'),
        planned: {
          en: ['The snapshot of its state, the values sensed at each step (zsm_live).', 'The web channel’s live feature; the add-on’s relay passing it to the cards while one shows such an effect.', 'The simulator’s own channel.'],
          fr: ['L’instantané de son état, les valeurs captées à chaque pas (zsm_live).', 'La fonction live du canal web ; le relais de l’add-on qui la passe aux cartes tant qu’une seule montre un tel effet.', 'Le canal propre du simulateur.'],
        },
      },
      {
        ...page('dev/architecture/e131', 'E1.31', 'E1.31',
          'E1.31 reception and the arbitration of the sources on the display.',
          'La réception E1.31 et l’arbitrage des sources sur l’afficheur.'),
        planned: {
          en: ['Reception; arbitration of the sources, aligned on ESPHome’s.', 'The stream mode and the end of a stream.'],
          fr: ['La réception ; l’arbitrage des sources, aligné sur celui d’ESPHome.', 'Le mode stream et la fin d’un flux.'],
        },
      },
      {
        ...page('dev/architecture/addon', 'The Cast add-on', 'L’add-on Cast',
          'Inside the Cast add-on: the relay, the DLNA players, the gallery.',
          'L’intérieur de l’add-on Cast : le relais, les lecteurs DLNA, la galerie.'),
        planned: {
          en: [
            'The relay: E1.31 sources arbitrated per display, forwarded to the device, frames for the cards.',
            'The DLNA players: ffmpeg, casting as E1.31.',
            'The gallery; the paint drawing and the live effects relayed from the display’s page.',
            'Security: allowed_sources, host_names, AppArmor, no root.',
          ],
          fr: [
            'Le relais : sources E1.31 arbitrées par afficheur, renvoyées à l’appareil, images pour les cartes.',
            'Les lecteurs DLNA : ffmpeg, diffusion en E1.31.',
            'La galerie ; le dessin et les effets live relayés depuis la page de l’afficheur.',
            'La sécurité : allowed_sources, host_names, AppArmor, sans root.',
          ],
        },
      },
      {
        ...page('dev/architecture/guarantees', 'Guarantees', 'Les garanties',
          'What must stay true between the device, the simulator, the mirrors, the page, the card and the add-on.',
          'Ce qui doit rester vrai entre l’appareil, le simulateur, les miroirs, la page, la carte et l’add-on.'),
        planned: {
          en: ['SPECS.md: determinism, fingerprint, the contracts’ shared sources and vectors, Home Assistant’s reference lists.', 'The check of each; a deliberate change of a contract updates its check in the same commit.'],
          fr: ['SPECS.md : déterminisme, empreinte, sources et vecteurs partagés des contrats, listes de référence de Home Assistant.', 'Le contrôle de chacun ; un changement voulu d’un contrat met à jour son contrôle dans le même commit.'],
        },
      },
    ],
  },
  {
    key: 'custom',
    guide: 'dev',
    title: { en: 'The components’ code', fr: 'Le code des composants' },
    pages: [
      page('dev/custom/component-effect', 'An effect, step by step', 'Un effet, pas à pas',
        'An effect, from its class to the YAML, step by step.',
        'Un effet, de sa classe au YAML, pas à pas.'),
      {
        ...page('dev/custom/component-mode', 'A mode and its view', 'Un mode et sa vue',
          'A mode, its data, its Home Assistant inputs and its view in each project.',
          'Un mode, ses données, ses entrées Home Assistant et sa vue dans chaque projet.'),
        planned: { en: ['Data, Home Assistant inputs, one view per project.'], fr: ['Données, entrées Home Assistant, une vue par projet.'] },
      },
      {
        ...page('dev/custom/component-screen', 'A screen', 'Un écran',
          'A slot screen and a notification screen.',
          'Un écran d’emplacement et un écran de notification.'),
        planned: { en: ['A slot screen; a notification screen.'], fr: ['Un écran d’emplacement ; un écran de notification.'] },
      },
      page('dev/custom/component-extension', 'An extension', 'Une extension',
        'An extension, a capability first: its declaration, its C++, its binding, its tests.',
        'Une extension, une capability d’abord : sa déclaration, son C++, sa liaison, ses essais.'),
      {
        ...page('dev/custom/component-options', 'Options', 'Les options',
          'The options of a type: schema, kinds, bounds and values as text.',
          'Les options d’un type : schéma, genres, bornes et valeurs en texte.'),
        planned: {
          en: ['The options’ schema; the kinds the test bench knows (option_kind) and the bounds it checks.', 'An option that needs a capability (registry.needs).', 'Values as text (Params: a float that is not finite is the default).'],
          fr: ['Le schéma des options ; les genres que connaît le banc (option_kind) et les bornes qu’il vérifie.', 'Une option qui a besoin d’une capability (registry.needs).', 'Des valeurs en texte (Params : un flottant non fini vaut le défaut).'],
        },
      },
      {
        ...page('dev/custom/component-rules', 'The rules', 'Les règles',
          'The rules every component of the core and of the projects follows.',
          'Les règles que suit chaque composant du socle et des projets.'),
        planned: {
          en: ['English in the code, the comments, the files and the commits.', 'Determinism: the Rng only, no millis(); declared sizes.', 'Platform-free code, the binding in *_esphome.*; flat components; no lambdas in the YAML.'],
          fr: ['L’anglais dans le code, les commentaires, les fichiers et les commits.', 'Le déterminisme : le Rng seulement, pas de millis() ; des tailles déclarées.', 'Du code sans plateforme, la liaison dans *_esphome.* ; des composants à plat ; pas de lambdas dans le YAML.'],
        },
      },
      {
        ...page('dev/custom/component-performance', 'Fast on the ESP32', 'Rapide sur l’ESP32',
          'Making an effect fast on the display’s chip, and measuring it.',
          'Rendre un effet rapide sur la puce de l’afficheur, et le mesurer.'),
        planned: {
          en: [
            'The core’s sheet (components/zilloscope_fx/PERFORMANCE.md), for a reader.',
            'The render budget per step: 8 ms on the Zillominee, under 12 ms on Megazillo, whose panels take 13.7 ms a frame; the PSRAM’s bandwidth.',
            'What costs on the ESP32, what speeds an effect up (hot.h, tables, integers in the inner loop, direct canvas writes); the lava lamp’s worked example.',
            'The measurement in three stages: bench_effects.py on the PC, the bench firmware on a test board, effect_timing and measure_effects.py on the display.',
          ],
          fr: [
            'La fiche du socle (components/zilloscope_fx/PERFORMANCE.md), pour un lecteur.',
            'Le budget de dessin par pas : 8 ms sur la Zillominee, moins de 12 ms sur Megazillo, dont les dalles prennent 13,7 ms par image ; le débit de la PSRAM.',
            'Ce qui coûte sur l’ESP32, ce qui accélère un effet (hot.h, tables, entiers dans la boucle des pixels, écriture directe du canevas) ; l’exemple de la lampe à lave.',
            'La mesure en trois étages : bench_effects.py sur le PC, le firmware de banc sur une carte de test, effect_timing et measure_effects.py sur l’afficheur.',
          ],
        },
      },
      {
        ...page('dev/custom/component-testing', 'Testing', 'Tester',
          'Testing a component: the test bench, the native tests, the mirror, the illustration.',
          'Tester un composant : le banc, les tests natifs, le miroir, l’illustration.'),
        planned: {
          en: ['The simulator’s test bench; the native tests; test:mirror; the illustration.', 'A live effect followed from a snapshot (live_effects_test.cpp, test:mirror live:<effect>).'],
          fr: ['Le banc du simulateur ; les tests natifs ; test:mirror ; l’illustration.', 'Un effet live suivi depuis un instantané (live_effects_test.cpp, test:mirror live:<effet>).'],
        },
      },
    ],
  },
  {
    key: 'tools',
    guide: 'dev',
    title: { en: 'The tools', fr: 'Les outils' },
    pages: [
      {
        ...page('dev/tools/overview', 'Overview', 'Vue d’ensemble',
          'A map of the tools, and every command, run by hand or by the skills.',
          'La carte des outils, et chaque commande, lancée à la main ou par les skills.'),
        planned: {
          en: ['Who calls whom, what each one produces; which skill runs which tool.', 'Every command and its options, in one table.'],
          fr: ['Qui appelle qui, ce que chacun produit ; quel skill lance quel outil.', 'Chaque commande et ses options, dans un tableau.'],
        },
      },
      {
        ...page('dev/tools/toolchain', 'The build tools', 'Les outils de construction',
          'The build tools on the machine or in the repository’s Docker image.',
          'Les outils de construction sur le poste ou dans l’image Docker du dépôt.'),
        planned: {
          en: ['ZS_TOOLCHAIN, local or docker.', 'toolchain.py: build-image, tag, run, shell, version, prune; the image’s tag from its files and the architecture; the image published on ghcr.io by GitHub Actions, downloaded when missing; ESPHome building in build/esphome/.', 'doctor.py: what the machine has.', 'parity.py: the same files built on the machine and in the image.'],
          fr: ['ZS_TOOLCHAIN, local ou docker.', 'toolchain.py : build-image, tag, run, shell, version, prune ; l’étiquette de l’image tirée de ses fichiers et de l’architecture ; l’image publiée sur ghcr.io par GitHub Actions, téléchargée quand elle manque ; ESPHome qui construit dans build/esphome/.', 'doctor.py : ce qu’a la machine.', 'parity.py : les mêmes fichiers construits sur le poste et dans l’image.'],
        },
      },
      {
        ...page('dev/tools/simulator', 'The simulator', 'Le simulateur',
          'simulator.py and npm run dev.',
          'simulator.py et npm run dev.'),
        planned: {
          en: [
            'build, run, stop, restart, status, logs, test; ports and mDNS.',
            'What the network reaches: the pages, the files under web/ but the simulators’ state; the WebSocket /ws for the allowed origins (ZS_SIM_ORIGINS); the native API.',
            'What it keeps in web/simulator/.state/<project>/: the images (.zsi, ZS_WEB_STORAGE, ZS_STORAGE_DIR), the extensions’ declared settings, Home Assistant’s key.',
          ],
          fr: [
            'build, run, stop, restart, status, logs, test ; ports et mDNS.',
            'Ce que le réseau atteint : les pages, les fichiers de web/ sauf l’état des simulateurs ; la WebSocket /ws pour les origines permises (ZS_SIM_ORIGINS) ; l’API native.',
            'Ce qu’il garde dans web/simulator/.state/<projet>/ : les images (.zsi, ZS_WEB_STORAGE, ZS_STORAGE_DIR), les réglages déclarés des extensions, la clé de Home Assistant.',
          ],
        },
      },
      {
        ...page('dev/tools/simulator-page', 'The simulator page', 'La page du simulateur',
          'The simulator’s page: its inputs, test bench, time, E1.31 sources, cards and tests.',
          'La page du simulateur : ses entrées, son banc de test, son heure, ses sources E1.31, ses cartes et ses tests.'),
        planned: {
          en: [
            'The inputs panel; the test bench (types and options, a value out of the schema’s bounds refused); the adjustable time; the built-in E1.31 sources.',
            'The Capabilities card (each capability present or not, and its controls); the Extensions card (the extensions’ entities as Home Assistant sees them).',
            'A link to the display page’s Setup tab; the tests (OTA, offline).',
          ],
          fr: [
            'Le panneau des entrées ; le banc de test (types et options, une valeur hors des bornes du schéma refusée) ; l’heure réglable ; les sources E1.31 intégrées.',
            'La carte Capabilities (chaque capability présente ou non, et ses commandes) ; la carte Extensions (les entités des extensions comme Home Assistant les voit).',
            'Un lien vers l’onglet Setup de la page de l’afficheur ; les tests (OTA, hors ligne).',
          ],
        },
      },
      {
        ...page('dev/tools/config-and-wasm', 'Configuration and WebAssembly', 'Configuration et WebAssembly',
          'From the shared YAML to the generated configuration, then to the WebAssembly builds.',
          'Du YAML partagé à la configuration générée, puis aux constructions WebAssembly.'),
        planned: {
          en: [
            'gen_config.py: zilloscope_config.h and config.json (the entities the simulator announces, the extensions’ among them); --check; the fingerprint and the code digest.',
            'build_wasm.py and npm run firmware: what is compiled for each project; fixed memory.',
          ],
          fr: [
            'gen_config.py : zilloscope_config.h et config.json (les entités qu’annonce le simulateur, dont celles des extensions) ; --check ; l’empreinte et le condensé du code.',
            'build_wasm.py et npm run firmware : ce qui est compilé pour chaque projet ; mémoire fixe.',
          ],
        },
      },
      {
        ...page('dev/tools/web-page', 'The display’s page', 'La page de l’afficheur',
          'Building the page the display serves (web/embed).',
          'Construire la page que sert l’afficheur (web/embed).'),
        planned: {
          en: ['npm run embed: page.html, gzipped into the firmware by zilloscope_web.', 'The mirror module embedded with mirror: true; the page served by the simulator.', 'Trying it against a simulator; its tests.'],
          fr: ['npm run embed : page.html, compressée dans le firmware par zilloscope_web.', 'Le module miroir embarqué avec mirror: true ; la page servie par le simulateur.', 'L’essayer face à un simulateur ; ses tests.'],
        },
      },
      {
        ...page('dev/tools/tests', 'Tests', 'Les tests',
          'Every test of the repository, what it guarantees, and reading a failure.',
          'Chaque test du dépôt, ce qu’il garantit, et lire un échec.'),
        planned: {
          en: [
            'run_tests.py: the tools, the registry, the native tests, the add-on’s Rust tests (then clippy and cargo fmt --check), the web tests and the type check; --strict and CI.',
            'npm run test:mirror; the pixel witnesses (--record-witness after a deliberate change); the late mirror.',
            'The shared vectors: the web channel, the relay and the cards, the E1.31 packets; the tables copied from the core (test_core_tables.py).',
          ],
          fr: [
            'run_tests.py : les outils, le registre, les tests natifs, les tests Rust de l’add-on (puis clippy et cargo fmt --check), les tests web et la vérification des types ; --strict et CI.',
            'npm run test:mirror ; les témoins de pixels (--record-witness après un changement voulu) ; le miroir arrivé en route.',
            'Les vecteurs partagés : le canal web, le relais et les cartes, les paquets E1.31 ; les tables recopiées du socle (test_core_tables.py).',
          ],
        },
      },
      {
        ...page('dev/tools/card', 'The card', 'La carte',
          'Building and copying the card and the mirror modules.',
          'Construire et copier la carte et les modules miroirs.'),
        planned: {
          en: ['npm run card, build_card.py, deploy_card.py.', 'The files that changed, the modules before the card, each one whole; the resource version.'],
          fr: ['npm run card, build_card.py, deploy_card.py.', 'Les fichiers changés, les modules avant la carte, chacun entier ; la version de la ressource.'],
        },
      },
      {
        ...page('dev/tools/cast-addon', 'The Cast add-on', 'L’add-on Cast',
          'Building and installing the add-on, and writing its displays option.',
          'Construire et installer l’add-on, et écrire son option displays.'),
        planned: {
          en: ['build_addon.py and deploy_addon.py: the files that changed, the binaries first, config.yaml last.', 'addon_options.py: the displays option written from the projects’ files, and checked against the add-on’s.'],
          fr: ['build_addon.py et deploy_addon.py : les fichiers changés, les binaires d’abord, config.yaml en dernier.', 'addon_options.py : l’option displays écrite depuis les fichiers des projets, et comparée à celle de l’add-on.'],
        },
      },
      page('dev/tools/integrations', 'The Home Assistant integrations', 'Les intégrations de Home Assistant',
        'deploy_integration.py: the changed files copied to custom_components/; ha_api.py restart and integration: restarting Home Assistant, checking the entries and entities.',
        'deploy_integration.py : les fichiers changés copiés dans custom_components/ ; ha_api.py restart et integration : redémarrer Home Assistant, contrôler les entrées et les entités.'),
      page('dev/tools/new-display', 'A new display', 'Un nouvel afficheur',
        'new_display.py: the skeleton it writes, and the steps that follow.',
        'new_display.py : le squelette qu’il écrit, et les étapes qui suivent.'),
      page('dev/tools/fonts', 'Fonts', 'Les polices',
        'make_font.py: converting a TTF font, or one drawn by hand, into a bitmap font.',
        'make_font.py : convertir une police TTF, ou dessinée à la main, en police bitmap.'),
      {
        ...page('dev/tools/recording', 'Recordings', 'Les enregistrements',
          'Recordings and illustrations in the project’s LED look.',
          'Enregistrements et illustrations au rendu LED du projet.'),
        planned: {
          en: ['record.ts: scenarios in virtual time; make_gif.py.', 'illustrate.ts: the documentation’s illustrations, its list and manifest in zilloscope-docs.'],
          fr: ['record.ts : des scénarios en temps virtuel ; make_gif.py.', 'illustrate.ts : les illustrations de la documentation, leur liste et leur manifeste dans zilloscope-docs.'],
        },
      },
      {
        ...page('dev/tools/stream-and-api', 'Test stream and API', 'Flux de test et API',
          'Sending a test stream, and checking what Home Assistant sees.',
          'Envoyer un flux de test, et contrôler ce que voit Home Assistant.'),
        planned: {
          en: ['stream.ts: a test stream.', 'api_check.py and the reference lists (tests/api-reference/, --write-reference, --reference).', 'pixel-cast, an optional separate tool (cargo install --git).'],
          fr: ['stream.ts : un flux de test.', 'api_check.py et les listes de référence (tests/api-reference/, --write-reference, --reference).', 'pixel-cast, un outil à part, facultatif (cargo install --git).'],
        },
      },
      {
        ...page('dev/tools/docs-tools', 'The documentation’s tools', 'Les outils de la documentation',
          'The tools of this documentation: its table, its two languages, its illustrations.',
          'Les outils de cette documentation : sa table, ses deux langues, ses illustrations.'),
        planned: {
          en: ['toc.ts and the pages under construction.', 'The language check: npm test, npm run languages:accept.', 'The illustrations: their map, npm run illustrations:check, npm run illustrate in the SDK.'],
          fr: ['toc.ts et les pages en construction.', 'Le contrôle des langues : npm test, npm run languages:accept.', 'Les illustrations : leur carte, npm run illustrations:check, npm run illustrate dans le SDK.'],
        },
      },
    ],
  },
  {
    key: 'build',
    guide: 'dev',
    title: { en: 'Build a display', fr: 'Construire un afficheur' },
    pages: [
      {
        ...page('dev/build/hardware', 'Hardware', 'Le matériel',
          'Choosing the LEDs, the board (the recommended ones: one for HUB75 panels, one for addressable LEDs) and the power supply.',
          'Choisir les LED, la carte (les cartes conseillées : une pour les dalles HUB75, une pour les LED adressables) et l’alimentation.'),
        planned: {
          en: [
            'Serpentine WS2812 strips and their rotation; HUB75 panels (see The HUB75 output).',
            'The recommended boards: the Waveshare ESP32-S3-RGB-Matrix for HUB75 panels, the Waveshare ESP32-S3-RS485-WLED for addressable LEDs (its pins, GPIO6, 8 A), the XIAO ESP32S3 Sense as a compact variant.',
            'ESP32 with or without PSRAM: with psram:, the core puts its frames and the larger effects there by itself (blocks of 16 KB and more).',
            'Power: max_brightness, full_white_watts, power_gamma, max_watts, and the estimate of the power drawn.',
          ],
          fr: [
            'Les bandes WS2812 en serpentin et leur rotation ; les dalles HUB75 (voir La sortie HUB75).',
            'Les cartes conseillées : la Waveshare ESP32-S3-RGB-Matrix pour les dalles HUB75, la Waveshare ESP32-S3-RS485-WLED pour les LED adressables (ses broches, GPIO6, 8 A), la XIAO ESP32S3 Sense en variante compacte.',
            'ESP32 avec ou sans PSRAM : avec psram:, le socle y place de lui-même ses images et les gros effets (les blocs de 16 Ko et plus).',
            'L’alimentation : max_brightness, full_white_watts, power_gamma, max_watts, et l’estimation de la consommation.',
          ],
        },
      },
      {
        ...page('dev/build/hub75', 'The HUB75 output', 'La sortie HUB75',
          'Driving HUB75 panels at 30 frames a second, as Megazillo does.',
          'Piloter des dalles HUB75 à 30 images par seconde, comme Megazillo.'),
        planned: {
          en: [
            'ESPHome’s hub75 and esp-hub75 0.4.2, its framebuffers in octal PSRAM at 80 MHz.',
            'The whole-frame drawing of esp-hub75 0.4.2 (from Megazillo’s fork, merged upstream): a whole frame drawn in 13.7 ms at the 16 MHz HUB75 clock.',
            'The clock and its limits; the chain of panels in a serpentine; the effect budget left.',
          ],
          fr: [
            'Le hub75 d’ESPHome et esp-hub75 0.4.2, ses tampons d’image en PSRAM octale à 80 MHz.',
            'Le dessin des images entières d’esp-hub75 0.4.2 (venu du fork de Megazillo, fusionné en amont) : une image entière dessinée en 13,7 ms à l’horloge HUB75 de 16 MHz.',
            'L’horloge et ses limites ; la chaîne de dalles en serpentin ; le budget laissé aux effets.',
          ],
        },
      },
      {
        ...page('dev/build/yaml-layout', 'The YAML files', 'Les fichiers YAML',
          'The shared YAML and the hardware YAML.',
          'Le YAML partagé et le YAML du matériel.'),
        planned: {
          en: ['The shared YAML: what the simulator and the card see.', 'The hardware YAML: the device only; external_components.', 'The capabilities’ bindings (zilloscope_<capability>, an ordinary ESPHome component each).'],
          fr: ['Le YAML partagé : ce que voient le simulateur et la carte.', 'Le YAML du matériel : l’appareil seul ; external_components.', 'Les liaisons des capabilities (zilloscope_<capability>, un composant ESPHome ordinaire chacune).'],
        },
      },
      {
        ...page('dev/build/compile-and-flash', 'Compile and flash', 'Compiler et flasher',
          'Compiling, the first flash over USB, and updates over the network.',
          'Compiler, le premier flash par USB, et les mises à jour par le réseau.'),
        planned: {
          en: ['tools/toolchain.py run esphome compile <yaml>.', 'The first flash over USB, and again for a new partition table.', 'OTA and its screen; the card’s module to copy afterwards.'],
          fr: ['tools/toolchain.py run esphome compile <yaml>.', 'Le premier flash par USB, et de nouveau pour une nouvelle table des partitions.', 'L’OTA et son écran ; le module de la carte à recopier ensuite.'],
        },
      },
    ],
  },
  {
    key: 'reference',
    guide: 'dev',
    title: { en: 'Reference', fr: 'Référence' },
    pages: [
      {
        ...page('dev/reference/yaml', 'YAML options', 'Les options YAML',
          'Every YAML option, by component.',
          'Toutes les options YAML, par composant.'),
        planned: {
          en: ['Written by hand for now.', 'The core (zilloscope:), the modes, the effects, the web page, paint, the capabilities and their bindings.'],
          fr: ['Écrite à la main pour l’instant.', 'Le socle (zilloscope:), les modes, les effets, la page web, paint, les capabilities et leurs liaisons.'],
        },
      },
      page('dev/reference/types', 'Types', 'Les types',
        'What a type is (an effect, a screen, a view), and where each project’s are described.',
        'Ce qu’est un type (un effet, un écran, une vue), et où sont décrits ceux de chaque projet.'),
      page('dev/reference/display-state', 'Display state', 'L’état d’affichage',
        'The format of the display state, 2;….',
        'Le format de l’état d’affichage, 2;….'),
      page('dev/reference/simulator-api', 'Simulator API', 'L’API du simulateur',
        'The WebSocket messages of the simulator’s page and server, a live effect’s among them.',
        'Les messages WebSocket de la page et du serveur du simulateur, dont ceux d’un effet live.'),
      {
        ...page('dev/reference/generated-files', 'Generated files', 'Les fichiers générés',
          'The files generated from the YAML and from the web channel’s description.',
          'Les fichiers générés depuis le YAML et depuis la description du canal web.'),
        planned: {
          en: [
            'zilloscope_config.h and config.json.',
            'The web channel’s numbers, from components/zilloscope_web/protocol.json by gen_protocol.py: protocol_types.h (the device), web/common/protocol.ts (the page, the simulator), addon/relay/src/protocol.rs (the relay); the ranges the display’s HELLO gives.',
          ],
          fr: [
            'zilloscope_config.h et config.json.',
            'Les numéros du canal web, depuis components/zilloscope_web/protocol.json par gen_protocol.py : protocol_types.h (l’appareil), web/common/protocol.ts (la page, le simulateur), addon/relay/src/protocol.rs (le relais) ; les plages que donne le HELLO de l’afficheur.',
          ],
        },
      },
    ],
  },
  {
    key: 'appendix',
    guide: 'dev',
    title: { en: 'Appendix', fr: 'Annexes' },
    pages: [
      page('dev/appendix/versions', 'Versions', 'Versions',
        'The versions of the tools that are validated, and the changes by version of the core.',
        'Les versions des outils validées, et les changements par version du socle.'),
      {
        ...page('dev/appendix/upstream', 'Upstream', 'Ce qui vient d’ailleurs',
          'What the core takes from other projects, and what it gives back.',
          'Ce que le socle prend à d’autres projets, et ce qu’il leur rend.'),
        planned: {
          en: ['ESPHome: the E1.31 priorities, merged on 2026-11-27.', 'esp-hub75: Megazillo’s fork with a fast whole-frame drawing, and its pull request to come.'],
          fr: ['ESPHome : les priorités E1.31, fusionnées le 2026-11-27.', 'esp-hub75 : le fork de Megazillo, avec le dessin rapide d’une image entière, et sa pull request à venir.'],
        },
      },
    ],
  },
];

/* Every page of the table, with its section */
export function allPages(): { page: TocPage; section: TocSection; group?: Text }[] {
  return TOC.flatMap((section) => [
    ...(section.pages ?? []).map((page) => ({ page, section })),
    ...(section.groups ?? []).flatMap((group) => group.pages.map((page) => ({ page, section, group: group.title }))),
  ]);
}
