// Festival & Season Themes
// Switches the VS Code color theme by date (festivals first, then seasons), shows
// countdowns in the status bar, and draws festival effects (snow, fireworks, hearts,
// rain, lanterns, leaves) as a transparent, click-through layer over the editor.
// No VS Code files are modified and nothing is sent over the network.
const vscode = require('vscode');

const DAY = 86400000;
// Lunar-calendar festivals: add future years here (month-day).
const CNY = { 2026: '02-17', 2027: '02-06', 2028: '01-26', 2029: '02-13', 2030: '02-03' };
const LOY = { 2026: '11-24', 2027: '11-13' }; // full moon of the 12th Thai lunar month
const DRAGON = { 2026: '06-19', 2027: '06-09', 2028: '05-28', 2029: '06-16', 2030: '06-05' }; // 5th day, 5th lunar month
const MOON = { 2026: '09-25', 2027: '09-15', 2028: '10-03', 2029: '09-22', 2030: '09-12' }; // 15th day, 8th lunar month

const md = (y, s) => { const [m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const shift = (date, n) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + n);
const today = () => { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); };
const daysBetween = (a, b) => Math.round((b - a) / DAY);
const plural = (n) => (n === 1 ? '1 day' : `${n} days`);
const fromTable = (table, y, add = 0) => table[y] && shift(md(y, table[y]), add);
// Sumida River Fireworks, Tokyo's biggest: the last Saturday of July
const lastSaturdayOfJuly = (y) => new Date(y, 6, 31 - ((new Date(y, 6, 31).getDay() + 1) % 7));

// from/to = days before/after the main day when the theme is on
const FESTIVALS = [
  { id: 'newyear', name: 'New Year', greet: 'Happy New Year!', emoji: '🎆', theme: 'Festival: New Year', day: (y) => md(y, '01-01'), from: -5, to: 2 },
  { id: 'cny', name: 'Chinese New Year', greet: 'Happy Chinese New Year!', emoji: '🧧', theme: 'Festival: Chinese New Year', day: (y) => fromTable(CNY, y), from: -3, to: 4 },
  { id: 'lantern', name: 'Lantern Festival', greet: 'Happy Lantern Festival!', emoji: '🏮', theme: 'Festival: Lantern Festival', day: (y) => fromTable(CNY, y, 14), from: -2, to: 1 },
  { id: 'valentine', name: "Valentine's Day", greet: "Happy Valentine's Day!", emoji: '💖', theme: 'Festival: Valentine', day: (y) => md(y, '02-14'), from: -4, to: 1 },
  { id: 'hanami', name: 'Hanami', greet: 'Cherry blossoms are in bloom!', emoji: '🌸', theme: 'Festival: Hanami', day: (y) => md(y, '03-28'), from: -5, to: 10 },
  { id: 'songkran', name: 'Songkran', greet: 'Happy Songkran!', emoji: '💦', theme: 'Festival: Songkran', day: (y) => md(y, '04-13'), from: -3, to: 3 },
  { id: 'dragonboat', name: 'Dragon Boat Festival', greet: 'Happy Dragon Boat Festival!', emoji: '🐉', theme: 'Festival: Dragon Boat', day: (y) => fromTable(DRAGON, y), from: -2, to: 1 },
  { id: 'tanabata', name: 'Tanabata', greet: 'Happy Tanabata! Make a wish ✨', emoji: '🎋', theme: 'Festival: Tanabata', day: (y) => md(y, '07-07'), from: -3, to: 1 },
  { id: 'hanabi', name: 'Hanabi', greet: 'Summer fireworks season!', emoji: '🎇', theme: 'Festival: Hanabi', day: lastSaturdayOfJuly, from: -10, to: 21 },
  { id: 'midautumn', name: 'Mid-Autumn Festival', greet: 'Happy Mid-Autumn Festival!', emoji: '🥮', theme: 'Festival: Mid-Autumn', day: (y) => fromTable(MOON, y), from: -4, to: 1 },
  { id: 'loykrathong', name: 'Loy Krathong', greet: 'Happy Loy Krathong!', emoji: '🪷', theme: 'Festival: Loy Krathong', day: (y) => fromTable(LOY, y), from: -3, to: 1 },
  { id: 'halloween', name: 'Halloween', greet: 'Happy Halloween!', emoji: '🎃', theme: 'Festival: Halloween', day: (y) => md(y, '10-31'), from: -7, to: 1 },
  { id: 'christmas', name: 'Christmas', greet: 'Merry Christmas!', emoji: '🎄', theme: 'Festival: Christmas', day: (y) => md(y, '12-25'), from: -24, to: 1 },
];

