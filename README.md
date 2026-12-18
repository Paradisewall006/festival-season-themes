# Festival & Season Themes 🎉

Your editor dresses up for every festival and season, on its own.

Install it once and VS Code changes its color theme by date: snow for Christmas,
fireworks for New Year, hearts for Valentine's Day, blossoms in spring, falling leaves
in autumn. When the festival is over, it moves on to the theme for the season.

![Four of the themes: Christmas with snow, Hanabi with fireworks, Hanami with cherry blossoms, and Autumn with falling leaves](images/preview.png)

## Features

- **Automatic themes.** The theme follows the calendar. You don't need to do anything.
- **Animated effects.** Snow, bursting fireworks, hearts, water drops, lanterns, stars, petals and leaves
  fall or float across the editor. They are see-through and never block your clicks.
- **Countdowns in the status bar.**
  - `🎄 Christmas · 6 days to go ✨` while a festival is on
  - `📅 Next: 🎆 New Year in 13 days` between festivals
  - `❄️ Winter · 18 days in` shows how far into the season you are (hover for days left)
- **Your choice wins.** If you pick another color theme yourself, the extension leaves it alone.

## Festivals

| | Festival | Theme is on |
|---|---|---|
| 🎆 | New Year | Dec 27 – Jan 3 |
| 💖 | Valentine's Day | Feb 10 – 15 |
| 🎃 | Halloween | Oct 24 – Nov 1 |
| 🎄 | Christmas | Dec 1 – 26 |
| **China** | | |
| 🧧 | Chinese New Year | 3 days before to 4 days after |
| 🏮 | Lantern Festival | 2 days before to 1 day after (15th day of the new year) |
| 🐉 | Dragon Boat Festival | 2 days before to 1 day after |
| 🥮 | Mid-Autumn Festival | 4 days before to 1 day after |
| **Japan** | | |
| 🌸 | Hanami (cherry blossoms) | Mar 23 – Apr 7 |
| 🎋 | Tanabata (star festival) | Jul 4 – 8 |
| 🎇 | Hanabi (summer fireworks) | Mid-July to mid-August, counting down to the Sumida River Fireworks |
| **Thailand** | | |
| 💦 | Songkran (Thai New Year) | Apr 10 – 16 |
| 🪷 | Loy Krathong (festival of lights) | 3 days before to 1 day after |

You can turn off any festival in **Settings → Festival & Season Themes**.

## Seasons

Four seasons, for the northern or southern hemisphere. The extension picks your hemisphere
from your time zone. To change it, click the season in the
status bar (or run **Festival Themes: Choose Seasons**), or use the `festivalThemes.seasons` setting:

| Setting | Seasons |
|---|---|
| `north` | 🌸 Spring (Mar 1) · ☀️ Summer (Jun 1) · 🍂 Autumn (Sep 1) · ❄️ Winter (Dec 1) |
| `south` | 🍂 Autumn (Mar 1) · ❄️ Winter (Jun 1) · 🌸 Spring (Sep 1) · ☀️ Summer (Dec 1) |
| `off` | No season themes. Your normal theme is used between festivals. |

## Commands

Open the Command Palette (`Ctrl+Shift+P` / `Cmd+Shift+P`) and type **Festival Themes**:

- **Pick a Theme**: preview any festival or season now, or go back to *Automatic*. You can also click the small paint can button in the status bar.
- **Choose Seasons**: northern hemisphere, southern hemisphere, automatic or off. You can also click the season in the status bar.
- **Toggle Effects**: turn the animated effects on or off. You can also click the festival in the status bar.
- **Stop Automatic Themes**: go back to the theme you had before.

## Settings

| Setting | Default | |
|---|---|---|
| `festivalThemes.seasons` | `auto` | `auto`, `north`, `south` or `off` |
| `festivalThemes.themeButton` | `true` | Show the paint can button in the status bar |
| `festivalThemes.windowTitle` | `false` | Add the festival or season emoji to the window title |
| `festivalThemes.festivals.<name>` | `true` | Turn a festival on or off |

## Good to know

- The effects show only in the text editor, not in the sidebar, the terminal or webviews.
- Chinese festivals and Loy Krathong follow the lunar calendar, so their dates are stored in a table:
  the Chinese festivals up to 2030, and Loy Krathong up to 2027. They will be added to in future updates.
- Hanami uses fixed dates around the usual bloom in Tokyo. The real blossoms may come early or late.
- Season start dates are fixed, standard dates. The real weather may be early or late.
- The extension makes no network requests and collects no data.

## License

[MIT](LICENSE.txt)
