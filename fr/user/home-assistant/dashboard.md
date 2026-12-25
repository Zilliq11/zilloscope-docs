# Le tableau de bord

Un tableau de bord rassemble la carte de l’afficheur et ses commandes : l’écran et la luminosité, une notification
à envoyer, les modes et les effets. Cette page en donne un complet pour Megazillo, à coller tel quel puis à
adapter.

## Le tableau de Megazillo

Il tient en une vue à sections :

| Section | Contenu |
|---|---|
| en haut, sur toute la largeur | la carte de l’afficheur, centrée |
| Megazillo | l’interrupteur de l’afficheur, la luminosité ; le type et le texte d’une notification, le bouton d’envoi |
| Modes | le mode courant, le précédent et le suivant, un bouton par mode ; le flux E1.31 : le garder ou le quitter |
| Effets | l’effet courant, le précédent et le suivant, un bouton par effet |

![Le tableau de bord de Megazillo dans Home Assistant](/media/home-assistant/dashboard-fr.webp)

Pour l’installer :

1. **Paramètres → Tableaux de bord → Ajouter un tableau de bord**, en partant d’un tableau vide.
2. Ouvrez-le, puis **⋮ → Modifier le tableau de bord → ⋮ → Éditeur de configuration**.
3. Remplacez tout le contenu par ce YAML, puis enregistrez.

::: details Le YAML du tableau (1686 lignes)

