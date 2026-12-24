# The Zilloscope Flights integration

Zilloscope Flights is a Home Assistant integration that follows the aircraft flying around the home. It reads them
from public ADS-B networks, or from your own receiver. It is useful without a display: it gives the number of
aircraft, the closest one, the ten closest and a tracker per aircraft. For the displays, it also publishes everything
their [`flights` mode](/user/customize/modes#flights) needs, in a single text.

It lives in the repository, in `integrations/zilloscope-flights/`. It is a fork of
[ADSB Nearby Aircraft](https://github.com/matthewgall/homeassistant-nearbyaircraft) by Matthew Gall (MIT).

## What it gives on a display

Here is Megazillo with an invented sky of fourteen aircraft, within 40 km of the home:

![Megazillo's flights mode, a busy sky: the radar on the left, the cards of three aircraft in turn on the right](/media/megazillo/views/flights-nearby.webp)

- **On the radar**, each aircraft moves along its track, in the colour of its altitude. The one whose card is shown is
  ringed.
- **`SOL214`**, an airliner on its approach, is the aircraft the integration follows: it will pass over the home, and
  its card counts down the seconds.
- **`SKY07`** is a light aircraft: no airline nor route, but its distance and its direction.
- **`PXL77`** squawks an emergency: it is red, whatever its altitude.

The other layouts, the colours and the settings: [the `flights` mode](/user/customize/modes#flights).

## Installing it

The integration is not in HACS. Copy the `custom_components/zilloscope_flights/` folder of
`integrations/zilloscope-flights/` into Home Assistant's `config/custom_components/` folder, restart Home Assistant,
then **Settings → Devices & services → Add integration → Zilloscope Flights**. From the repository,
`tools/deploy_integration.py` copies it for you: [The integrations](/dev/tools/integrations).

## Configuring it

First choose the **main source** (below), then:

| Option | Default | Role |
|---|---|---|
| Search radius | 50 | the perimeter, in km (or miles, as Home Assistant is set) |
| Update interval | 10 s | how often the integration reads; the sources' limits may make it read less often (below) |
| Enable flight route lookup | on | origin and destination of the airliners, from public route databases |
| Minimum altitude | 0 | aircraft lower than this are left out; 0 keeps those on the ground |
| Window | all around | the direction a display faces: the aircraft it follows is looked for there first (within 60°) |
| Latitude, longitude | your home | the point the perimeter is around |
| Additional sources | the other ones without a key | online sources read in turn with the main one |

Everything can be changed later in the integration's **Configure** dialog; it then starts again with the new
settings.

## The sources

| Source | Key | Limits | Conditions |
|---|---|---|---|
| **adsb.fi** | none | 1 request per second, no daily quota; errors count too | personal, non-commercial use; credit adsb.fi |
| **adsb.lol** | none | **500 requests a day** per address without a key (one every 3 minutes); more with a free key | data under the ODbL 1.0 licence |
| airplanes.live | required since late 2026 | 1 request per second | non-commercial |
| ADS-B Exchange | paid | your plan's | your plan's |
| **A local receiver** (readsb, tar1090, dump1090) | none | none: nothing leaves the home | — |

The community networks share most of their receivers: adsb.fi and adsb.lol see the same aircraft. Light aircraft
are often missing from all of them. Many have a transponder without ADS-B, and a low aircraft is only heard by a
receiver close to it. A receiver of your own (an RTL-SDR stick on a Raspberry Pi or on Home Assistant's machine,
with readsb) fills that gap.

### Several at once

The integration reads several sources, so that it can read more often than one source's limits allow, and keeps
going when one fails or changes:

- a **local receiver** is read at every update;
- the **online sources take turns**: at each update, the one read longest ago among those allowed to be read
  (adsb.lol once every 3 minutes, adsb.fi in between). With adsb.lol alone, the aircraft are read once every 3
  minutes;
- when a source **fails** (no answer, an error, an answer that is not a list of aircraft), the next one is read in
  the same update, and the failing one is set aside for 30 s, then 1, 2, 4 minutes… up to 15 minutes;
- when a source **refuses** (HTTP 429), it is set aside until the time it asks for (10 minutes when it does not say);
- the aircraft seen by several sources are **merged** by their ICAO address: the freshest position wins.

The **Aircraft in Range** sensor tells, in its `sources` attribute, each source's state (`ok`, `failing`,
`limited`), its requests and its errors.

### Your position

The online sources are asked for the aircraft around **your position rounded to about 1 km**, in a radius widened
by as much; the integration then keeps the aircraft of the perimeter against your exact position. That position is
in no attribute, nor in the device's name. The text given to the displays only carries positions **relative to the
home**.

## Its entities

| Entity | What it is |
|---|---|
| `switch.zilloscope_flights_reading` | **Reading**, on by default: off, the integration reads nothing (no request), has no aircraft, and the displays show that it is off; for an automation, for instance while no display shows the flights. Kept across restarts |
| `sensor.zilloscope_flights_closest_aircraft` | the closest aircraft (callsign), its details in attributes |
| `sensor.zilloscope_flights_aircraft_in_range` | the number of aircraft; the sources' states |
| `sensor.zilloscope_flights_nearest_aircraft` | the ten closest, in attributes |
| `sensor.zilloscope_flights_display_feed` | **for the displays**: the number of aircraft given to them; its `contract` attribute, the text their `flights` mode reads (kept out of the history). It stays available when the sources fail: the text then says so, with the last aircraft |
| `binary_sensor.zilloscope_flights_aircraft_nearby`, `…_emergency_aircraft` | an aircraft in the perimeter; one squawking an emergency |
| `device_tracker.zilloscope_flights_<address>` | one per aircraft in the perimeter, on Home Assistant's map; removed when it leaves |

The aircraft a display follows (its "tracked" aircraft) is chosen by the integration: the closest airborne one,
looked for first in the **Window**'s direction, kept until another is clearly closer (by 1 km and by 20 %).
