// Generates one color theme per festival into ./themes, from the palettes below.
// Run: node build.js   (theme file names come from package.json -> contributes.themes)
const fs = require('fs');
const path = require('path');

const PALETTES = {
  christmas: {
    bg: '#0f1a14', side: '#0b1510', deep: '#08100b', hover: '#14281c', line: '#16261c', sel: '#2e5a3c',
    fg: '#e9f1ec', muted: '#9fb8a8', dim: '#3f5e4a', accent: '#ffcf5c', accentFg: '#3a1c00',
    primary: '#b3202a', primaryHover: '#d0303a', activity: '#6e1018', activityInactive: '#f2b8bc',
    t: { comment: '#6f8f7a', kw: '#ff6b6b', str: '#8fd694', num: '#ffcf5c', fn: '#7fd3ff', type: '#f6a6c1', param: '#f5e6b8', prop: '#b4e3c0' },
  },
  newyear: {
    bg: '#0c1030', side: '#080b24', deep: '#05071a', hover: '#151a45', line: '#141940', sel: '#2b3380',
    fg: '#eef0ff', muted: '#a5abd6', dim: '#3d4380', accent: '#ffd166', accentFg: '#2a1a00',
    primary: '#5b2bd6', primaryHover: '#6d3ff0', activity: '#1a1f5c', activityInactive: '#a9b0f0',
    t: { comment: '#6b72a8', kw: '#ff5ca8', str: '#7ef0c4', num: '#ffd166', fn: '#6ecbff', type: '#c39bff', param: '#ffe3a3', prop: '#b8c4ff' },
  },
  cny: {
    bg: '#1c0d0d', side: '#150909', deep: '#0e0505', hover: '#2a1212', line: '#261111', sel: '#5c1f1f',
    fg: '#fbeee0', muted: '#d1a98f', dim: '#6b3b30', accent: '#ffc93c', accentFg: '#3a1600',
    primary: '#c8161d', primaryHover: '#e0262d', activity: '#8f0c12', activityInactive: '#f5b5a8',
    t: { comment: '#9a6f5f', kw: '#ff5d52', str: '#ffd98a', num: '#ffc93c', fn: '#ffa36b', type: '#f5d06e', param: '#fbe2c4', prop: '#ffcfa8' },
  },
  valentine: {
    bg: '#1e0f19', side: '#170b13', deep: '#10070d', hover: '#2b1524', line: '#281421', sel: '#5e2449',
    fg: '#fdeef6', muted: '#d4a3bf', dim: '#6b3a58', accent: '#ff8fc7', accentFg: '#3a0020',
    primary: '#d6336c', primaryHover: '#e94b82', activity: '#8a1846', activityInactive: '#f7b6d2',
    t: { comment: '#9a6a86', kw: '#ff6b9d', str: '#ffc2d9', num: '#ffb3c7', fn: '#c89bff', type: '#ff9ecf', param: '#fde0ec', prop: '#f7c6e0' },
  },
  songkran: {
    bg: '#0a1b26', side: '#07141d', deep: '#040e14', hover: '#0f2a3a', line: '#0f2634', sel: '#145a73',
    fg: '#e8fbff', muted: '#9cc8d6', dim: '#2f5d6e', accent: '#ffd84d', accentFg: '#2a2200',
    primary: '#0e8fb8', primaryHover: '#12a5d3', activity: '#075a7a', activityInactive: '#a6e3f5',
    t: { comment: '#5f8fa0', kw: '#4fd1e8', str: '#9ff0b8', num: '#ffd84d', fn: '#7fb8ff', type: '#ff9ad5', param: '#ffe9a8', prop: '#b8ecf5' },
  },
  halloween: {
    bg: '#15101e', side: '#100b17', deep: '#0a070f', hover: '#211830', line: '#1e162b', sel: '#4a2c6b',
    fg: '#f1eaff', muted: '#b9a6d6', dim: '#4b3d63', accent: '#ff8c1a', accentFg: '#2a1200',
    primary: '#e0650b', primaryHover: '#f27a1c', activity: '#3a1e5c', activityInactive: '#c9b3ec',
    t: { comment: '#7b6a96', kw: '#ff8c1a', str: '#a3e635', num: '#ffb347', fn: '#c084fc', type: '#ff6ec7', param: '#ffd9a8', prop: '#d6c2ff' },
  },
  loykrathong: {
    bg: '#0b1222', side: '#080d1a', deep: '#050812', hover: '#121c33', line: '#111a30', sel: '#26386a',
    fg: '#f3efe3', muted: '#b3b9cf', dim: '#3b4669', accent: '#ffc857', accentFg: '#2e1c00',
    primary: '#d9822b', primaryHover: '#ec9537', activity: '#1b2850', activityInactive: '#c9cfe8',
    t: { comment: '#6b7596', kw: '#ffa94d', str: '#a8e6a1', num: '#ffc857', fn: '#8fb8ff', type: '#ff9fbf', param: '#ffe6b3', prop: '#c6d2ff' },
  },
};