```yaml
title: Megazillo
views:
  - title: Megazillo
    path: megazillo
    type: sections
    max_columns: 3
    sections:
      - type: grid
        column_span: 3
        cards:
          - type: markdown
            content: ' '
            text_only: true
            grid_options:
              columns: 9
              rows: 1
          - type: custom:zilloscope-card
            device: Megazillo
            frame: false
            grid_options:
              columns: 18
      - type: grid
        cards:
          - type: heading
            heading: Megazillo
            icon: mdi:led-strip-variant
          - type: entities
            show_header_toggle: false
            grid_options:
              columns: full
            entities:
              - entity: switch.megazillo_display
                name: Afficheur
              - entity: number.megazillo_brightness
                name: Luminosité
              - type: weblink
                name: Page web
                url: http://megazillo.local/
                icon: mdi:web
                new_tab: true
          - type: heading
            heading: Notification
            icon: mdi:message-text-outline
          - type: entities
            grid_options:
              columns: 9
              rows: 3
            entities:
              - entity: select.megazillo_notification_type
                name: Type
              - entity: text.megazillo_notification_text
                name: Texte
          - type: button
            entity: button.megazillo_send_notification
            name: Envoyer
            icon: mdi:send
            show_state: false
            tap_action:
              action: perform-action
              perform_action: button.press
              target:
                entity_id: button.megazillo_send_notification
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 3
      - type: grid
        cards:
          - type: heading
            heading: Modes
            icon: mdi:view-carousel
          - type: tile
            entity: sensor.megazillo_current_display_mode
            name: Mode
            icon: mdi:view-carousel
            tap_action:
              action: none
            icon_tap_action:
              action: none
            grid_options:
              columns: 8
              rows: 1
          - type: button
            icon: mdi:skip-previous
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_mode_prev
            hold_action:
              action: none
            grid_options:
              columns: 2
              rows: 1
            show_name: false
          - type: button
            icon: mdi:skip-next
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_mode_next
            hold_action:
              action: none
            grid_options:
              columns: 2
              rows: 1
            show_name: false
          - type: button
            icon: mdi:clock-outline
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_mode
              data:
                name: clock
            hold_action:
              action: none
            grid_options:
              columns: 4
              rows: 2
            name: Horloge
          - type: button
            icon: mdi:weather-partly-cloudy
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_mode
              data:
                name: weather
            hold_action:
              action: none
            grid_options:
              columns: 4
              rows: 2
            name: Météo
          - type: button
            icon: mdi:auto-fix
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_mode
              data:
                name: effects
            hold_action:
              action: none
            grid_options:
              columns: 4
              rows: 2
            name: Effets
          - type: heading
            heading: Stream E1.31
            icon: mdi:play-network
          - type: button
            icon: mdi:play-network
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_stream
            hold_action:
              action: none
            grid_options:
              columns: 6
              rows: 2
            name: Démarrer
          - type: button
            icon: mdi:stop-circle-outline
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_stop_stream
            hold_action:
              action: none
            grid_options:
              columns: 6
              rows: 2
            name: Arrêter
      - type: grid
        cards:
          - type: heading
            heading: Effets
            icon: mdi:auto-fix
          - type: tile
            entity: sensor.megazillo_current_display_effect
            name: Effet
            icon: mdi:auto-fix
            tap_action:
              action: none
            icon_tap_action:
              action: none
            grid_options:
              columns: 8
              rows: 1
          - type: button
            icon: mdi:skip-previous
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_previous_effect
            hold_action:
              action: none
            grid_options:
              columns: 2
              rows: 1
            show_name: false
          - type: button
            icon: mdi:skip-next
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_next_effect
            hold_action:
              action: none
            grid_options:
              columns: 2
              rows: 1
            show_name: false
          - type: button
            icon: mdi:fire
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: fire
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: fire
          - type: button
            icon: mdi:chart-bubble
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: bubbles
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: bubbles
          - type: button
            icon: mdi:fish
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: aquarium
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: aquarium
          - type: button
            icon: mdi:jellyfish
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: aquarium_full
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: aquarium_full
          - type: button
            icon: mdi:snowflake
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: snow
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: snow
          - type: button
            icon: mdi:snowflake-variant
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: crystals
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: crystals
          - type: button
            icon: mdi:matrix
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: matrix
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: matrix
          - type: button
            icon: mdi:view-column
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: matrix_origin
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: matrix_origin
          - type: button
            icon: mdi:pine-tree
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: trees
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: trees
          - type: button
            icon: mdi:alien
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: aliens
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: aliens
          - type: button
            icon: mdi:weather-night
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: aurora
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: aurora
          - type: button
            icon: mdi:rocket-launch
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: warp
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: warp
          - type: button
            icon: mdi:star-shooting
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: hyperspace
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: hyperspace
          - type: button
            icon: mdi:tunnel
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: warp_tunnel
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: warp_tunnel
          - type: button
            icon: mdi:looks
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: warp_rainbow
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: warp_rainbow
          - type: button
            icon: mdi:checkerboard
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: warp_ludicrous
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: warp_ludicrous
          - type: button
            icon: mdi:weather-sunset
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: sunset
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: sunset
          - type: button
            icon: mdi:weather-sunset-down
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: sunset_cycle
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: sunset_cycle
          - type: button
            icon: mdi:city
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: sunset_city
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: sunset_city
          - type: button
            icon: mdi:waves
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: sunset_sea
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: sunset_sea
          - type: button
            icon: mdi:weather-night
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: sunset_all
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: sunset_all
          - type: button
            icon: mdi:blur
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: plasma
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: plasma
          - type: button
            icon: mdi:lava-lamp
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: plasma_lava
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: plasma_lava
          - type: button
            icon: mdi:sine-wave
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: plasma_neon
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: plasma_neon
          - type: button
            icon: mdi:fire-circle
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: fire_fine
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: fire_fine
          - type: button
            icon: mdi:campfire
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: fire_coarse
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: fire_coarse
          - type: button
            icon: mdi:billiards
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: marbles
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: marbles
          - type: button
            icon: mdi:wall
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: bricks
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: bricks
          - type: button
            icon: mdi:table-tennis
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: bricks_duel
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: bricks_duel
          - type: button
            icon: mdi:puzzle
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: bricks_pictures
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: bricks_pictures
          - type: button
            icon: mdi:bacteria
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: life
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: life
          - type: button
            icon: mdi:flower
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: life_mandala
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: life_mandala
          - type: button
            icon: mdi:grid
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: life_machines
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: life_machines
          - type: button
            icon: mdi:gamepad-variant
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: plumber
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: plumber
          - type: button
            icon: mdi:rocket-launch
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: meteors
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: meteors
          - type: button
            icon: mdi:grid-large
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: meteors_neon
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: meteors_neon
          - type: button
            icon: mdi:meteor
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: meteors_relief
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: meteors_relief
          - type: button
            icon: mdi:radar
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: meteors_deep
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: meteors_deep
          - type: button
            icon: mdi:rocket
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: shooter
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: shooter
          - type: button
            icon: mdi:weather-sunset-up
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: shooter_shadows
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: shooter_shadows
          - type: button
            icon: mdi:train
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: train
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: train
          - type: button
            icon: mdi:smoke
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: train_steam
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: train_steam
          - type: button
            icon: mdi:train-variant
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: train_bullet
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: train_bullet
          - type: button
            icon: mdi:train-car-container
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: train_freight
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: train_freight
          - type: button
            icon: mdi:weather-night
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: train_night
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: train_night
          - type: button
            icon: mdi:cactus
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: train_frontier
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: train_frontier
          - type: button
            icon: mdi:city-variant
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: train_metro
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: train_metro
          - type: button
            icon: mdi:bomb
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: bombers
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: bombers
          - type: button
            icon: mdi:flashlight
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: bombers_dark
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: bombers_dark
          - type: button
            icon: mdi:television-classic
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: screensavers
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: screensavers
          - type: button
            icon: mdi:ferris-wheel
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: marble_run
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: marble_run
          - type: button
            icon: mdi:led-strip-variant
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: marble_run_neon
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: marble_run_neon
          - type: button
            icon: mdi:magnify-plus-outline
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: marble_run_close_up
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: marble_run_close_up
          - type: button
            icon: mdi:firework
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: fireworks
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: fireworks
          - type: button
            icon: mdi:party-popper
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: fireworks_new_year
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: fireworks_new_year
          - type: button
            icon: mdi:creation
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: fireworks_close_up
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: fireworks_close_up
          - type: button
            icon: mdi:car-convertible
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: racer
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: racer
          - type: button
            icon: mdi:motorbike
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: racer_motorbike
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: racer_motorbike
          - type: button
            icon: mdi:flag-checkered
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: racer_formula
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: racer_formula
          - type: button
            icon: mdi:gold
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: gold_runner
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: gold_runner
          - type: button
            icon: mdi:run-fast
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: gold_runner_close_up
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: gold_runner_close_up
          - type: button
            icon: mdi:controller-classic
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: gold_runner_retro
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: gold_runner_retro
          - type: button
            icon: mdi:motorbike-electric
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: lightbikes
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: lightbikes
          - type: button
            icon: mdi:stadium-variant
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: lightbikes_arena
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: lightbikes_arena
          - type: button
            icon: mdi:road-variant
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: lightbikes_behind
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: lightbikes_behind
          - type: button
            icon: mdi:rabbit
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: speedster
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: speedster
          - type: button
            icon: mdi:rabbit-variant
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: speedster_course
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: speedster_course
          - type: button
            icon: mdi:pipe
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: speedster_pipe
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: speedster_pipe
          - type: button
            icon: mdi:toy-brick
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: blocks
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: blocks
          - type: button
            icon: mdi:emoticon-devil
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: demons
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: demons
          - type: button
            icon: mdi:go-kart
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: tiny_racers
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: tiny_racers
          - type: button
            icon: mdi:cookie
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: muncher
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: muncher
          - type: button
            icon: mdi:cookie-outline
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: muncher_retro
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: muncher_retro
          - type: button
            icon: mdi:bullseye-arrow
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: artillery
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: artillery
          - type: button
            icon: mdi:bullseye
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: artillery_close_up
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: artillery_close_up
          - type: button
            icon: mdi:duck
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: crossing
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: crossing
          - type: button
            icon: mdi:treasure-chest
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: dungeon
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: dungeon
          - type: button
            icon: mdi:weather-lightning-rainy
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: storm
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: storm
          - type: button
            icon: mdi:gauge
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: vu_meter
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: vu_meter
          - type: button
            icon: mdi:cassette
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: vu_meter_cassette
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: vu_meter_cassette
          - type: button
            icon: mdi:desktop-classic
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: demo
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: demo
          - type: button
            icon: mdi:desktop-tower-monitor
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: demo_pc
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: demo_pc
          - type: button
            icon: mdi:pickaxe
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: rescue
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: rescue
          - type: button
            icon: mdi:spa
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: koi
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: koi
          - type: button
            icon: mdi:orbit
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: orrery
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: orrery
          - type: button
            icon: mdi:earth
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: orrery_orbit
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: orrery_orbit
          - type: button
            icon: mdi:car-sports
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: getaway
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: getaway
          - type: button
            icon: mdi:police-badge
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: getaway_night
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: getaway_night
          - type: button
            icon: mdi:helicopter
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: getaway_dynamic
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: getaway_dynamic
          - type: button
            icon: mdi:guitar-electric
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: fretboard
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: fretboard
          - type: button
            icon: mdi:guitar-pick
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: fretboard_horizontal
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: fretboard_horizontal
          - type: button
            icon: mdi:nuke
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: war_room
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: war_room
          - type: button
            icon: mdi:rocket-launch
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: war_room_cinema
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: war_room_cinema
          - type: button
            icon: mdi:filmstrip
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: war_room_archive
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: war_room_archive
          - type: button
            icon: mdi:feather
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: ducks
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: ducks
          - type: button
            icon: mdi:bathtub
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: ducks_bath
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: ducks_bath
          - type: button
            icon: mdi:dance-ballroom
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: ducks_dance
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: ducks_dance
          - type: button
            icon: mdi:bird
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: ducks_squadron
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: ducks_squadron
          - type: button
            icon: mdi:palette
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: ducks_popart
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: ducks_popart
          - type: button
            icon: mdi:image-filter-hdr
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: llamas
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: llamas
          - type: button
            icon: mdi:sheep
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: llamas_wool
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: llamas_wool
          - type: button
            icon: mdi:rug
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: llamas_weaving
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: llamas_weaving
          - type: button
            icon: mdi:beach
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: beach
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: beach
          - type: button
            icon: mdi:umbrella-beach
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: beach_sky
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: beach_sky
          - type: button
            icon: mdi:waves
            show_state: false
            tap_action:
              action: perform-action
              perform_action: esphome.megazillo_start_effect
              data:
                name: beach_waterline
            hold_action:
              action: none
            grid_options:
              columns: 3
              rows: 2
            name: beach_waterline
```

