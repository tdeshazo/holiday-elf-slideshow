# Holiday Photo & Video Kiosk

A small static kiosk page for displaying a curated mix of photos and videos of my kids' Elf on the Shelf characters, "Nutty & Sprinkles" (they asked for them!) in fullscreen/tablet mode. Optimized for 1024x600 touchscreen display.

## Usage
Serve `public/` over a local web server (e.g. `python -m http.server 8000` from inside `public`) so the playlist JSON loads normally. Update `public/data/playlist.json` to change the rotation order or add media, ensuring file paths match items in `public/media`.