// Holi, Pi Day, St. Patrick's Day, Programmers' Day and Thanksgiving
Object.assign(PALETTES, {
  holi: {
    bg: '#16121f', side: '#110e18', deep: '#0b0910', hover: '#221b30', line: '#1f192c', sel: '#4a2f6e',
    fg: '#fff5fb', muted: '#d6bfe0', dim: '#5c4775', accent: '#ffd23f', accentFg: '#2e2400',
    primary: '#e0338a', primaryHover: '#f2479c', activity: '#5a2088', activityInactive: '#f3c6ff',
    t: { comment: '#8f7ba6', kw: '#ff4fa3', str: '#3ee07a', num: '#ffd23f', fn: '#3fa9ff', type: '#b45cff', param: '#ffe0b8', prop: '#ff9e6b' },
  },
  piday: {
    bg: '#1a1410', side: '#140f0c', deep: '#0d0a08', hover: '#281e17', line: '#241b15', sel: '#5a3f2a',
    fg: '#fff4e6', muted: '#d9bfa3', dim: '#6b5240', accent: '#ffd38a', accentFg: '#2e1f00',
    primary: '#b5523b', primaryHover: '#c9634b', activity: '#6b2e22', activityInactive: '#f5c9b8',
    t: { comment: '#9a8270', kw: '#ff8a7a', str: '#ffd38a', num: '#ffb3c1', fn: '#9fd0ff', type: '#e8b6ff', param: '#fff0d6', prop: '#ffd9c2' },
  },
  stpatrick: {
    bg: '#0c1a12', side: '#09140e', deep: '#050d08', hover: '#11281b', line: '#112418', sel: '#1f5c38',
    fg: '#effff4', muted: '#a6d6b6', dim: '#356048', accent: '#ffd166', accentFg: '#2a1f00',
    primary: '#16944f', primaryHover: '#1aaa5b', activity: '#0b5c31', activityInactive: '#b4f0c8',
    t: { comment: '#6a9a7c', kw: '#3fd17a', str: '#ffd166', num: '#ffb347', fn: '#8fe3ff', type: '#c3f584', param: '#f0ffe0', prop: '#b8f0cc' },
  },
  programmers: {
    bg: '#07110a', side: '#050c07', deep: '#020603', hover: '#0c1f12', line: '#0b1b10', sel: '#145a2c',
    fg: '#d8ffe4', muted: '#86c79c', dim: '#2b5c3a', accent: '#39ff88', accentFg: '#002910',
    primary: '#0f7a3a', primaryHover: '#139047', activity: '#09401f', activityInactive: '#9ff5bf',
    t: { comment: '#4f8a62', kw: '#39ff88', str: '#c3ff6b', num: '#7dffd2', fn: '#6bd8ff', type: '#e0ff8a', param: '#d8ffe4', prop: '#a8ffcb' },
  },
  thanksgiving: {
    bg: '#1d130c', side: '#170f09', deep: '#0f0905', hover: '#2a1c11', line: '#26190f', sel: '#5e3618',
    fg: '#fcefe2', muted: '#d6b394', dim: '#6e4a2e', accent: '#e9a03b', accentFg: '#2e1800',
    primary: '#a14a1a', primaryHover: '#b75822', activity: '#6a2e10', activityInactive: '#f2c7a3',
    t: { comment: '#987862', kw: '#e8743b', str: '#e9c46a', num: '#e9a03b', fn: '#9cc9d9', type: '#f2a86b', param: '#f8dfc4', prop: '#efcba8' },
  },
});

