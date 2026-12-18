// Builds images/preview.html: mock VS Code windows drawn with the real theme colors and effects.
// Run: node preview.js   then screenshot the page into images/preview.png (see package notes).
const fs = require('fs');
const path = require('path');
const Module = require('module');

// Load extension.js without VS Code, to reuse its effect images.
const orig = Module._load;
Module._load = function (r, ...a) {
  if (r === 'vscode') return { workspace: { getConfiguration: () => ({ get: (k, d) => d }) } };
  return orig.call(this, r, ...a);
};
const file = path.join(__dirname, 'extension.js');
const m = new Module(file);
m.filename = file; m.paths = Module._nodeModulePaths(__dirname);
m._compile(fs.readFileSync(file, 'utf8') + '\nmodule.exports.__p = { FX, fxImage };', file);
const { FX, fxImage } = m.exports.__p;

const PANELS = [
  { theme: 'christmas', fx: 'christmas', title: 'Festival: Christmas', name: 'Christmas', greet: 'Merry Christmas', status: ['🎄 Christmas · 6 days to go ✨', '❄️ Winter · 18 days in'] },
  { theme: 'hanabi', fx: 'hanabi', title: 'Festival: Hanabi', name: 'Hanabi', greet: 'Summer fireworks', status: ['🎇 Hanabi · 3 days to go ✨', '☀️ Summer · 54 days in'] },
  { theme: 'hanami', fx: 'hanami', title: 'Festival: Hanami', name: 'Hanami', greet: 'Cherry blossoms', status: ['🌸 Hanami · tomorrow! ✨', '🌸 Spring · 27 days in'] },
  { theme: 'autumn', fx: 'autumn', title: 'Season: Autumn', name: 'Autumn', greet: 'Hello autumn', status: ['📅 Next: 🎃 Halloween in 12 days', '🍂 Autumn · 49 days in ✨'] },
];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

