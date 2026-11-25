# Bijwerken van de site

Alle data staat bovenin het `<script>`-blok van `index.html`:

- `UPDATED` – datum van de laatste update (tekst)
- `P` – spelers met `w`/`l` (winst/verlies in partijen, uit de spelerslijst op toernooi.nl)
- `M` – wedstrijden. Een gespeelde wedstrijd krijgt `res:{w:1|0, us, them}` (games) en
  `who:[["Naam", 1|0, "3–1"], ...]` (opstelling met per speler gewonnen/verloren en setscore).
  Een nog te spelen wedstrijd heeft `line:[...]` en `b:[...]` (achter de hand, `?` = misschien).
- `POULE` – de poulestand: [team, gespeeld, winst, verlies, "games", punten]
- Het scorebord in de HTML (`.plate`): stand, "van 9 teams · N punten", gespeeld, balans, games.

Bron: https://sbn.toernooi.nl/league/E035D752-EA4C-446D-82CF-0016EFF20E6C/team/136
(poulestand: .../draw/15, wedstrijdverslag: .../team-match/<id>, links staan op de teampagina).
De site laat geen geautomatiseerd uitlezen toe; gebruik de browser op de Mac.

Na het bijwerken: `node tools/render-og.js "3e van 9" "4–3" "69"` voor een nieuwe voorbeeldkaart.
