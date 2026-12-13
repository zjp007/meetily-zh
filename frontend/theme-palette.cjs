const colors = require('tailwindcss/colors');
const plugin = require('tailwindcss/plugin');

const families = ['gray', 'slate', 'neutral', 'zinc', 'blue', 'indigo', 'purple', 'violet',
  'red', 'rose', 'pink', 'orange', 'amber', 'yellow', 'green', 'emerald', 'teal', 'cyan', 'sky'];
const light = {};
const dark = {};

// VS Code Dark Modern uses neutral work surfaces and reserves blue for
// actions and focus. Text on blue controls stays white; links use a lighter blue.
const neutral = {
  fill: { 50: '#202020', 100: '#303030', 200: '#2b2b2b', 300: '#3c3c3c', 400: '#555555' },
  text: { 400: '#a5a5a5', 500: '#aaaaaa', 600: '#b6b6b6', 700: '#cccccc',
    800: '#d7d7d7', 900: '#ededed', 950: '#ffffff' },
  border: { 50: '#2b2b2b', 100: '#2b2b2b', 200: '#343434', 300: '#3c3c3c', 400: '#616161', 900: '#cccccc' },
};
const warning = {
  fill: { 50: '#302b20', 100: '#40351f', 200: '#544327', 600: '#955509', 700: '#794407' },
  text: { 600: '#e2c08d', 700: '#ebcb99', 800: '#f3d6a8', 900: '#ffe2af' },
  border: { 200: '#685431', 400: '#846834' },
};
const modern = {
  gray: neutral, slate: neutral, neutral, zinc: neutral,
  yellow: warning, amber: warning, orange: warning,
  blue: {
    fill: { 50: '#1b2b38', 100: '#04395e', 200: '#15496f', 300: '#245a81',
      500: '#0078d4', 600: '#0078d4', 700: '#026ec1' },
    text: { 400: '#65b7ff', 500: '#4daafc', 600: '#4daafc', 700: '#85c5ff',
      800: '#add6ff', 900: '#d1e9ff' },
    border: { 100: '#254660', 200: '#28577b', 300: '#3377a8', 500: '#2488db', 600: '#4daafc' },
  },
  red: {
    fill: { 50: '#302122', 100: '#412425', 500: '#c63838', 600: '#ae2b2b', 700: '#962424' },
    text: { 500: '#ff8982', 600: '#ff8982', 700: '#ffaaa4', 800: '#ffc3be' },
    border: { 200: '#763939' },
  },
  green: {
    fill: { 50: '#1b2b22', 100: '#203b2a', 500: '#2ea043', 600: '#24763c', 700: '#1c6432' },
    text: { 500: '#70cc87', 600: '#70cc87', 700: '#92daa5', 800: '#b1edbf' },
    border: { 200: '#325f40' },
  },
};

function channels(hex) {
  return [1, 3, 5].map(offset => parseInt(hex.slice(offset, offset + 2), 16)).join(' ');
}

// Keep fill, foreground and border independent. A white card and white button
// text have different roles. RGB channels support Tailwind opacity modifiers.
function roleColor(name, lightHex, darkHex) {
  const key = '--palette-' + name;
  light[key] = channels(lightHex);
  dark[key] = channels(darkHex);
  return 'rgb(var(' + key + ') / <alpha-value>)';
}

function palette(role, shades) {
  return Object.fromEntries(families.map(family => {
    const overrides = modern[family]?.[role];
    const values = Object.keys({ ...shades, ...overrides }).map(shade => [
      shade, roleColor([role, family, shade].join('-'), colors[family][shade],
        overrides?.[shade] ?? colors[family][shades[shade]]),
    ]);
    return [family, Object.fromEntries(values)];
  }));
}

const fills = palette('fill', { 50: 950, 100: 900, 200: 800, 300: 700 });
const themeColors = {
  backgroundColor: { ...fills, white: roleColor('fill-white', '#ffffff', '#252525') },
  gradientColorStops: fills,
  textColor: { ...palette('text', { 400: 400, 500: 400, 600: 300, 700: 200, 800: 100, 900: 50, 950: 50 }),
    black: roleColor('text-black', '#000000', '#ededed') },
  borderColor: { ...palette('border', { 50: 800, 100: 800, 200: 700, 300: 600, 400: 500 }),
    white: roleColor('border-white', '#ffffff', '#3c3c3c') },
};

module.exports = {
  themeColors,
  palettePlugin: plugin(({ addBase }) => addBase({ ':root': light, '.dark': dark })),
};