// Chinese and Japanese festivals, Easter and Diwali
Object.assign(PALETTES, {
  easter: {
    bg: '#15151f', side: '#101018', deep: '#0a0a10', hover: '#1f1f2e', line: '#1c1c2a', sel: '#3d3a63',
    fg: '#f4f2ff', muted: '#bdb8dc', dim: '#4c4870', accent: '#b8f2c8', accentFg: '#0e2a17',
    primary: '#7d62cc', primaryHover: '#8f76dc', activity: '#3a2f6b', activityInactive: '#d8ccff',
    t: { comment: '#7d789e', kw: '#ffa8cf', str: '#b8f2c8', num: '#ffe08a', fn: '#a8d8ff', type: '#d7c8ff', param: '#fff1d6', prop: '#cfe9ff' },
  },
  diwali: {
    bg: '#1a0d1c', side: '#140a16', deep: '#0d060f', hover: '#2a1530', line: '#25122a', sel: '#5c2160',
    fg: '#fff3e0', muted: '#dcb3c8', dim: '#6e3d68', accent: '#ffc23d', accentFg: '#2e1a00',
    primary: '#c2185b', primaryHover: '#d6286c', activity: '#6a1050', activityInactive: '#f8bfd8',
    t: { comment: '#9c7590', kw: '#ff7ab0', str: '#ffd98a', num: '#ffc23d', fn: '#ff9f5a', type: '#e6a8ff', param: '#ffe8c4', prop: '#ffcfdf' },
  },
  lantern: {
    bg: '#1a0b0b', side: '#140808', deep: '#0d0404', hover: '#2a1010', line: '#250f0f', sel: '#6a1c16',
    fg: '#fff0e0', muted: '#e0b090', dim: '#70382a', accent: '#ff9f1c', accentFg: '#2e1200',
    primary: '#d62828', primaryHover: '#e83a3a', activity: '#7a0f0f', activityInactive: '#ffc2a8',
    t: { comment: '#a07060', kw: '#ff6b4a', str: '#ffd27a', num: '#ff9f1c', fn: '#ffb4a2', type: '#ffe066', param: '#ffe8cc', prop: '#ffcba4' },
  },
  hanami: {
    bg: '#1c1218', side: '#160e13', deep: '#0f090d', hover: '#2a1a23', line: '#261720', sel: '#5a3048',
    fg: '#fff2f6', muted: '#dcb4c6', dim: '#6b4659', accent: '#ffb7cf', accentFg: '#3a0a20',
    primary: '#c2507a', primaryHover: '#d6618b', activity: '#5c2a42', activityInactive: '#f5c6d8',
    t: { comment: '#a07f8f', kw: '#ff8fb5', str: '#c5e8a5', num: '#ffc6d9', fn: '#9fd4ff', type: '#e6b8ff', param: '#ffe6ee', prop: '#f2cfdc' },
  },
  dragonboat: {
    bg: '#0b1a16', side: '#081410', deep: '#040d0a', hover: '#102822', line: '#10241e', sel: '#1d5446',
    fg: '#eafff8', muted: '#9ccdbc', dim: '#2f5e50', accent: '#ff5b4f', accentFg: '#2e0400',
    primary: '#0f8a6c', primaryHover: '#12a07e', activity: '#0a5442', activityInactive: '#a8ecd6',
    t: { comment: '#5f9585', kw: '#ff6b5b', str: '#b5f07a', num: '#ffd166', fn: '#5ee6c4', type: '#ffa94d', param: '#e0fff4', prop: '#a8f0dc' },
  },
  tanabata: {
    bg: '#0b0f26', side: '#080b1d', deep: '#050714', hover: '#131a3d', line: '#121836', sel: '#2a3478',
    fg: '#eef1ff', muted: '#a8b0dc', dim: '#3c4580', accent: '#ffe28a', accentFg: '#2a2000',
    primary: '#3b8f5a', primaryHover: '#46a66a', activity: '#1b2260', activityInactive: '#b8c0f5',
    t: { comment: '#6f77ad', kw: '#ff9bd0', str: '#a8f0b8', num: '#ffe28a', fn: '#8fc8ff', type: '#c9a6ff', param: '#fff2c4', prop: '#c2cbff' },
  },
  hanabi: {
    bg: '#0a0a1a', side: '#070714', deep: '#04040d', hover: '#14142e', line: '#121228', sel: '#33285e',
    fg: '#f4f0ff', muted: '#b2abd6', dim: '#423c70', accent: '#ff5c7a', accentFg: '#2e0010',
    primary: '#6a3fd1', primaryHover: '#7c52e6', activity: '#1c1648', activityInactive: '#c4b8f5',
    t: { comment: '#726b9e', kw: '#ff5c7a', str: '#7dffa8', num: '#ffd166', fn: '#7ee8ff', type: '#b78cff', param: '#ffe6b8', prop: '#c8c0ff' },
  },
  midautumn: {
    bg: '#0e1424', side: '#0a0f1c', deep: '#060913', hover: '#162036', line: '#141c31', sel: '#33406a',
    fg: '#fbf4e4', muted: '#c4bba2', dim: '#4a4e66', accent: '#ffcf5c', accentFg: '#2e1c00',
    primary: '#b5651d', primaryHover: '#c97728', activity: '#20294a', activityInactive: '#e8d9b0',
    t: { comment: '#7c809a', kw: '#ff9f43', str: '#e9d8a6', num: '#ffcf5c', fn: '#9fc9ff', type: '#ffb3a7', param: '#fff0c8', prop: '#d8d0b8' },
  },
});

