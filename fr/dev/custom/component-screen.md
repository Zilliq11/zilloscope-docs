# Un écran

Les écrans sont ce que l’afficheur montre hors des modes : le démarrage, l’attente de l’heure, une notification, une
mise à jour, le flux, l’absence de l’appareil. Chaque projet les apporte **tous**, dessinés pour sa taille : le socle
n’en a aucun, et une configuration à qui il en manque un est refusée. Le principe et la liste des emplacements :
[Écrans, modes et vues](/fr/dev/architecture/screens-modes-views).

Les écrans d’un projet vivent dans son composant `<projet>_screens`. Ceux de Megazillo
(`projects/megazillo/esphome/components/megazillo_screens/`) servent d’exemple ; `tools/new_display.py` en écrit des
provisoires pour un nouveau projet.

## Avec l’agent

```text
Un écran de démarrage animé pour la Zillominee.
Une notification qui défile pour hallway.
```

L’agent écrit ce que décrit cette page : [Un mode, une vue, un écran](/fr/dev/agent/modes-and-screens). Pour un
nouveau projet, le skill `new-display` remplace les écrans provisoires ([Créer un afficheur](/fr/dev/agent/new-display)).

## Un écran d’emplacement

La classe dérive de `zilloscope::Screen` (`components/zilloscope/screen.h`) :

```cpp
class Screen {
 public:
  virtual void start(Canvas &canvas, Rng &rng) {}
  virtual void render(Canvas &canvas, const ScreenContext &ctx) = 0;
  virtual uint32_t duration_ms() const { return 0; }  // splash only
};
```

| Membre de `ScreenContext` | Contenu |
|---|---|
| `elapsed_ms` | `splash`, `waiting` : depuis le début de l’écran ; les autres : le temps du pas |
| `clock` | l’heure du jour |
| `rng` | le générateur (voir plus bas) |
| `status` | `waiting` : `STARTING` ou `SYNCING TIME` ; `offline` : `SINCE 14:32` ou vide ; `ota` : vide, `DONE` ou `ERROR` |
| `progress` | `ota` : de 0 à 1 |

**Ce qui peut garder un état.** L’écran de démarrage et l’écran d’attente sont recréés à leur pas de départ, avec un
générateur tiré de (graine, emplacement, pas de départ) : ils peuvent garder un état (le titre qui tombe, le radar),
un miroir les rejoue. Les autres sont créés une fois, ne gardent rien d’un pas à l’autre, et reçoivent un générateur
tiré de (graine, emplacement, pas).

**La durée du démarrage.** `duration_ms()` de l’écran `splash` dit combien de temps il dure (5,6 s pour Megazillo) :
c’est l’écran qui le décide, pour que l’appareil et chaque miroir le finissent au même pas.

## Un écran de notification

Il dérive de `zilloscope::NotificationScreen`, reçoit la notification, et dit quand elle est finie :

```cpp
bool NotificationScreen::render(Canvas &canvas, const Notification &notification, const ScreenContext &ctx) {
  canvas.clear();
  // a label band by type: INFO, WARNING, ALERT (hazard stripes); none for "text"
  // the text, centred if it fits, else scrolling once
  // ...
  return running;  // false once it is over
}
```

| Champ de `Notification` | Contenu |
|---|---|
| `type` | `0` info, `1` warning, `2` alert, `4` text |
| `text` | le texte, en UTF-8 |
| `timeout_ms` | la durée demandée ; 0 : un défilement complet, ou 4 s si le texte tient |

`ctx.elapsed_ms` compte depuis le début de la notification. L’écran décide lui-même de sa fin, d’après le texte et la
durée : il renvoie `false`, et le mode revient au pas suivant.

## L’enregistrement

En C++, une fonction du composant ajoute tous ses écrans :

```cpp
void megazillo_screens_register(Registry &registry) {
  auto &screens = registry.screens();
  screens.add<SplashScreen>("megazillo_splash");
  // waiting, ota, stream_waiting, stream_remote, offline...
  registry.notifications().add<NotificationScreen>("megazillo_notification");
}
```

En Python, une déclaration par écran, avec l’emplacement qu’il peut remplir :

```python
_SIZE = registry.exactly(192, 64)

for _slot in ("splash", "waiting", "ota", "stream_waiting", "stream_remote", "offline"):
    registry.register_screen(f"megazillo_{_slot}", _REGISTER, sizes=_SIZE, slots=(_slot,))
registry.register_notification("megazillo_notification", _REGISTER, sizes=_SIZE)
```

`slots=` réserve un écran à certains emplacements (sans lui, il va partout). Un écran peut avoir des options
(`schema=`), comme un effet : le style des notifications de la Zillominee (`banner`, `icon`, `big`).

## Dans le YAML

```yaml
zilloscope:
  screens:
    splash: megazillo_splash
    waiting: megazillo_waiting
    notification: megazillo_notification
    ota: megazillo_ota
    stream_waiting: megazillo_stream_waiting
    stream_remote: megazillo_stream_remote
    offline: megazillo_offline
```

Un écran avec des options s’écrit `{ type: ..., option: valeur }`.

## L’essayer

Le banc du simulateur redéfinit un écran par son emplacement, avec ses options. La carte **Tests** de sa page joue les
états qui les montrent : `restart` (le démarrage), `restart without time` (l’attente), `OTA ok` et `OTA error`,
`offline`, `hide the relayed frames` (`stream_remote`) ; une notification s’envoie depuis Home Assistant ou le banc.
Ensuite : [Tester](/fr/dev/custom/component-testing).
