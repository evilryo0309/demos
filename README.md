# demos

Browser builds of Ian Ho's side projects, at <https://evilryo0309.github.io/demos/>.

This repo holds built files with made-up data. No real person's data is in them. The source of each game is in its own repo.

| Play | Source |
|---|---|
| [Corporate Site 企業官網](https://evilryo0309.github.io/demos/corporate-site/) | Not public |
| [Inventory 進銷存](https://evilryo0309.github.io/demos/inventory/) | Not public |
| [Equipment Monitor 設備監控](https://evilryo0309.github.io/demos/equipment-monitor/) | Not public |
| [Ledgerly](https://evilryo0309.github.io/demos/ledgerly/) | Not public |
| [One Screw 一根螺絲](https://evilryo0309.github.io/demos/one-screw/) | [one-screw](https://github.com/evilryo0309/one-screw) |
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

Each Unity build is about 5 MB. `unity-build.provenance.json` in a game's folder names the commit it was built from. One Screw is a build of [`87031a8`](https://github.com/evilryo0309/one-screw/commit/87031a8ccbe6dfe7719518ba23c9583648a7dc10).

`site/` is exactly what gets published. `tools/check.mjs` decides whether it may be.

## Putting up or refreshing a game

1. For a new game, add its card to `site/index.html` and its two pictures to `site/pictures/`. The game's name, words and share preview come from that card. When its page on the portfolio has another name than its folder, say so with `data-work`. `data-work=""` means that it has no page there, and the bar then leaves that link out.
2. Build the game in its own repo.
3. Run `git fetch`, then `node tools/add-game.mjs <build folder> <repo name>`. It replaces `site/<repo name>/`, names a Unity game's new `Build` files after the commit they were built from, and keeps the one build that is live on `origin/main`. For another build it keeps the live files in `assets/`, whose names must hold a hash of their content, as Vite makes them. A browser may hold the old page for 10 minutes, and that page still asks for the old files, so let 10 minutes pass between two updates of a game. The tool also puts a bar above the game with links to the portfolio, the other demos, the game's page on the portfolio and its source, and adds the tags a shared link shows. For an app whose source is not public, add `--app`. The bar then has no link to a source, and the table above says "Not public".
   For a work under its own licence, put that text in the build folder as `LICENSE.txt` and add `data-licence="LICENSE.txt"` to its card, after `data-work`. The bar then links to it. Keep the `.txt`, because GitHub Pages offers a file named `LICENSE` as a download instead of showing it. Name the work under [Licences](#licences) and in `site/CREDITS.txt` too.
   For a game that only people with its address should find, skip step 1 and step 4 and add `--unlisted`. The game then has no card, no bar and no row in the table above, and its pages carry `noindex`. To list it later, do step 1, add its row, and put the build in again without `--unlisted`.
4. For a new game, run `node tools/share.mjs <repo name>`. It draws the picture a shared link shows, and it needs Chrome.
5. Run the tests and the check, play the game in a browser under `/demos/<repo name>/`, and open a pull request.

After a change to a card or to the bar, run `node tools/add-game.mjs --refresh`. It redoes the bar and the tags on every demo page and leaves the builds alone. A test fails while a page is behind its card.

Every pull request runs the tests and the check. A push to `main` runs them again and publishes `site/` only when they pass. Old builds stay in this repo's history.

## Languages

`site/lang.js` picks Chinese or English, in this order: `?lang=` in the address, the language the visitor chose before (the portfolio shares that choice), the language of the browser. It puts the choice in the address, because that is where the games read it. NonnAI's recorded answers and one story in Text101 are in Chinese only, and their cards say so. Inventory, Equipment Monitor and the back office of Corporate Site are in Chinese only, and their cards say that too. Corporate Site opens in Chinese and has its own switch to English.

`site/404.html` is what GitHub Pages shows for an address under `/demos/` that has no page.

## The check

The check needs Node 22 and nothing else. The tests also open the front page and the 404 page in Chrome, without a window, at phone sizes. Set `CHROME` to its path when it is not in the usual place.

```sh
node --test              # tests of the tools, of the links in site/ and of its phone layout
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
| `game-files` | A game whose page does not name four files of one build that are there, in the same letter case, and named after the commit in `unity-build.provenance.json` |
| `unlisted` | A game that the front page does not link to and whose pages do not all say `noindex`, or a file that names an unlisted game |

Links a visitor may click, such as one to GitHub, are fine. So are two things Unity writes into every build: the folder its own installer uses, and names such as `/dev/stdout`.

It unpacks gzip files, which is how Unity stores its builds. It cannot see inside other packed files, or an address that code builds from pieces. So also watch a new game's requests in a browser before it goes up.

## Licences

The pages and tools here are under the [MIT licence](LICENSE), except for three works.

**These three folders are not under the MIT licence.** They are © 2026 Ian Ho, and each is under the licence in its own folder:

- `site/corporate-site/`: [`site/corporate-site/LICENSE.txt`](site/corporate-site/LICENSE.txt)
- `site/inventory/`: [`site/inventory/LICENSE.txt`](site/inventory/LICENSE.txt)
- `site/equipment-monitor/`: [`site/equipment-monitor/LICENSE.txt`](site/equipment-monitor/LICENSE.txt)

In short, you may copy and change them and use them in your own business, free of charge. You may not sell them, give them away or publish them, changed or not, as a template, theme, kit or course. The Chinese text in each file is the one that counts. The same terms cover the pictures of these works in `site/pictures/` and `site/share/`.

`site/CREDITS.txt` covers what the works here are built on, such as the course, the fonts and Unity.