Object.assign(PALETTES, {
  summer: {
    bg: '#1f140c', side: '#180f08', deep: '#100a05', hover: '#2c1d10', line: '#281a0f', sel: '#6b3a14',
    fg: '#fff3e6', muted: '#d8b48f', dim: '#6e4a2c', accent: '#ffb238', accentFg: '#3a1e00',
    primary: '#e8590c', primaryHover: '#f76b1c', activity: '#9c3d0a', activityInactive: '#ffd0a8',
    t: { comment: '#9a7a5c', kw: '#ff7a45', str: '#ffd166', num: '#ffb238', fn: '#6ec8ff', type: '#ff9e7a', param: '#ffe2b8', prop: '#ffd6a8' },
  },
  spring: {
    bg: '#121a16', side: '#0e1512', deep: '#090f0c', hover: '#1a2620', line: '#18231d', sel: '#3a5a48',
    fg: '#f2f7f2', muted: '#b5c9bb', dim: '#44604f', accent: '#ffa8c8', accentFg: '#3a0019',
    primary: '#4f9d69', primaryHover: '#5cb279', activity: '#2f6b45', activityInactive: '#c3e6cf',
    t: { comment: '#74907e', kw: '#ff8fb8', str: '#b6e88a', num: '#ffc2d6', fn: '#7fd0ff', type: '#e0b3ff', param: '#f7e3ec', prop: '#c8ecd2' },
  },
  autumn: {
    bg: '#1c140f', side: '#150f0b', deep: '#0e0906', hover: '#281c14', line: '#241912', sel: '#5a3520',
    fg: '#f8ede3', muted: '#d0b39b', dim: '#6a4a35', accent: '#ff9f43', accentFg: '#2e1500',
    primary: '#a8461c', primaryHover: '#c05424', activity: '#6e2c14', activityInactive: '#f0c2a3',
    t: { comment: '#94786a', kw: '#ff7b54', str: '#e9c46a', num: '#ff9f43', fn: '#8ecae6', type: '#f4a261', param: '#f6dcc4', prop: '#f0cfb0' },
  },
  winter: {
    bg: '#0e1620', side: '#0a111a', deep: '#060b12', hover: '#152131', line: '#131e2c', sel: '#2a4766',
    fg: '#eef6ff', muted: '#a8bfd6', dim: '#3b5270', accent: '#8fd3ff', accentFg: '#002236',
    primary: '#3d6fb5', primaryHover: '#4a82cc', activity: '#22406b', activityInactive: '#b8cfee',
    t: { comment: '#6a809a', kw: '#9db8ff', str: '#a8e6cf', num: '#8fd3ff', fn: '#d0b3ff', type: '#ffc2d1', param: '#e1ecf8', prop: '#c2dcf5' },
  },
});

const ANSI = {
  'terminal.ansiBlack': '#1a1a1a', 'terminal.ansiRed': '#ff5f5f', 'terminal.ansiGreen': '#8fd694',
  'terminal.ansiYellow': '#ffcf5c', 'terminal.ansiBlue': '#7fd3ff', 'terminal.ansiMagenta': '#f6a6c1',
  'terminal.ansiCyan': '#9ce8e0', 'terminal.ansiWhite': '#e9f1ec', 'terminal.ansiBrightBlack': '#5f6b66',
  'terminal.ansiBrightRed': '#ff8a8a', 'terminal.ansiBrightGreen': '#b4f0b8', 'terminal.ansiBrightYellow': '#ffe08a',
  'terminal.ansiBrightBlue': '#a8e3ff', 'terminal.ansiBrightMagenta': '#ffc4d8', 'terminal.ansiBrightCyan': '#c2f5ef',
  'terminal.ansiBrightWhite': '#ffffff',
};

