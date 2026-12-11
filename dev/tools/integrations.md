# The Home Assistant integrations

The repository's Home Assistant integrations live in `integrations/zilloscope-<name>/`, domain `zilloscope_<name>`;
the first one is [Zilloscope Flights](/user/home-assistant/flights-integration). Each has the folder Home Assistant
reads, `custom_components/<domain>/`, its tests (`tests/`, run by `tools/run_tests.py` in a venv of their own:
[Tests](/dev/tools/tests)) and a README.

## Deploying

```sh
python3 tools/deploy_integration.py --dry-run           # compares with Home Assistant, copies nothing
python3 tools/deploy_integration.py [name…]             # every integration, or the ones named
```

It copies `integrations/<name>/custom_components/<domain>/` to Home Assistant's
`/config/custom_components/<domain>/`, by the copy method of `ZS_HA_COPY` (as the card: Samba, SSH, a mounted folder,
or `manual`, which only says what goes where). Only the files whose content differs are copied (SHA-256), never
`__pycache__`. A file on Home Assistant that the repository no longer has is listed, not removed.

Home Assistant loads an integration's code when it starts: after a copy, restart it, then check.

```sh
python3 tools/ha_api.py restart                          # restarts Home Assistant, waits until its API answers
python3 tools/ha_api.py integration zilloscope_flights   # its entries, entities and states
```

Both need the token of `ZS_HA_TOKEN`. `integration` reads only: each entry and its state (`loaded`,
`setup_error`…), each entity of the domain and its state, and for an entity with a `contract` attribute, its header,
its size and its number of aircraft. A restart cuts Home Assistant for a minute or two: the agent asks first, every
time.

The agent does all this with the `integration-deploy` skill ([The repository's skills](/dev/agent/skills)).