const SEASONS = {
  spring: { name: 'Spring', emoji: '🌸', theme: 'Season: Spring', fx: 'spring' },
  summer: { name: 'Summer', emoji: '☀️', theme: 'Season: Summer', fx: 'summer' },
  autumn: { name: 'Autumn', emoji: '🍂', theme: 'Season: Autumn', fx: 'autumn' },
  winter: { name: 'Winter', emoji: '❄️', theme: 'Season: Winter', fx: 'winter' },
};
const SEASON_SETS = {
  north: [['spring', '03-01'], ['summer', '06-01'], ['autumn', '09-01'], ['winter', '12-01']],
  south: [['autumn', '03-01'], ['winter', '06-01'], ['spring', '09-01'], ['summer', '12-01']],
};
const REGION_NAMES = { north: 'Northern hemisphere', south: 'Southern hemisphere', off: 'Off' };
const REGION_HINTS = {
  north: 'Spring Mar · Summer Jun · Autumn Sep · Winter Dec',
  south: 'Autumn Mar · Winter Jun · Spring Sep · Summer Dec',
  off: 'Use your normal theme when no festival is on',
};
const detectRegion = () => (SOUTH_TZ.test(Intl.DateTimeFormat().resolvedOptions().timeZone || '') ? 'south' : 'north');
const SOUTH_TZ =/^(Australia|Antarctica)\/|^Pacific\/(Auckland|Chatham|Fiji|Noumea|Tongatapu)|^America\/(Argentina|Sao_Paulo|Santiago|Montevideo|Asuncion|La_Paz|Lima)|^Africa\/(Johannesburg|Maputo|Harare|Windhoek|Gaborone|Maseru|Mbabane|Lusaka)|^Indian\/(Mauritius|Reunion)/;

const OUR_THEMES = new Set([...FESTIVALS.map((f) => f.theme), ...Object.values(SEASONS).map((s) => s.theme), 'Christmas Night', 'Season: Rainy']);
const OUR_TITLE = /^\S+ \$\{rootName\}\$\{separator\}\$\{activeEditorShort\}( ❄️)?$/u;

const cfg = () => vscode.workspace.getConfiguration();
const festivalOn = (f) => cfg().get(`festivalThemes.festivals.${f.id}`, true);

function seasonRegion() {
  const v = cfg().get('festivalThemes.seasons', 'auto');
  return REGION_NAMES[v] ? v : detectRegion(); // 'auto' (or an old value like 'thailand') follows the time zone
}

function activeFestival(t) {
  const y = t.getFullYear();
  for (const f of FESTIVALS) {
    if (!festivalOn(f)) continue;
    for (const yy of [y - 1, y, y + 1]) {
      const d = f.day(yy);
      if (d && t >= shift(d, f.from) && t <= shift(d, f.to)) return { f, day: d };
    }
  }
  return null;
}
function nextOccurrence(f, t) {
  for (const yy of [t.getFullYear(), t.getFullYear() + 1]) {
    const d = f.day(yy);
    if (d && shift(d, f.to) >= t) return d;
  }
  return null;
}
function nextFestival(t) {
  let best = null;
  for (const f of FESTIVALS) {
    if (!festivalOn(f)) continue;
    const d = nextOccurrence(f, t);
    if (d && d >= t && (!best || d < best.day)) best = { f, day: d };
  }
  return best;
}
function seasonOf(t, region) {
  const set = SEASON_SETS[region];
  if (!set) return null;
  const starts = [];
  for (const yy of [t.getFullYear() - 1, t.getFullYear(), t.getFullYear() + 1]) {
    for (const [key, start] of set) starts.push({ s: { id: key, ...SEASONS[key] }, start: md(yy, start) });
  }
  starts.sort((a, b) => a.start - b.start);
  for (let i = starts.length - 1; i >= 0; i--) {
    if (starts[i].start <= t) return { s: starts[i].s, start: starts[i].start, end: starts[i + 1].start };
  }
  return null;
}

