# Hoard

A cosplay scavenger hunt for Dragon Con weekend. It's an unofficial fan project.

## Put it online
1. Make a new public GitHub repo called `hoard`.
2. Upload every file in this folder to the top level of the repo.
3. Go to Settings > Pages, choose "Deploy from a branch", then `main` and `/ (root)`.
4. Open `https://YOUR-USERNAME.github.io/hoard/` in Safari on each iPhone.
5. Tap Share > Add to Home Screen, and open it from there once with a signal so it works offline.

## Change the list each year
Open `index.html` on GitHub and edit the block marked THE LIST near the top:
`points | character | where it's from`
Use each value from 1 to 100 once.

Phones show the new list the second time the app is opened. A phone whose list was edited in the app keeps
its own version until you choose "Go back to the built-in list" on that phone.

You can also change the list on one phone with a CSV: Hunt > Import CSV.
- Import titles, in order: `Points, Characters, Origin`
- Export titles, in order: `Points, Characters, Origin, Captured, Niche Version, Action Shot`

An exported file can be imported again to bring back the list. Finds and photos come back only from
Settings > Back up scores and photos.

## Change the rules
Search `index.html` for `const RULES` to change the bonus points and the payout.

## Files
- `index.html`: the whole app
- `sw.js`: makes it work offline
- `manifest.webmanifest`, `icon-180.png`, `icon-512.png`: Home Screen name and icon
