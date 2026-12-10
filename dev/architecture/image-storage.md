# Image storage

A display can keep images itself: the drawings made in its page, for every browser that opens it. The web channel’s
`storage` feature serves them; each **volume** is an image store (`components/zilloscope_web/image_store.h`). What the
user sees of it: [Drawing](/user/web/paint).

## The volumes

| Volume | Where | Enabled by |
|---|---|---|
| `flash` | a LittleFS partition of the device, mounted at `/zs` | `zilloscope_web: storage: 512KB` (the partition’s size) |
| `sd` | a microSD card, in FAT, mounted at `/sd` | the `sd` capability and its binding |

A volume that can be taken out (the card) is the default volume while it is there: an upload goes to it. Taken out,
its images leave the list, and the page is told.

## The partition

The `storage` partition is taken from the ESP32’s two app partitions: it is a **new partition table**, which only
installs through a USB flash (`firmware.factory.bin`), once. Sent over OTA, the firmware runs without it. The
partition is formatted the first time.

## The microSD card

ESPHome has no component for the card: `zilloscope_sd` drives it with ESP-IDF’s SDMMC host (one data line) and FAT. A
read or a write takes tens of milliseconds, which the display’s loop must not wait for: **every access to the card
happens in a task of its own**. The loop keeps the list of the images and the free room in memory, queues the
writes, asks for the reads, and takes back what the task did.

Without a card-detect pin, the task looks for the card every 2 s, mounts it when it comes, unmounts it when it no
longer answers. A card that does not mount is never formatted. The `sd` capability’s assistant tests or ejects it.

## The `.zsi` files

Both volumes, and the simulator, keep the images in the same format, one file per image, `<id>.zsi`:

| Part | Content |
|---|---|
| header | `ZSI1`, the save date (u32), the name’s length (u8) and its bytes |
| pixels | the RGB bytes, row by row from the top |

The tiles mode's icons kept on the display (`source: storage` or `sd`) are files of the same folder: the header
starts with `ZSF1` instead, and the file sent (a GIF or a PNG, 60 KB at most) follows it as it is.

An image being written goes to a `.part`, renamed once whole. The list of the images and the room used are read
once, at mount, then kept up to date: listing and uploading do not read the memory in the device’s loop. An image saved
for another size (the YAML changed since) is marked `other_size`, and reading it is refused.

## The `storage` feature

| Type | Direction | Role |
|---|---|---|
| `LIST` / `ITEMS` | client → device → client | the list (JSON): images, volumes, room |
| `SAVE`, `DATA`, `NEXT` | client → device | an upload, in pieces: one `DATA` at a time, the device says the offset it expects |
| `GET` / `IMAGE` | client → device → client | read an image |
| `DELETE` | client → device | delete an image; the new list goes to every client |

For an icon, `SAVE` adds the kind (1), the file's length (u32) and the volume after the name (an icon's name: `a-z`,
`0-9`, `_`); `ITEMS` marks it `"icon": true` with its `length`, `IMAGE` carries the file, and the paint tab's lists
leave it out. An icon sent again under its name replaces the older file on its volume. Sending it (or deleting it)
makes the display reload the icons of that address at once, and its log says what it showed (`storage_icons.h`).

One upload at a time: another one gets `BUSY`, unless the first has sent nothing for a while (its page closed).

## In the simulator

The simulator keeps its images in a folder of the host, the same `.zsi` files, from one restart to the next:
`web/simulator/.state/<project>/storage/flash`, and `storage/sd` for the card, which you insert or remove from the
**Capabilities** card of its page. `ZS_WEB_STORAGE` gives another size, `ZS_STORAGE_DIR` another folder.