// ---------- effects (animated SVG tile) ----------
const FX = {
  christmas: { shape: 'circle', colors: ['#ffffff'], dir: 'down', n: 45, size: [0.8, 3.2], dur: [7, 17] },
  newyear: { shape: 'star', colors: ['#ffd166', '#ff5ca8', '#6ecbff', '#7ef0c4'], dir: 'down', n: 35, size: [2, 4.5], dur: [10, 20], twinkle: true },
  cny: { shape: 'circle', glow: true, colors: ['#ffc93c', '#ff5d52', '#ffd98a'], dir: 'down', n: 30, size: [1.2, 3], dur: [8, 16] },
  valentine: { shape: 'heart', colors: ['#ff8fc7', '#ff6b9d', '#ffc2d9'], dir: 'up', n: 24, size: [3, 7], dur: [10, 18] },
  songkran: { shape: 'drop', colors: ['#7fdcff', '#bff0ff', '#4fd1e8'], dir: 'down', n: 40, size: [1.5, 3.5], dur: [3, 6], sway: [0, 5] },
  loykrathong: { shape: 'circle', glow: true, colors: ['#ffc857', '#ffa94d', '#ffe6b3'], dir: 'up', n: 22, size: [1.5, 3], dur: [14, 24] },
  lantern: { shape: 'lantern', colors: ['#ff3b2f', '#ff6a3d', '#ffb238'], dir: 'up', n: 22, size: [2.5, 5], dur: [14, 24], sway: [10, 30] },
  hanami: { shape: 'leaf', colors: ['#ffd1e0', '#ffb7cf', '#fff5f8', '#f7a1c0'], dir: 'down', n: 40, size: [1.6, 3.2], dur: [11, 22], sway: [40, 90] },
  dragonboat: { shape: 'drop', colors: ['#5ee6c4', '#a8f0dc', '#e8fff8'], dir: 'down', n: 30, size: [1.4, 3], dur: [5, 9], sway: [4, 14] },
  tanabata: { shape: 'star', colors: ['#ffe28a', '#ffffff', '#9fd0ff', '#ffb3d9'], dir: 'down', n: 40, size: [1.5, 3.5], dur: [18, 32], sway: [20, 50], twinkle: true },
  hanabi: { burst: true, colors: ['#ff5c7a', '#ffd166', '#7ee8ff', '#b78cff', '#7dffa8', '#ffffff'], n: 14, size: [4.5, 8], dur: [2.6, 4.2] },
  midautumn: { shape: 'circle', glow: true, colors: ['#ffe9a8', '#ffcf5c', '#ff9f43'], dir: 'up', n: 18, size: [1.5, 3.2], dur: [16, 28], twinkle: true },
  halloween: { shape: 'circle', glow: true, colors: ['#ff8c1a', '#c084fc', '#a3e635'], dir: 'up', n: 28, size: [1, 2.5], dur: [10, 20], twinkle: true },
  spring: { shape: 'leaf', colors: ['#ffc2d6', '#ffa8c8', '#fff0f5'], dir: 'down', n: 26, size: [2, 4], dur: [10, 20], sway: [25, 60] },
  summer: { shape: 'circle', glow: true, colors: ['#ffb238', '#ffd166', '#ff7a45'], dir: 'up', n: 20, size: [1, 2.5], dur: [12, 22], twinkle: true },
  autumn: { shape: 'leaf', colors: ['#ff9f43', '#e76f51', '#e9c46a', '#a0522d'], dir: 'down', n: 24, size: [2.5, 4.5], dur: [9, 18], sway: [30, 70] },
  winter: { shape: 'circle', colors: ['#ffffff', '#e6f2ff'], dir: 'down', n: 40, size: [0.8, 2.6], dur: [8, 18] },
};
const SHAPES = {
  star: 'M0 -1L0.25 -0.25L1 0L0.25 0.25L0 1L-0.25 0.25L-1 0L-0.25 -0.25Z',
  heart: 'M0 0.9C-1.6 -0.2 -0.9 -1.5 0 -0.6C0.9 -1.5 1.6 -0.2 0 0.9Z',
  drop: 'M0 -1.6C0.7 -0.4 1 0.2 0 1C-1 0.2 -0.7 -0.4 0 -1.6Z',
  streak: 'M-0.15 -5L0.15 -5L0.15 5L-0.15 5Z',
  leaf: 'M0 -1.2C0.9 -0.6 0.9 0.6 0 1.2C-0.9 0.6 -0.9 -0.6 0 -1.2Z',
  lantern: 'M-0.25 -1.35H0.25V-1H0.7C1.2 -0.55 1.2 0.55 0.7 1H0.25V1.35H-0.25V1H-0.7C-1.2 0.55 -1.2 -0.55 -0.7 -1H-0.25Z',
};

