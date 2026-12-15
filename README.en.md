# 🐱 Kitty Wash 🫧

[Русский](README.ru.md) · [Беларуская](README.be.md) · [Українська](README.uk.md) · [Башҡортса](README.ba.md) · [Татарча](README.tt.md) · [Қазақша](README.kk.md) · [English](README.en.md) · [简体中文](README.zh.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

Who went splashing through the puddles again? Judging by those paws, **everyone**. 😹

[Choose a game](https://gruven.github.io/catty/)

| 😺 [Bubble Bath](https://gruven.github.io/catty/classic/) | 🐈 [Summer Shower](https://gruven.github.io/catty/garden/) |
| :---: | :---: |
| [![Ginger kitten in a bubble bath with a yellow rubber duck](src/classic.webp)](https://gruven.github.io/catty/classic/) | [![Tabby cat under a spray of water in the garden](src/garden.webp)](https://gruven.github.io/catty/garden/) |
| Lather, rinse, dry and brush | Hose off the mud from every angle |

Both 3D games run in any browser with WebGL 2. No server code is needed. The house button returns to the game menu. **Progress lasts until you leave the game page.**

🌐 **Language** · The first supported language in your browser’s list is used by default. If none match, the games use English. Click the flag on the homepage or next to Help in either game. Your browser remembers the choice for both games, and switching languages keeps your progress.

## 😺 [Bubble Bath](https://gruven.github.io/catty/classic/)

**Sponge → Shower → Dryer → Brush** 🐾

- Pick any spot. Lather it with the sponge, rinse with the shower, blow-dry the droplets and brush the star. Switch tools and move between spots whenever you like.
- Drag with a mouse or finger, or press and hold. Each spot has its own sequence. Finish one or soap several in a row. The bars under the tools show progress across all spots.
- Use the buttons or keys 1–4 to select tools. Use the arrows beside the name or ← and → to switch cats. The question mark opens Help.

😸 After a bath, pink arrows take you to the nearest unwashed cat. Wash all 20 to see the celebration. Play again starts a fresh round with everyone.

## 🐈 [Summer Shower](https://gruven.github.io/catty/garden/)

Meet 12 breeds with different faces, ears, tails and coats. Chester squints happily in the shower, while Dymka might turn away. Even the bravest cat scrunches up its nose and shuts its eyes when you spray its face. 😽

### 🐾 Meet the cats

| 😻 Love a bath | 😾 Would rather stay dry |
| --- | --- |
| **Chester** · Maine Coon | **Dymka** · British Shorthair |
| **Tosya** · Kurilian Bobtail | **Simba** · Siamese |
| **Plyusha** · Scottish Fold | **Zefir** · Persian |
| **Leo** · Bengal | **Finik** · Abyssinian |
| **Luna** · Turkish Angora | **Onyx** · Bombay |
| **Businka** · Munchkin |  |
| **Sky** · Ragdoll |  |

### 🙀 How to wash right down to the tail

Each bath starts with a random amount of mud covering up to **95%** of the coat.

- Tap the cat’s name to choose another portrait. You can come back and continue the bath. A check mark means clean and dry. You can wash the cats in any order. Each cat’s coat and selected nozzle are remembered while the page is open.
- Cover the fur in foam to wash away mud 10 times faster! Use Jet for spots or Shower for a whole side. Rinse off all the foam and blow-dry the wet fur. Press and hold to treat one patch or the whole cat. Both water nozzles remove dirt and foam. Wet fur darkens and flattens. The three meters show foam, cleanliness and moisture.
- Select Rotate and drag to see the back. You can also drag with two fingers or the right mouse button. Pinch or use the mouse wheel to zoom.
- The side arrows or ← and → rotate the cat by 60°. Keys 1–4 select nozzles and 5 selects Rotate.
- The arrows by the name switch cats and skip to unfinished baths after drying. You can start over once all 12 are clean and dry.

Washing from all angles was inspired by [Mud Pig Wash](https://keifurukawafunnych.com/games/mud-pig-wash/). The models, environment and game logic were made for this game.

## 🐈‍⬛ Run locally

Node.js 22.12+ · npm

```sh
npm ci
npm run dev
```

`npm run build` creates `dist`. Upload all its contents to a static host, keeping `classic/`, `garden/` and `assets/` intact. Relative links support subdirectories. Use `npm run preview` to check the build locally.

`npm test` checks both games, including washing the actual 3D models from multiple angles.

## 🐱 How it works

Three.js builds the models in the browser. In Bubble Bath, `src/cat.js` defines fur, faces and spot masks, `src/bath.js` handles the tub and lighting, `src/tools.js` and `src/fx.js` handle tools and effects, and `src/game.js` manages rounds and controls.

The static scene is rendered on load and resize. Software WebGL also caches the coat’s color and depth.

In Summer Shower, `src/garden/cat.js` builds models from `src/garden/cats.js`. The portraits are in `src/garden/portraits.webp`. three-mesh-bvh finds the spray impact point. `src/garden/mud.js` tracks mud, foam and moisture in a 3D grid in model space. `src/garden/coat.js` renders the coat, so cleaned areas stay in place as you rotate or zoom. The garden and hose live in `src/garden/garden.js` and `src/garden/hose.js`.

Translations are in `src/locales/`. The menu uses [flag-icons](https://github.com/lipis/flag-icons) ([MIT](public/flag-icons-LICENSE.txt)) and two regional flags in `src/flags/`.

## 😽 Meows, purrs and vibration

Each tool plays a recorded sound. The speaker mutes all audio. In Bubble Bath, the phone button toggles short vibrations on touch devices with the Vibration API. Device settings apply. Safari on iPhone does not support vibration.

### 🫧 Bath sounds

The build includes Freesound clips under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) in `src/sounds`. Clips were trimmed, filtered and levelled. Tool sounds loop.

- Sponge — [cabled_mess](https://freesound.org/people/cabled_mess/sounds/571471/) · [Kuvainraastaja](https://freesound.org/people/Kuvainraastaja/sounds/337769/)
- Shower — [Zigzag20705](https://freesound.org/people/Zigzag20705/sounds/134984/) · [sofiamadeira](https://freesound.org/people/sofiamadeira/sounds/508689/)
- Dryer — [Q.K.](https://freesound.org/people/Q.K./sounds/56248/)
- Brush — [ryanharding95](https://freesound.org/people/ryanharding95/sounds/272423/)

### 😸 Who voices whom

Four recordings provide 12 voices in Summer Shower. Each cat has a fixed recording and pitch. Two short meows, two long meows and two purrs alternate at the same playback speed for that cat. Mouth movement follows the sound level. Reactions depend on the cat, nozzle and where the spray hits.

- Dymka, Luna, Onyx — [JKata](https://freesound.org/people/JKata/sounds/632414/)
- Chester, Zefir, Sky — [mukuh](https://freesound.org/people/mukuh/sounds/150099/)
- Simba, Leo, Finik — [TRP](https://freesound.org/people/TRP/sounds/571216/)
- Tosya, Plyusha, Businka — [mcroce](https://freesound.org/people/mcroce/sounds/234333/)