function theme(label, p) {
  const t = p.t;
  return {
    name: label,
    type: 'dark',
    semanticHighlighting: true,
    colors: {
      focusBorder: p.accent, foreground: p.fg, descriptionForeground: p.muted, errorForeground: '#ff6b6b',
      'selection.background': p.sel, 'widget.shadow': '#00000080', 'icon.foreground': p.fg,
      'textLink.foreground': p.accent, 'textLink.activeForeground': p.accent,

      'titleBar.activeBackground': p.deep, 'titleBar.activeForeground': p.fg,
      'titleBar.inactiveBackground': p.deep, 'titleBar.inactiveForeground': p.dim, 'titleBar.border': p.accent + '33',

      'activityBar.background': p.activity, 'activityBar.foreground': '#ffffff',
      'activityBar.inactiveForeground': p.activityInactive, 'activityBar.activeBorder': p.accent,
      'activityBar.border': '#00000000', 'activityBarBadge.background': p.accent, 'activityBarBadge.foreground': p.accentFg,

      'sideBar.background': p.side, 'sideBar.foreground': p.fg, 'sideBar.border': p.accent + '22',
      'sideBarTitle.foreground': p.accent, 'sideBarSectionHeader.background': p.hover,
      'sideBarSectionHeader.foreground': p.fg, 'sideBarSectionHeader.border': p.accent + '22',

      'list.activeSelectionBackground': p.sel, 'list.activeSelectionForeground': '#ffffff',
      'list.inactiveSelectionBackground': p.sel + '99', 'list.hoverBackground': p.hover,
      'list.focusOutline': p.accent, 'list.highlightForeground': p.accent, 'tree.indentGuidesStroke': p.sel,

      'editor.background': p.bg, 'editor.foreground': p.fg, 'editorCursor.foreground': p.accent,
      'editor.lineHighlightBackground': p.line, 'editor.lineHighlightBorder': '#00000000',
      'editor.selectionBackground': p.sel + '99', 'editor.inactiveSelectionBackground': p.sel + '55',
      'editor.selectionHighlightBackground': p.accent + '22', 'editor.wordHighlightBackground': p.accent + '22',
      'editor.findMatchBackground': p.primary + '88', 'editor.findMatchHighlightBackground': p.accent + '44',
      'editorLineNumber.foreground': p.dim, 'editorLineNumber.activeForeground': p.accent,
      'editorIndentGuide.background1': p.hover, 'editorIndentGuide.activeBackground1': p.sel,
      'editorWhitespace.foreground': p.dim,
      'editorBracketMatch.background': p.accent + '22', 'editorBracketMatch.border': p.accent,
      'editorBracketHighlight.foreground1': p.accent, 'editorBracketHighlight.foreground2': t.kw,
      'editorBracketHighlight.foreground3': t.str,
      'editorWidget.background': p.side, 'editorWidget.border': p.accent + '44',
      'editorSuggestWidget.selectedBackground': p.sel,
      'editorHoverWidget.background': p.side, 'editorHoverWidget.border': p.accent + '44',
      'editorGroupHeader.tabsBackground': p.side, 'editorGroup.border': p.accent + '22',
      'breadcrumb.foreground': p.muted, 'breadcrumb.focusForeground': p.accent, 'minimap.background': p.side,
      'scrollbarSlider.background': p.sel + '66', 'scrollbarSlider.hoverBackground': p.sel + '99',
      'scrollbarSlider.activeBackground': p.accent + '66',

      'tab.activeBackground': p.bg, 'tab.activeForeground': '#ffffff', 'tab.activeBorderTop': p.accent,
      'tab.activeBorder': p.bg, 'tab.inactiveBackground': p.side, 'tab.inactiveForeground': p.muted,
      'tab.hoverBackground': p.hover, 'tab.border': p.deep, 'tab.unfocusedActiveBorderTop': p.accent + '66',

      'statusBar.background': p.primary, 'statusBar.foreground': '#ffffff', 'statusBar.border': '#00000000',
      'statusBar.noFolderBackground': p.primary, 'statusBarItem.hoverBackground': p.primaryHover,
      'statusBarItem.remoteBackground': p.activity, 'statusBarItem.remoteForeground': '#ffffff',

      'panel.background': p.side, 'panel.border': p.accent + '33', 'panelTitle.activeForeground': p.accent,
      'panelTitle.activeBorder': p.accent, 'panelTitle.inactiveForeground': p.muted,

      'terminal.background': p.side, 'terminal.foreground': p.fg, 'terminalCursor.foreground': p.accent,
      ...ANSI,

      'button.background': p.primary, 'button.foreground': '#ffffff', 'button.hoverBackground': p.primaryHover,
      'button.secondaryBackground': p.sel, 'button.secondaryForeground': '#ffffff',
      'badge.background': p.accent, 'badge.foreground': p.accentFg, 'progressBar.background': p.accent,
      'input.background': p.deep, 'input.border': p.sel, 'input.foreground': p.fg,
      'input.placeholderForeground': p.dim, 'inputOption.activeBorder': p.accent,
      'dropdown.background': p.side, 'dropdown.border': p.sel,
      'checkbox.background': p.side, 'checkbox.border': p.accent,
      'quickInput.background': p.side, 'quickInputList.focusBackground': p.sel, 'pickerGroup.foreground': p.accent,
      'notifications.background': p.side, 'notifications.border': p.accent + '44', 'notificationLink.foreground': p.accent,
      'menu.background': p.side, 'menu.selectionBackground': p.sel, 'menu.separatorBackground': p.sel,
      'banner.background': p.sel, 'banner.foreground': '#ffffff',
      'textBlockQuote.background': p.hover, 'textBlockQuote.border': p.accent, 'textCodeBlock.background': p.deep,
    },
    tokenColors: [
      { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: t.comment, fontStyle: 'italic' } },
      { scope: ['keyword', 'storage.type', 'storage.modifier', 'keyword.control'], settings: { foreground: t.kw } },
      { scope: ['keyword.operator', 'punctuation'], settings: { foreground: p.muted } },
      { scope: ['string', 'string.quoted', 'string.template'], settings: { foreground: t.str } },
      { scope: ['constant.numeric', 'constant.language', 'constant.character', 'support.constant'], settings: { foreground: t.num } },
      { scope: ['entity.name.function', 'support.function', 'meta.function-call'], settings: { foreground: t.fn } },
      { scope: ['entity.name.type', 'entity.name.class', 'support.type', 'support.class'], settings: { foreground: t.type } },
      { scope: ['variable', 'meta.definition.variable'], settings: { foreground: p.fg } },
      { scope: ['variable.parameter'], settings: { foreground: t.param, fontStyle: 'italic' } },
      { scope: ['variable.other.property', 'support.variable.property'], settings: { foreground: t.prop } },
      { scope: ['entity.name.tag'], settings: { foreground: t.kw } },
      { scope: ['entity.other.attribute-name'], settings: { foreground: t.num, fontStyle: 'italic' } },
      { scope: ['markup.heading', 'entity.name.section'], settings: { foreground: p.accent, fontStyle: 'bold' } },
      { scope: ['markup.bold'], settings: { foreground: t.kw, fontStyle: 'bold' } },
      { scope: ['markup.italic'], settings: { foreground: t.type, fontStyle: 'italic' } },
      { scope: ['markup.inline.raw', 'markup.fenced_code'], settings: { foreground: t.fn } },
      { scope: ['markup.underline.link', 'string.other.link'], settings: { foreground: t.fn } },
      { scope: ['markup.list', 'punctuation.definition.list'], settings: { foreground: t.kw } },
      { scope: ['support.type.property-name.json'], settings: { foreground: t.num } },
      { scope: ['invalid'], settings: { foreground: '#ffffff', background: p.primary } },
    ],
  };
}

const pkg = JSON.parse(fs.readFileSync(path.join(__dirname, 'package.json'), 'utf8'));
fs.mkdirSync(path.join(__dirname, 'themes'), { recursive: true });
for (const t of pkg.contributes.themes) {
  const id = path.basename(t.path, '.json');
  if (!PALETTES[id]) throw new Error(`no palette for ${id}`);
  fs.writeFileSync(path.join(__dirname, t.path), JSON.stringify(theme(t.label, PALETTES[id]), null, 2));
  console.log('built', t.path);
}
