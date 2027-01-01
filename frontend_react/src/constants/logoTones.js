// Logos that would disappear (or show a solid box) on the dark theme.
// Keys are the names used in Sanity, in lower case. The classes live in App.scss.
const LOGO_TONES = {
  // Black logos, shown in white
  anthropic: 'logo-white',
  openai: 'logo-white',
  elevenlabs: 'logo-white',
  'next.js': 'logo-white',
  'express.js': 'logo-white',

  // Dark logos, lightened while keeping their colours
  aws: 'logo-light',
  'make.com': 'logo-light',
  'nexus forge': 'logo-light',
  'ai insurance': 'logo-light',
  chowside: 'logo-light',
  wayv: 'logo-light-vivid',

  // White box in the image file, blended into the tile
  mongodb: 'logo-light logo-blend',
};

const logoTone = (name = '') => LOGO_TONES[(name || '').trim().toLowerCase()] || '';

export default logoTone;