// A firework: a ring of sparks that bursts open, then fades, then waits for the next launch.
function burst(x, y, s, c, dur, begin, f1) {
  let sparks = '';
  for (let k = 0; k < 12; k++) {
    const a = (k / 12) * 2 * Math.PI;
    sparks += `<circle cx="${f1(Math.cos(a) * s * 6)}" cy="${f1(Math.sin(a) * s * 6)}" r="1.6" fill="${c}"/>`;
  }
  const t = `dur="${f1(dur)}s" begin="${f1(begin)}s" repeatCount="indefinite" keyTimes="0;0.2;0.7;1"`;
  return `<g transform="translate(${f1(x)},${f1(y)})"><g opacity="0">` +
    `<animateTransform attributeName="transform" type="scale" values="0.1;1;1.15;1.15" ${t}/>` +
    `<animate attributeName="opacity" values="1;1;0;0" ${t}/>` +
    `<circle r="${f1(s * 0.6)}" fill="${c}" opacity="0.5"/>${sparks}</g></g>`;
}

function fxImage(fx) {
  let seed = 11;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const r = (a) => a[0] + rnd() * (a[1] - a[0]);
  const f1 = (v) => v.toFixed(1);
  let out = '';
  for (let i = 0; i < fx.n; i++) {
    const x = rnd() * 500, s = r(fx.size), dur = r(fx.dur), begin = -rnd() * dur;
    const sway = r(fx.sway || [8, 24]), op = r([0.35, 0.85]);
    const c = fx.colors[Math.floor(rnd() * fx.colors.length)];
    if (fx.burst) { out += burst(x, 30 + rnd() * 440, s, c, dur, begin, f1); continue; }
    const y0 = fx.dir === 'down' ? -15 : 515, y1 = fx.dir === 'down' ? 515 : -15, mid = (y0 + y1) / 2;
    const rot = fx.shape === 'leaf' ? ` rotate(${Math.round(rnd() * 360)})` : '';
    const shape = fx.shape === 'circle'
      ? (fx.glow ? `<circle r="${f1(s * 3)}" fill="${c}" opacity="0.18"/>` : '') + `<circle r="${f1(s)}" fill="${c}"/>`
      : `<path d="${SHAPES[fx.shape]}" transform="scale(${f1(s)})${rot}" fill="${c}"/>`;
    const twinkle = fx.twinkle
      ? `<animate attributeName="opacity" values="${op.toFixed(2)};0.1;${op.toFixed(2)}" dur="${f1(1.5 + rnd() * 2)}s" repeatCount="indefinite"/>`
      : '';
    out += `<g opacity="${op.toFixed(2)}"><animateTransform attributeName="transform" type="translate" ` +
      `values="${f1(x)},${y0};${f1(x + sway)},${mid};${f1(x)},${y1}" dur="${f1(dur)}s" begin="${f1(begin)}s" repeatCount="indefinite"/>` +
      `${twinkle}${shape}</g>`;
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="500" height="500" viewBox="0 0 500 500">${out}</svg>`;
  return 'data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64');
}

// ---------- extension ----------
function activate(context) {
  const G = context.globalState;
  const item = vscode.window.createStatusBarItem('festivalThemes.festival', vscode.StatusBarAlignment.Left, -1000);
  item.name = 'Festival countdown';
  const seasonItem = vscode.window.createStatusBarItem('festivalThemes.season', vscode.StatusBarAlignment.Left, -1001);
  seasonItem.name = 'Season';
  seasonItem.command = 'festivalThemes.chooseSeasons';
  const pickItem = vscode.window.createStatusBarItem('festivalThemes.picker', vscode.StatusBarAlignment.Left, -1002);
  pickItem.name = 'Change theme';
  pickItem.text = '$(paintcan)';
  pickItem.tooltip = 'Change theme: pick a festival or season';
  pickItem.command = 'festivalThemes.pick';
  const showPicker = () => (cfg().get('festivalThemes.themeButton', true) ? pickItem.show() : pickItem.hide());
  showPicker();
  item.show();
  context.subscriptions.push(item, seasonItem, pickItem);

  let current = null;   // { f, day } festival, or { f, season: true } season
  let deco = null, decoId = null;
  const effectsOn = () => G.get('effectsOn', true);

  function decoFor(fxId) {
    if (decoId === fxId) return;
    if (deco) deco.dispose();
    deco = null; decoId = fxId;
    if (!FX[fxId]) return;
    const css = ['none', 'position: absolute', 'top: 0', 'left: 0', 'width: 100vw', 'height: 100vh',
      'pointer-events: none', 'z-index: 1', `background-image: url(${fxImage(FX[fxId])})`, 'background-repeat: repeat'].join('; ');
    deco = vscode.window.createTextEditorDecorationType({
      before: { contentText: '', textDecoration: css },
      rangeBehavior: vscode.DecorationRangeBehavior.ClosedClosed,
    });
  }

  function paint(editor) {
    if (!editor || !deco) return;
    const show = current && effectsOn() && cfg().get('workbench.colorTheme') === current.f.theme && editor.visibleRanges.length;
    if (!show) { editor.setDecorations(deco, []); return; }
    const line = editor.visibleRanges[0].start.line;
    editor.setDecorations(deco, [new vscode.Range(line, 0, line, 0)]);
  }
  const paintAll = () => vscode.window.visibleTextEditors.forEach(paint);

  async function applyTheme(force) {
    const c = cfg();
    const curTheme = c.inspect('workbench.colorTheme').globalValue;
    const want = current ? current.f.theme : undefined;
    // Only manage the theme while it is unset or one of ours: a theme the user picked by hand is left alone.
    const manage = force || (!G.get('autoOff', false) && (curTheme === undefined || OUR_THEMES.has(curTheme)));
    if (manage && curTheme !== want) await c.update('workbench.colorTheme', want, vscode.ConfigurationTarget.Global);

    const curTitle = c.inspect('window.title').globalValue;
    if (curTitle === undefined || OUR_TITLE.test(curTitle)) {
      const wantTitle = c.get('festivalThemes.windowTitle', false) && current && cfg().get('workbench.colorTheme') === current.f.theme
        ? `${current.f.emoji} \${rootName}\${separator}\${activeEditorShort}` : undefined;
      if (curTitle !== wantTitle) await c.update('window.title', wantTitle, vscode.ConfigurationTarget.Global);
    }
  }

  function updateStatus() {
    const t = today();
    const fx = effectsOn() ? ' ✨' : '';
    if (current && !current.season) {
      const n = daysBetween(t, current.day);
      const when = n > 1 ? ` · ${plural(n)} to go` : n === 1 ? ' · tomorrow!' : n === 0 ? ` · ${current.f.greet}` : '';
      item.text = `${current.f.emoji} ${current.f.name}${when}${fx}`;
      item.tooltip = `${current.f.greet}\nClick to turn effects on or off`;
      item.command = 'festivalThemes.toggleEffects';
    } else {
      const nx = nextFestival(t);
      if (nx) {
        const n = daysBetween(t, nx.day);
        item.text = `📅 Next: ${nx.f.emoji} ${nx.f.name} ${n === 1 ? 'tomorrow' : 'in ' + plural(n)}`;
        item.tooltip = 'Click to preview a festival or season theme';
      } else {
        item.text = '📅'; item.tooltip = '';
      }
      item.command = 'festivalThemes.pick';
    }

    const se = seasonOf(t, seasonRegion());
    if (!se) { seasonItem.hide(); return; }
    const passed = daysBetween(se.start, t), total = daysBetween(se.start, se.end), left = daysBetween(t, se.end);
    seasonItem.text = `${se.s.emoji} ${se.s.name} · ${plural(passed)} in${current && current.season ? fx : ''}`;
    seasonItem.tooltip = `${se.s.name}: day ${passed + 1} of ${total}\n` +
      `${plural(passed)} ${passed === 1 ? 'has' : 'have'} passed · ${plural(left)} left\n` +
      `Seasons: ${REGION_NAMES[seasonRegion()]} · click to change`;
    seasonItem.show();
  }

  async function refresh(force = false) {
    const t = today();
    const previewId = G.get('preview');
    const pf = previewId && FESTIVALS.find((f) => f.id === previewId);
    const ps = previewId && SEASONS[previewId];
    const se = seasonOf(t, seasonRegion());
    if (ps) current = { f: { id: previewId, ...ps }, season: true };
    else if (pf) current = { f: pf, day: nextOccurrence(pf, t) || t };
    else current = activeFestival(t) || (se && { f: se.s, season: true });
    decoFor(current ? (current.season ? current.f.fx : current.f.id) : null);
    await applyTheme(force);
    updateStatus();
    paintAll();
  }

  async function welcome() {
    if (G.get('welcomed', false)) return;
    await G.update('welcomed', true);
    const curTheme = cfg().inspect('workbench.colorTheme').globalValue;
    if (curTheme === undefined || OUR_THEMES.has(curTheme)) return; // already managed automatically
    const pick = await vscode.window.showInformationMessage(
      'Festival & Season Themes: change your color theme automatically for festivals and seasons?', 'Turn on', 'Not now');
    if (pick === 'Turn on') {
      await G.update('previousTheme', curTheme);
      await G.update('autoOff', false);
      await refresh(true);
    }
  }

  context.subscriptions.push(
    vscode.commands.registerCommand('festivalThemes.toggleEffects', async () => {
      await G.update('effectsOn', !effectsOn());
      updateStatus(); paintAll();
    }),
    vscode.commands.registerCommand('festivalThemes.pick', async () => {
      const t = today();
      const region = seasonRegion();
      const seasonKeys = (SEASON_SETS[region] || []).map(([k]) => k);
      const items = [
        { label: '🔄 Automatic (by date)', description: 'Follow festivals and seasons', id: null },
        { label: 'Festivals', kind: vscode.QuickPickItemKind.Separator },
        ...FESTIVALS.map((f) => {
          const d = nextOccurrence(f, t);
          const date = d ? d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : '';
          return { label: `${f.emoji} ${f.name}`, description: date + (festivalOn(f) ? '' : ' · off in settings'), id: f.id };
        }),
        { label: 'Seasons', kind: vscode.QuickPickItemKind.Separator },
        ...seasonKeys.map((k) => ({ label: `${SEASONS[k].emoji} ${SEASONS[k].name}`, id: k })),
        { label: '$(gear) Change seasons…', description: REGION_NAMES[region], id: '__seasons' },
      ];
      const pick = await vscode.window.showQuickPick(items, { placeHolder: 'Pick a festival or season theme' });
      if (!pick) return;
      if (pick.id === '__seasons') return vscode.commands.executeCommand('festivalThemes.chooseSeasons');
      await G.update('preview', pick.id || undefined);
      await G.update('autoOff', false);
      await refresh(true);
    }),
    vscode.commands.registerCommand('festivalThemes.chooseSeasons', async () => {
      const cur = cfg().get('festivalThemes.seasons', 'auto');
      const detected = detectRegion();
      const opt = (id, label, description, detail) => ({ id, label: (cur === id ? '$(check) ' : '') + label, description, detail });
      const items = [
        opt('auto', '🌍 Automatic', `from your time zone → ${REGION_NAMES[detected]}`),
        opt('north', '⬆️ Northern hemisphere', '4 seasons', REGION_HINTS.north),
        opt('south', '⬇️ Southern hemisphere', '4 seasons', REGION_HINTS.south),
        opt('off', '🚫 Off', 'no season themes', REGION_HINTS.off),
      ];
      const pick = await vscode.window.showQuickPick(items, { placeHolder: 'Which seasons should the theme follow?', matchOnDetail: true });
      if (!pick || pick.id === cur) return;
      const ps = G.get('preview');
      if (ps && SEASONS[ps]) await G.update('preview', undefined); // drop a season preview from the old set
      await cfg().update('festivalThemes.seasons', pick.id, vscode.ConfigurationTarget.Global);
    }),
    vscode.commands.registerCommand('festivalThemes.stop', async () => {
      await G.update('preview', undefined);
      await G.update('autoOff', true);
      await cfg().update('workbench.colorTheme', G.get('previousTheme'), vscode.ConfigurationTarget.Global);
      current = null; decoFor(null); await applyTheme(false); updateStatus(); paintAll();
      vscode.window.showInformationMessage('Automatic themes are off. Run "Festival Themes: Pick a Theme" to turn them back on.');
    }),
    vscode.window.onDidChangeTextEditorVisibleRanges((e) => paint(e.textEditor)),
    vscode.window.onDidChangeVisibleTextEditors(paintAll),
    vscode.workspace.onDidChangeConfiguration((e) => {
      if (e.affectsConfiguration('festivalThemes.themeButton')) showPicker();
      if (e.affectsConfiguration('festivalThemes')) refresh();
      else if (e.affectsConfiguration('workbench.colorTheme')) { updateStatus(); paintAll(); }
    }),
    vscode.window.onDidChangeWindowState((s) => { if (s.focused) refresh(); }),
    { dispose: () => deco && deco.dispose() }
  );
  const timer = setInterval(() => refresh(), 60 * 60 * 1000);
  context.subscriptions.push({ dispose: () => clearInterval(timer) });
  if (G.get('autoOff', false)) updateStatus(); else refresh();
  welcome();
}

function deactivate() {}
module.exports = { activate, deactivate };
