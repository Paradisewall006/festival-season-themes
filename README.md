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
  - Hover the festival to see the next five festivals and their dates.
  - On New Year's Eve it counts the hours and minutes to midnight: `🎆 New Year · 3h 12m to go!`
- **Festival calendar.** Every festival coming up this year, with dates. Pick one to preview it.
- **Surprise me.** A random festival or season theme for today.
- **Your own events.** Add birthdays, anniversaries or any yearly day. Each one gets its own theme, effect and countdown.
- **Greetings.** A small "🎄 Merry Christmas!" message on the main day of each festival.
- **Your choice wins.** If you pick another color theme yourself, the extension leaves it alone.

## Festivals

| | Festival | Theme is on |
|---|---|---|
| 🎆 | New Year | Dec 27 – Jan 3 |
| 💖 | Valentine's Day | Feb 10 – 15 |
| 🥧 | Pi Day | Mar 14 |
| ☘️ | St. Patrick's Day | Mar 15 – 18 |
| 🐣 | Easter | Good Friday to Easter Monday |
| 💻 | Programmers' Day | The 256th day of the year (Sep 13, or Sep 12 in leap years) |
| 🎃 | Halloween | Oct 24 – Nov 1 |
| 🦃 | Thanksgiving (US) | 3 days before to 1 day after the fourth Thursday of November |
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
| **India** | | |
| 🪔 | Diwali (festival of lights) | 2 days before to 2 days after |
| 🌈 | Holi (festival of colours) | 1 day before to 1 day after |

You can turn off any festival in **Settings → Festival & Season Themes**.
When two festivals overlap, your own events win, then the festival whose main day is closest.

## Your own events

Run **Festival Themes: Add Your Own Event** (or pick *Add your own event…* in the theme menu).
Type a name and a date, pick an emoji and a look, and you're done. Your events win over the built-in festivals on their days.

You can also edit them in `settings.json`:

```json
"festivalThemes.customEvents": [
  { "name": "My Birthday", "date": "07-15", "emoji": "🎂", "look": "newyear", "daysBefore": 3 }
]
```

`look` can be any festival or season: `newyear`, `cny`, `lantern`, `valentine`, `hanami`, `songkran`, `easter`,
`dragonboat`, `tanabata`, `hanabi`, `midautumn`, `loykrathong`, `diwali`, `halloween`, `christmas`,
`spring`, `summer`, `autumn` or `winter`.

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
- **Festival Calendar**: every festival coming up, with dates. Also opens when you click `📅 Next:` in the status bar.
- **Surprise Me**: a random theme for today.
- **Add Your Own Event**: add a birthday, anniversary or any yearly day.
- **Effect Amount**: few, normal or lots of snowflakes, petals and sparks. Also in the paint can menu.
- **Choose Seasons**: northern hemisphere, southern hemisphere, automatic or off. You can also click the season in the status bar.
- **Toggle Effects**: turn the animated effects on or off. You can also click the festival in the status bar.
- **Stop Automatic Themes**: go back to the theme you had before.

## Settings

| Setting | Default | |
|---|---|---|
| `festivalThemes.seasons` | `auto` | `auto`, `north`, `south` or `off` |
| `festivalThemes.customEvents` | `[]` | Your own yearly events (see above) |
| `festivalThemes.effectAmount` | `normal` | `few`, `normal` or `lots` of snowflakes, petals and sparks |
| `festivalThemes.greetings` | `true` | Show a greeting on the main day of each festival |
| `festivalThemes.statusBarStyle` | `full` | `full` (`🎄 Christmas · 6 days to go`) or `compact` (`🎄 6d`) |
| `festivalThemes.themeButton` | `true` | Show the paint can button in the status bar |
| `festivalThemes.windowTitle` | `false` | Add the festival or season emoji to the window title |
| `festivalThemes.festivals.<name>` | `true` | Turn a festival on or off |

## Good to know

- The effects show only in the text editor, not in the sidebar, the terminal or webviews.
- If **Reduce Motion** is on in VS Code (`workbench.reduceMotion`), the moving effects stay off. The colors still change.
- Chinese festivals, Diwali, Holi and Loy Krathong follow lunar calendars, so their dates are stored in a table:
  up to 2030, and Loy Krathong up to 2027. Easter, Thanksgiving and Programmers' Day are calculated for any year. They will be added to in future updates.
- Hanami uses fixed dates around the usual bloom in Tokyo. The real blossoms may come early or late.
- Season start dates are fixed, standard dates. The real weather may be early or late.
- The extension makes no network requests and collects no data.

## License

[MIT](LICENSE.txt)
