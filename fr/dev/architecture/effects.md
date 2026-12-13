# Les effets

Un effet est un type du mode `effects`, créé par le registre depuis son nom et ses options. Il dessine sur **son
propre canevas**, en entier, à chaque pas, et son état ne dépend que de (graine, nom de l’effet, pas de départ) : un
miroir arrivé en route peut le rejouer.

## La classe

```cpp
class Effect {
 public:
  virtual const char *type() const = 0;
  virtual void start(Canvas &canvas, Rng &rng) {}
  virtual void render(Canvas &canvas, uint64_t now_ms, uint32_t dt_ms, Rng &rng) {}
  virtual void draw_step(Canvas &canvas, const EffectContext &ctx);   // par défaut : render()
  virtual EffectCapabilities capabilities() const { return {}; }
  // effet live
  virtual bool saves_state() const { return false; }
  virtual void save_state(ByteWriter &out) const {}
  virtual bool load_state(ByteReader &in) { return false; }
  virtual void render_unavailable(Canvas &canvas, const EffectContext &ctx, CapabilityMask missing);
};
```

| Méthode | Rôle |
|---|---|
| `start(canvas, rng)` | une fois, au départ : tirer la graine, construire les tables |
| `render(canvas, now_ms, dt_ms, rng)` | dessiner un pas ; `now_ms` depuis le départ de l’effet, un multiple de 33 ms |
| `draw_step(canvas, ctx)` | dessiner un pas, pour un effet qui se sert de capabilities |

Les effets sont **réglés sur le temps** : leur vitesse ne dépend pas du nombre d’images par seconde.

## Un effet qui se sert de capabilities

Un effet qui utilise des capabilities le dit dans `capabilities()`, comme dans sa déclaration Python
(`register_effect(…, extensions=)`), et dessine par `draw_step`. Son `EffectContext` donne les capabilities présentes
à ce pas et leurs valeurs (`Sensed`) :

| `EffectCapabilities` | Sens |
|---|---|
| `required` | sans l’une d’elles, l’effet montre l’**écran d’indisponibilité** (`render_unavailable`) : **NO**, puis le nom de ce qui manque |
| `optional` | il tourne sans elles, moins ce qui en dépend |
| `live` | celles dont il dessine les valeurs : les miroirs ne les reçoivent pas sans le canal live |

Le contrôleur **redémarre** l’effet au pas où une de ses capabilities apparaît ou disparaît : son état ne dépend
jamais du moment où elle a changé, et un miroir le rejoue depuis ce pas.

## Un effet live

Un effet **live** dessine ce que capte l’afficheur (les billes de `marbles`, sur Megazillo, roulent selon
l’inclinaison) et garde un état qu’un miroir ne peut pas calculer. S’il sait écrire cet état et le relire (`saves_state`,
`save_state`, `load_state`, `live_state.h`), un miroir le suit quand même : il charge un instantané pris par l’appareil
à un pas, puis rejoue les pas suivants avec les valeurs captées. Sans cela, les miroirs montrent une image d’attente.
Le détail : [Les effets live dans les miroirs](/fr/dev/architecture/live-effects).

## Les règles

- le temps donné, jamais une horloge à soi ;
- le hasard du `Rng` reçu, seulement, un tirage par instruction (l’ordre des arguments d’un appel est libre) ;
- une mémoire de moins d’une minute ;
- les sinus du kit, pas ceux de la bibliothèque.

Pourquoi : [Pas et déterminisme](/fr/dev/architecture/steps-and-determinism). Et vite : chaque effet a un budget de
dessin par pas ([Rapide sur l’ESP32](/fr/dev/custom/component-performance)).

## Où ils vivent

Les effets sont dessinés pour une taille : ils vont dans les projets
(`projects/<nom>/esphome/components/<nom>_effects/`), une paire `<type>.cpp` / `<type>.h` et une fonction
`register_<type>` chacun. L’appareil ne compile que ceux que son YAML nomme.

L’écrire : [Un effet, pas à pas](/fr/dev/custom/component-effect).