:::

## L’adapter

| Pour… | Changez… |
|---|---|
| un autre afficheur | `device:` de la carte, le préfixe des entités (`megazillo_`) et celui des services (`esphome.megazillo_`) : voir [Ajouter l’appareil](./device) |
| d’autres effets | un bouton par effet, avec son nom dans `data: name:` ; ceux de Megazillo : [Les effets de Megazillo](../projects/megazillo-effects) |
| voir les flux de pixels | l’option `relay:` de la carte : voir [La carte](./card#les-flux-de-pixels) |
| la place de la carte | sa largeur (`grid_options: columns: 18`, sur 36) ; la carte vide qui la précède la centre |
| l’allure des LED | l’option `led:` de la carte |

Les boutons appellent les services de l’afficheur ; le même appel marche dans une automatisation. Voir
[Les services](./services).

::: tip Le tableau des projets
Ce tableau vient du script `projects/megazillo/home-assistant/dashboard.py` du dépôt. Chaque projet a le sien, qui
écrit le tableau de bord de son simulateur, pendant le développement, en anglais ou en français (`--lang`, ou la clé
`ZS_LANG` du `.env`) : voir le [guide développeur](/fr/dev/start/overview). Les identifiants de ses entités sont faits
des noms que leur donne le YAML de l’afficheur, ses effets et ses modes viennent du même fichier : renommés là,
renommés dans le tableau écrit de nouveau.
:::
