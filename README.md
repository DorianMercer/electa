# electa

A dependency-free **ranked-choice voting** (instant-runoff) tabulator. Ballots are ordered
lists of preferences; the tabulator counts first choices, and while no candidate holds a
majority it eliminates the trailing candidate and transfers their ballots to each voter's
next surviving choice.

## Algorithm
- **First-choice count** &mdash; each ballot's highest surviving preference
- **Majority** &mdash; more than half of the *continuing* (non-exhausted) ballots wins
- **Elimination + transfer** &mdash; drop the lowest candidate; move their ballots onward
- **Exhaustion** &mdash; a ballot with no surviving choices stops counting (threshold falls)
- **Deterministic ties** &mdash; broken alphabetically, so results are reproducible

## Use
```
npm test
node bin/electa.js
```

## Screenshots

| Tabulator | Rounds |
|-----------|--------|
| ![tabulator](docs/screenshots/tabulator.png) | ![rounds](docs/screenshots/rounds.png) |

| Ballot | Method |
|--------|--------|
| ![ballot](docs/screenshots/ballot.png) | ![method](docs/screenshots/method.png) |
