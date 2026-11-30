export const SITE_URL = 'https://xtreme-iptv-guide.com';
export const WHATSAPP_NUMBER = '212604034330';
export const WHATSAPP_DISPLAY = '+212 604 034 330';
export const EMAIL = 'info@xtreme-iptv-guide.com';

const SITE_DOMAIN = SITE_URL.replace(/^https?:\/\//, '').replace(/\/+$/, '');

export const TRIAL_MESSAGE =
  'hello xtreme-iptv-guide.com, I want to start my 24-hour free trial.';

export const BUY_MESSAGE =
  'hello xtreme-iptv-guide.com, I want to buy a subscription.';

export function waLink(message: string): string {
  // Every WhatsApp button keeps the exact message it was given — Buy buttons
  // open with the buy message, trial buttons with the trial message, and
  // support / order buttons with their own message. The greeting is
  // normalised to the required "hello <domain>, " prefix.
  const body = message
    .replace(/^\s*(?:Hello|Hi|Hey)\s+Xtreme\s+IPTV\s+Guide\s*,?\s*/i, '')
    .replace(/^\s*hello\s+xtreme-iptv-guide\.com\s*,?\s*/i, '')
    .trim();
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`hello ${SITE_DOMAIN}, ${body}`)}`;
}

export const TRIAL_LINK = waLink(TRIAL_MESSAGE);
export const BUY_LINK = waLink(BUY_MESSAGE);

/** Plan-specific Buy link: names the tier, plan and price, e.g.
 * "hello xtreme-iptv-guide.com, I want to buy the Premium 12 months plan ($99.99)."
 * Pricing rows must use this — never the generic BUY_LINK — so the seller
 * knows exactly which plan the buyer wants. */
export function buyLink(tier: 'Basic' | 'Premium', plan: Plan): string {
  return waLink(`I want to buy the ${tier} ${plan.name} plan ($${plan.price.toFixed(2)}).`);
}

export type Plan = {
  name: string;
  months: string;
  price: number;
  perMonth?: string;
  devices: number;
};

export const PREMIUM_PLANS: Plan[] = [
  { name: '1 month', months: '1 mo', price: 19.99, devices: 1 },
  { name: '3 months', months: '3 mo', price: 49.99, perMonth: '$16.66/mo', devices: 1 },
  { name: '6 months', months: '6 mo', price: 79.99, perMonth: '$13.33/mo', devices: 1 },
  { name: '12 months', months: '12 mo', price: 99.99, perMonth: '$8.33/mo', devices: 1 },
  { name: '12 months — 2 devices', months: '12 mo', price: 159.99, devices: 2 },
  { name: '12 months — 3 devices', months: '12 mo', price: 224.99, devices: 3 },
  { name: '12 months — 4 devices', months: '12 mo', price: 269.99, devices: 4 },
];

export const BASIC_PLANS: Plan[] = [
  { name: '1 month', months: '1 mo', price: 14.99, devices: 1 },
  { name: '3 months', months: '3 mo', price: 24.99, perMonth: '$8.33/mo', devices: 1 },
  { name: '6 months', months: '6 mo', price: 39.99, perMonth: '$6.66/mo', devices: 1 },
  { name: '12 months', months: '12 mo', price: 59.99, perMonth: '$4.99/mo', devices: 1 },
  { name: '12 months — 2 devices', months: '12 mo', price: 109.99, devices: 2 },
  { name: '12 months — 3 devices', months: '12 mo', price: 159.99, devices: 3 },
  { name: '12 months — 4 devices', months: '12 mo', price: 199.99, devices: 4 },
];

export const PREMIUM_FEATURES = [
  '57,000+ live channels',
  '185,000+ movies',
  '49,000+ series',
  'NFL, NBA, UFC, boxing PPV & Champions League',
  'All sports & PPV included',
  'HBO, Showtime, Starz & premium channels',
  'TV guide (EPG)',
  'HD / FHD / 4K / 8K quality',
  'Fast, stable streaming',
  'WhatsApp support',
];

export const BASIC_FEATURES = [
  '10,000+ channels',
  '80,000 VOD (movies & series)',
  'NFL, NBA & Champions League',
  'EPG TV guide',
  'Free updates',
  'WhatsApp support',
  'HD / FHD',
  'All devices',
];

export const CHANNELS = [
  'ABC', 'NBC', 'CBS', 'FOX', 'ESPN', 'ESPN2', 'NFL Network', 'NBA TV',
  'HBO', 'Showtime', 'Starz', 'Cinemax', 'TNT', 'TBS', 'AMC', 'FX',
  'NBC Sports', 'CBS Sports', 'FOX Sports 1', 'beIN Sports', 'DAZN', 'Paramount+',
];

export type DeviceGuide = {
  id: string;
  name: string;
  note: string;
  app: string;
  steps: string[];
};

export const DEVICES: DeviceGuide[] = [
  {
    id: 'firestick', name: 'Amazon Firestick / Fire TV', note: 'Fire TV Stick, Stick 4K, Stick 4K Max and Fire TV Cube.',
    app: 'IBO Pro Player via Downloader (ask on WhatsApp for the current code)',
    steps: [
      "Settings → My Fire TV → Developer Options → turn on 'Apps from Unknown Sources'.",
      'Install the Downloader app from the Amazon Appstore and open it.',
      'Download IBO Pro Player via Downloader (ask on WhatsApp for the current code) and press Go to start the download.',
      'Install IBO Pro Player, open the app and copy the MAC address + key shown on screen.',
      'Send the MAC + key to us on WhatsApp — we activate your playlist, then restart the app.',
    ],
  },
  {
    id: 'smart-tv', name: 'Smart TV', note: 'Samsung (Tizen) and LG (webOS) Smart TVs.',
    app: 'IBO Player / Smart IPTV from your TV app store',
    steps: [
      'Open the app store on your Samsung or LG TV and install IBO Player.',
      'Open IBO Player and note the MAC address + key shown on screen.',
      'Send the MAC + key to us on WhatsApp and we activate your playlist.',
      'Restart IBO Player — your channels and VOD load automatically.',
      'Use the TV remote to browse live TV, movies and series.',
    ],
  },
  {
    id: 'android', name: 'Android phone / tablet', note: 'All Android phones and tablets.',
    app: 'IPTV Smarters Pro / TiviMate',
    steps: [
      'Install IPTV Smarters Pro from Google Play.',
      'Choose "Login with Xtream Codes API".',
      'Enter the username, password and server URL we send you on WhatsApp.',
      'Tap Add User and wait for the channels and EPG to load.',
      'Start watching — favorites and catch-up are built in.',
    ],
  },
  {
    id: 'android-tv', name: 'Android TV / Google TV', note: 'Android TV boxes, Google TV Streamer, Chromecast with Google TV.',
    app: 'TiviMate',
    steps: [
      'Install TiviMate from Google Play on your Android TV.',
      'Open TiviMate and choose Add Playlist, then Xtream Codes login.',
      'Enter the username, password and server URL we send you on WhatsApp.',
      'Let the playlist and EPG update, then browse the TV guide.',
      'Add favorites so your top channels are one click away.',
    ],
  },
  {
    id: 'iphone', name: 'iPhone / iPad', note: 'iOS and iPadOS devices.',
    app: 'IPTV Smarters Pro / GSE Smart IPTV',
    steps: [
      'Install IPTV Smarters Pro from the App Store.',
      'Choose "Login with Xtream Codes API".',
      'Enter the username, password and server URL we send you on WhatsApp.',
      'Tap Add User and let the guide load.',
      'Watch live TV anywhere — over Wi-Fi or mobile data.',
    ],
  },
  {
    id: 'apple-tv', name: 'Apple TV', note: 'Apple TV 4K and Apple TV HD.',
    app: 'IPTV Smarters Pro / iPlayTV',
    steps: [
      'Install your IPTV player from the App Store on Apple TV.',
      'Open the app and choose Xtream Codes login.',
      'Enter the username, password and server URL we send you on WhatsApp.',
      'Wait for the playlist and EPG to load.',
      'Browse the guide with the Siri Remote.',
    ],
  },
  {
    id: 'mac', name: 'Mac', note: 'macOS computers and laptops.',
    app: 'IPTV Smarters Pro / VLC',
    steps: [
      'Install IPTV Smarters Pro for Mac or open VLC.',
      'Log in with the Xtream Codes details we send you on WhatsApp.',
      'Let the channel list and EPG load.',
      'Use full screen for the big-picture experience.',
      'Message us on WhatsApp if a channel needs updating.',
    ],
  },
  {
    id: 'windows', name: 'Windows', note: 'Windows 10 and 11 computers and laptops.',
    app: 'IPTV Smarters Pro / VLC / MyIPTV Player',
    steps: [
      'Install IPTV Smarters Pro for Windows.',
      'Log in with the Xtream Codes details we send you on WhatsApp.',
      'Let the playlist and EPG load.',
      'Pin the app to the taskbar for one-click TV.',
      'For 4K, use a wired (Ethernet) connection where possible.',
    ],
  },
  {
    id: 'mag', name: 'MAG box', note: 'MAG 524, MAG 540 and other MAG boxes.',
    app: 'Built-in portal (Stalker)',
    steps: [
      'Go to Settings → System Settings → Servers → Portals.',
      'Enter the portal URL we send you on WhatsApp.',
      'Restart the box and let the portal load.',
      'Your channels load in the built-in interface.',
      'If the portal does not load, send your MAC address to us on WhatsApp.',
    ],
  },
  {
    id: 'enigma2', name: 'Enigma2', note: 'Enigma2 satellite receivers.',
    app: 'Xtream Codes / M3U bouquet',
    steps: [
      'Send your device details to us on WhatsApp and we get your line ready.',
      'We send the playlist / bouquet file to your receiver.',
      'Upload the bouquet to your Enigma2 box and restart it.',
      'The channels show in your bouquet list.',
      'Message us on WhatsApp if a bouquet needs updating.',
    ],
  },
  {
    id: 'formuler', name: 'Formuler', note: 'Formuler Z11 Pro Max and other Formuler boxes.',
    app: 'MYTVOnline',
    steps: [
      'Open MYTVOnline on your Formuler box.',
      'Choose Add Portal and enter the portal details we send you on WhatsApp.',
      'Connect and let the playlist load.',
      'Browse live TV, VOD and EPG in MYTVOnline.',
      'Use the remote to set up favorites and recordings.',
    ],
  },
  {
    id: 'nvidia', name: 'Nvidia Shield', note: 'Nvidia Shield TV and Shield TV Pro.',
    app: 'TiviMate',
    steps: [
      'Install TiviMate from Google Play on your Shield.',
      'Open TiviMate and add a playlist with Xtream Codes login.',
      'Enter the username, password and server URL we send you on WhatsApp.',
      'Let the EPG update and enjoy 4K streaming.',
      'The Shield handles 4K and upscaling better than any other box.',
    ],
  },
  {
    id: 'roku', name: 'Roku', note: 'Roku sticks and Roku TVs.',
    app: 'Screen mirroring / casting',
    steps: [
      'Roku does not run IPTV player apps directly — use screen mirroring instead.',
      'Install IPTV Smarters Pro on your phone or tablet.',
      'Log in with the details we send you on WhatsApp.',
      'Cast or mirror your phone screen to your Roku.',
      'For the best experience, use a Firestick or Android TV box on the same TV.',
    ],
  },
];

export const HOME_FAQ = [
  { q: 'What is Xtreme IPTV Guide?', a: 'Xtreme IPTV Guide is an independent, step-by-step setup and troubleshooting guide for Xtreme IPTV. It walks you through installing the service on Firestick, Smart TV, Android TV, Apple TV, Roku, Windows and more, fixing login and buffering problems, and getting the best 4K picture — with WhatsApp support if you get stuck.' },
  { q: 'How long does it take to set up Xtreme IPTV?', a: 'Most setups take 10 to 15 minutes: install your player app, enter the login details we send you on WhatsApp, and let the channels and TV guide load. Firestick takes a few minutes longer because you install the player through Downloader first. Our install page lists every device step by step.' },
  { q: 'How does the free 24-hour trial work?', a: 'Message us on WhatsApp and we activate a free 24-hour trial — no card details needed. Use the trial to follow any guide on this site on your own TV, test every channel, every sport and every movie in the evening, and only pay once you are convinced.' },
  { q: 'What is the difference between Basic and Premium?', a: 'Basic gives you 10,000+ channels and 80,000 VOD in HD/FHD from $14.99/month. Premium gives you 57,000+ channels, 185,000 VOD, 4K/8K, all sports and PPV, plus HBO, Showtime and Starz from $19.99/month. The setup steps are the same on both plans.' },
  { q: 'Which devices can I set Xtreme IPTV up on?', a: 'Firestick, Fire TV, Samsung and LG Smart TVs, Android TV, Android and iOS phones and tablets, Apple TV, Windows, Mac, MAG, Enigma2, Formuler, Nvidia Shield and Roku (via mirroring). Every device has its own guide on this site.' },
  { q: 'Xtreme IPTV is not working — where do I start?', a: 'Start with our troubleshooting guide: check your internet connection, restart the app and the device, confirm your login details are typed exactly as sent, and refresh the playlist and EPG. If a single channel fails while the rest work, it is usually a source issue, not your setup. Message us on WhatsApp and we check your line.' },
  { q: 'Is the free trial really free?', a: 'Yes. The 24-hour trial costs nothing and needs no card details. Message us on WhatsApp and we activate full Premium access for 24 hours — every channel, every movie, every game — and you pay nothing unless you decide to subscribe afterwards.' },
  { q: 'What happens after the 24 hours are up?', a: 'Nothing automatic. The trial simply ends — no charge, no card on file, nothing to cancel. If you liked it, message us again and pick a plan: Premium from $19.99 a month or Basic from $14.99. If not, walk away; we will not chase you.' },
  { q: 'How do I activate the free trial?', a: 'Tap any "Start free trial" button on this site — it opens WhatsApp with the trial message already written. Send it, tell us which device you use, and we activate your 24-hour trial, usually within a few minutes, and send your login details.' },
  { q: 'Is Xtreme IPTV Guide a scam?', a: 'We understand the worry — plenty of IPTV sellers ask you to pay before you see anything. We do the opposite: you pay nothing first. Start the free 24-hour trial, test the real service on your own TV, check the channels and the picture quality yourself, and talk to a real person on WhatsApp if anything looks wrong. If it is not for you, walk away — no card was ever taken, so there is nothing to cancel.' },
];
