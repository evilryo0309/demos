# demos

Browser builds of Ian Ho's side projects, at <https://evilryo0309.github.io/demos/>.

This repo holds built files with made-up data. No real person's data is in them. The source of each game is in its own repo.

| Play | Source |
|---|---|
| [Ledgerly](https://evilryo0309.github.io/demos/ledgerly/) | Not public |
| [Laser Defender](https://evilryo0309.github.io/demos/laser-defender/) | [laser-defender](https://github.com/evilryo0309/laser-defender) |
| [kinder-track](https://evilryo0309.github.io/demos/kinder-track/) | Not public |
| [Block Breaker](https://evilryo0309.github.io/demos/block-breaker/) | [block-breaker](https://github.com/evilryo0309/block-breaker) |
| [NonnAI](https://evilryo0309.github.io/demos/nonnai/) | Not public |
| [Glitch Garden](https://evilryo0309.github.io/demos/glitch-garden/) | [glitch-garden](https://github.com/evilryo0309/glitch-garden) |
| [ZombieR](https://evilryo0309.github.io/demos/zombier/) | [ZombieR](https://github.com/evilryo0309/ZombieR) |
| [Number Wizard](https://evilryo0309.github.io/demos/number-wizard/) | [number-wizard](https://github.com/evilryo0309/number-wizard) |
| [ScrewMan](https://evilryo0309.github.io/demos/screwman/) | [ScrewMan](https://github.com/evilryo0309/ScrewMan) |
| [Number Wizard UI](https://evilryo0309.github.io/demos/number-wizard-ui/) | [number-wizard-ui](https://github.com/evilryo0309/number-wizard-ui) |
| [Text101](https://evilryo0309.github.io/demos/text101/) | [text101](https://github.com/evilryo0309/text101) |

Each Unity build is about 5 MB. `unity-build.provenance.json` in a game's folder names the commit it was built from.

`site/` is exactly what gets published. `tools/check.mjs` decides whether it may be.

## Putting up or refreshing a game

1. Build the game in its own repo.
2. For a new demo, add an entry to `tools/demos.mjs`, a card to `site/index.html`, its pictures to `site/pictures/`, and a row to the table above. An app has `kind: 'app'`. A demo whose source is not public has no `source`, and the table says "Not public".
3. Run `node tools/add-game.mjs <build folder> <demo name>`. It replaces `site/<demo name>/`. It puts a bar above the demo, with links to the portfolio, to all demos, to the demo's page in the portfolio and to its source. It also adds the script that sets the language and the tags that a shared link shows.
4. Run the tests and the check, play the game in a browser under `/demos/<demo name>/`, and open a pull request.

After a change to `tools/demos.mjs` or `tools/page.mjs`, run `node tools/add-game.mjs --pages` to write the bar and the tags again on every demo. `node tools/make-share.mjs` draws `site/share.png` again, and needs Playwright.

## Language

A `?lang=` in the address of a demo wins. Without one, the choice saved in `localStorage.lang` counts, which the portfolio shares. Without a saved choice, a browser whose first language is Chinese gets Chinese, and every other browser gets English. `site/language.js` holds the rule, and `site/demo.js` writes the result into the address before the demo starts. NonnAI is in Chinese only.

## Publishing

Every pull request runs the tests and the check. A push to `main` runs them again and publishes `site/` only when they pass. Old builds stay in this repo's history.

## The check

The tests and the check need Node 22 and nothing else.

```sh
node --test              # tests of the tools and of the links in site/
node tools/check.mjs     # checks everything in site/
```

The check refuses to publish when it finds one of these, and prints the file and line:

| Rule | What it finds |
|---|---|
| `source-map` | A `.map` file, a comment that names one, or source text inside a data file |
| `key` | An API key, a token, a private key, or the ID or address of a real Firebase project |
| `local-path` | A path on somebody's computer, in any file, binary files included |
| `absolute-link` | A link that starts with `/` and has no file behind it under `/demos/` |
| `other-host` | A script, font, picture, form, frame or request that goes to another host |

Links a visitor may click, such as one to GitHub, are fine. So are two things Unity writes into every build: the folder its own installer uses, and names such as `/dev/stdout`.

It unpacks gzip files, which is how Unity stores its builds. It cannot see inside other packed files, or an address that code builds from pieces. So also watch a new game's requests in a browser before it goes up.

## Licences

The pages and tools here are under the [MIT licence](LICENSE). `site/CREDITS.txt` covers what the works here are built on, such as the course, the fonts and Unity.