function panel(p) {
  const th = JSON.parse(fs.readFileSync(path.join(__dirname, 'themes', p.theme + '.json'), 'utf8'));
  const c = th.colors, tc = th.tokenColors.map((t) => t.settings.foreground);
  const [comment, kw, punc, str, num, fn, , vr, param, prop] = tc;
  const S = (color, text, italic) => `<span style="color:${color}${italic ? ';font-style:italic' : ''}">${esc(text)}</span>`;
  const lines = [
    [S(comment, `// ${p.name.toLowerCase()}.js`, true)],
    [S(kw, 'import'), S(punc, ' { '), S(vr, 'effects'), S(punc, ' } '), S(kw, 'from'), ' ', S(str, "'./theme'"), S(punc, ';')],
    [],
    [S(kw, 'const'), ' ', S(vr, 'festival'), S(punc, ' = {')],
    ['  ', S(prop, 'name'), S(punc, ': '), S(str, `'${p.name}'`), S(punc, ',')],
    ['  ', S(prop, 'daysLeft'), S(punc, ': '), S(num, '6'), S(punc, ',')],
    ['  ', S(prop, 'effects'), S(punc, ': '), S(num, 'true'), S(punc, ',')],
    [S(punc, '};')],
    [],
    [S(kw, 'function'), ' ', S(fn, 'celebrate'), S(punc, '('), S(param, 'name', true), S(punc, ') {')],
    ['  ', S(kw, 'return'), ' ', S(str, '`' + p.greet + ', ${'), S(param, 'name', true), S(str, '}!`'), S(punc, ';')],
    [S(punc, '}')],
    [],
    [S(fn, 'celebrate'), S(punc, '('), S(vr, 'festival'), S(punc, '.'), S(prop, 'name'), S(punc, ');')],
  ];
  const code = lines.map((l, i) =>
    `<div class="ln"${i === 9 ? ` style="background:${c['editor.lineHighlightBackground']}"` : ''}>` +
    `<span class="no" style="color:${i === 9 ? c['editorLineNumber.activeForeground'] : c['editorLineNumber.foreground']}">${i + 1}</span>${l.join('')}</div>`).join('');
  const files = [['📁 src', false], ['📄 ' + p.name.toLowerCase() + '.js', true], ['📄 theme.js', false], ['📄 README.md', false]];
  const fx = FX[p.fx] ? `background-image:url(${fxImage(FX[p.fx])});` : '';
  return `
<div class="win" style="background:${c['editor.background']}">
  <div class="title" style="background:${c['titleBar.activeBackground']};color:${c['titleBar.activeForeground']};border-bottom:1px solid ${c['titleBar.border']}">${esc(p.title)}</div>
  <div class="body">
    <div class="act" style="background:${c['activityBar.background']}">
      <div class="ic on" style="border-left-color:${c['activityBar.activeBorder']};color:${c['activityBar.foreground']}">⧉</div>
      <div class="ic" style="color:${c['activityBar.inactiveForeground']}">⌕</div>
      <div class="ic" style="color:${c['activityBar.inactiveForeground']}">⑂</div>
      <div class="ic" style="color:${c['activityBar.inactiveForeground']}">▷</div>
    </div>
    <div class="side" style="background:${c['sideBar.background']};color:${c['sideBar.foreground']};border-right:1px solid ${c['sideBar.border']}">
      <div class="sh" style="color:${c['sideBarTitle.foreground']}">EXPLORER</div>
      ${files.map(([f, on]) => `<div class="f" style="${on ? `background:${c['list.activeSelectionBackground']};color:#fff` : ''}">${f}</div>`).join('')}
    </div>
    <div class="ed">
      <div class="tabs" style="background:${c['editorGroupHeader.tabsBackground']}">
        <div class="tab" style="background:${c['tab.activeBackground']};color:${c['tab.activeForeground']};border-top:2px solid ${c['tab.activeBorderTop']}">${p.name.toLowerCase()}.js</div>
        <div class="tab" style="background:${c['tab.inactiveBackground']};color:${c['tab.inactiveForeground']}">theme.js</div>
      </div>
      <div class="code" style="color:${c['editor.foreground']}">${code}<div class="fx" style="${fx}"></div></div>
    </div>
  </div>
  <div class="status" style="background:${c['statusBar.background']};color:${c['statusBar.foreground']}">
    <span>⑂ main</span><span>${p.status[0]}</span><span>${p.status[1]}</span><span>🎨</span>
  </div>
</div>`;
}

const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
body{margin:0;background:#0b0d12;font-family:'Segoe UI',system-ui,sans-serif}
.grid{display:grid;grid-template-columns:repeat(2,780px);gap:24px;padding:24px}
.win{width:780px;height:470px;border-radius:10px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 10px 30px #0008}
.title{height:30px;line-height:30px;text-align:center;font-size:12.5px}
.body{flex:1;display:flex;min-height:0}
.act{width:46px;padding-top:6px}
.ic{height:44px;line-height:44px;text-align:center;font-size:20px;border-left:2px solid transparent}
.side{width:180px;font-size:13px}
.sh{padding:10px 14px 8px;font-size:11px;font-weight:600;letter-spacing:.5px}
.f{padding:3px 14px 3px 20px}
.ed{flex:1;display:flex;flex-direction:column;min-width:0}
.tabs{display:flex;height:35px}
.tab{padding:0 16px;line-height:33px;font-size:13px}
.code{position:relative;flex:1;padding-top:8px;font:14px/21px Consolas,'Cascadia Code',monospace;white-space:pre;overflow:hidden}
.no{display:inline-block;width:44px;text-align:right;padding-right:22px}
.fx{position:absolute;inset:0;pointer-events:none}
.status{height:24px;line-height:24px;font-size:12px;display:flex;gap:18px;padding:0 12px}
</style></head><body><div class="grid">${PANELS.map(panel).join('')}</div></body></html>`;

fs.mkdirSync(path.join(__dirname, 'images'), { recursive: true });
fs.writeFileSync(path.join(__dirname, 'images', 'preview.html'), html);
console.log('wrote images/preview.html');
