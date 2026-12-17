# Throwlog

A free training log for shot put, discus, javelin and hammer. Made for coaches who want to record throws on a phone at the circle.

- Log each throw or foul by athlete, event, implement and date
- See the session drawn as arcs on the throwing sector
- Follow personal best, season best, session average and progress
- Copy everything as CSV, and import it again on another device
- No account and no server: throws stay in your browser

## Use it

Online: https://vasileioukyriakos08-dev.github.io/throwlog/

Open `index.html` in any modern browser. To host it, put the file on any static host, such as GitHub Pages. The only outside request is for the fonts; without internet it uses your system font.

Clearing your browser data deletes your log, so copy the CSV regularly.

## CSV format

`id,date,athlete,event,implement_kg,distance_m,foul`

Dates are `YYYY-MM-DD`. Events are `shot`, `discus`, `javelin` and `hammer`. `id` and `foul` are optional. Importing a line whose `id` is already in the log replaces that throw.

## Contribute

Everything is in `index.html`, with no build step. Run the checks with `node test.mjs`.

Good places to start:

- Greek and other translations
- Feet and inches
- Weight throw and para throwing events
- Comparing two athletes or two implements

Found a problem or want something added? Open an issue, or comment on Instagram at @throwlabai. Please open an issue before a large change.

## Licence

MIT
