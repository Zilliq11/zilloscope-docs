# FAQ

## Is Home Assistant needed?

Almost always. The display takes its time from Home Assistant: without it, it stays on its waiting screen. Home
Assistant also brings the weather, the automations' notifications and the card. Only a display with a
[backed-up clock](../capabilities/rtc) starts at the right time without it; its [web page](../web/overview) then
drives it: modes, effects, brightness, drawing, a notification sent by hand. See
[Adding the device](../home-assistant/device).

## Is the Zilloscope Cast add-on required?

No. It casts videos and pictures by DLNA, shows in the card the pixel streams, the `paint` mode's drawing and the
live effects, and keeps an image gallery for the display's page. A display works without it. See [The Cast add-on](../home-assistant/cast-addon).

## Does the add-on run on a Raspberry Pi?

Yes, on a 64-bit one: the add-on exists for **amd64** processors (a PC, a virtual machine) and **aarch64** ones (a
Raspberry Pi 4 or 5 with Home Assistant OS, Home Assistant Green or Yellow). The aarch64 version is built and tested
on ARM machines, but not tried yet on a real Raspberry Pi. 32-bit systems are not supported. The display, the card and
the automations work with any Home Assistant.

## Do the frames go over the network for the card?

No. The card computes the display's frames by itself, from its state published in Home Assistant: it shows exactly
the same pixels, without carrying them. Only what it cannot compute goes through the relay: the pixel streams, which
come from outside, the `paint` mode's drawing, and the values a live effect senses. See
[The card](../home-assistant/card).

## Why do my accents disappear in a notification?

The display draws letters without accents: accents are removed (`É` becomes `E`). The degree sign `°` is kept;
typographic quotes, dashes and no-break spaces become their plain forms (a narrow space, half a space); an emoji or a letter of another alphabet
becomes `?`. See [Notifications](../home-assistant/notifications).

## How many notifications can wait?

Sixteen. They go one by one; beyond that, the oldest waiting is dropped.

## Does the display make sound?

With a speaker, yes (Megazillo has one): [a sound for the notifications](../capabilities/speaker), and
[a media player](../home-assistant/media-player) of Home Assistant, for music, announcements and text-to-speech. A
video or a song cast by DLNA through the add-on still only shows its frames, or the song's cover.

## Can I speak to the display?

With a microphone and a speaker, yes: it becomes a voice satellite of Home Assistant. The assistant is not in
Megazillo's firmware, but a few lines of YAML add it. See [The voice assistant](../home-assistant/voice-assistant).

## Where are my drawings kept?

Where you save them, from the **Images** drawer of the Paint tab: in your browser, on the display (its flash, or its
microSD card) or in the add-on's gallery. The last two are seen from every browser. The drawing in progress is lost
when the display restarts. See [Drawing](../web/paint#keeping-images).

## With the screen off, does the display keep running?

Yes. **Display** turns off the screen, not the display: it keeps its mode and its time, and starts again on the
current frame when the screen comes back on.

## Can I try without a display?

Yes, with the simulator: the display reproduced on a PC, which Home Assistant sees as a real device. See
[The simulator in Home Assistant](/dev/start/simulator-in-ha) in the developer guide.

## Can I build my own display?

Yes. The developer guide explains how to create a project for another LED matrix, and
[Add your project](../projects/add-your-project) how to have it listed here.
