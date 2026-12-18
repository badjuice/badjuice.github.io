/* ============================================================
 *  Everything personal on the site lives here: edit, then reload.
 *
 *  - Project descriptions, languages and links come from repos.js,
 *    which tools/snapshot.mjs writes from GitHub. The list below only
 *    sets the order, the tab and the logo. New public repos show up by
 *    themselves at the end of the window.
 *  - "icon" accepts a built-in name (computer, notepad, folder, paint,
 *    book, mail, joystick, globe, chart, image, settings, calculator,
 *    music, start) or any image path / URL.
 *  - index.html?edit opens a Control Panel that edits this data in the
 *    browser and downloads a new data.js.
 * ============================================================ */
window.SITE = {
  meta: {
    title: 'Nox Fortes · badjuice',
    lang: 'en',
    wallpaper: '',                 // empty: use the colours in theme.css
    wallpaperImage: '',
    uiScale: 1.3,                  // window zoom on desktop screens (1 = classic size)
    clock: '24h',
  },

  owner: {
    name: 'Nox Fortes',
    photo: 'images/avatar.png',
    bio: 'I bring things to life through code... Mostly small tools for problems I keep running into, and lately a card game you can play in the browser.',
    bioSecondary: "I wanted to say something more meaningful here, but I think there is a character lim",
    facts: [
      ['Handle', '@badjuice'],
      ['Location', 'Nowhere to be found'],
      ['On GitHub since', '2017'],
    ],
    contactHeading: 'Find me',
    skillsHeading: 'I write',
  },

  contacts: [
    { label: 'GitHub', href: 'https://github.com/badjuice' },
    { label: 'All repositories', href: 'https://github.com/badjuice?tab=repositories' },
  ],

  skills: ['C#', 'TypeScript', 'JavaScript', 'PowerShell', 'Python', 'Kotlin'],

  startMenu: { label: 'Start', icon: 'start', banner: 'Nox Fortes', shutdown: true },

  /* Desktop icons, in order. Each opens a window ("open") or a link ("href"). */
  desktop: [
    { label: 'About Me', icon: 'computer', open: 'about' },
    { label: 'Projects', icon: 'folder', open: 'projects' },
    { label: 'TximTxom', icon: 'images/logos/tximtxom.png', href: 'https://badjuice.github.io/tximtxom/', external: true },
    { label: 'Snake', icon: 'joystick', open: 'snake' },
    { label: 'GitHub', icon: 'globe', href: 'https://github.com/badjuice', external: true },
  ],

  /* Windows. The key is the window id used by "open" above.
   * type: about | articles | projects | gallery | table | snake | text
   * Optional on every window: width, height, x, y, resizable, openOnLoad,
   * fit (narrower than "width" when there isn't room for it right of x) */
  windows: {
    about: { type: 'about', title: 'Welcome - Nox Fortes', icon: 'computer', width: 330, x: 120, y: 20, openOnLoad: true },
    projects: { type: 'projects', title: 'C:\\Dev\\Projects', icon: 'folder', width: 860, x: 565, y: 20, fit: true, allLabel: 'All', openOnLoad: true },
    snake: { type: 'snake', title: 'Snake.exe', icon: 'joystick', width: 310, resizable: false },
  },

  /* Projects window, in this order. "repo" is the GitHub repo name. Optional:
   * name, description, tags, url, play (adds a Play button), pixel (keeps
   * pixel-art logos sharp). Without an "image" a card shows a folder. */
  projects: [
    { repo: 'tximtxom', name: 'TximTxom', image: 'images/logos/tximtxom.png', pixel: true, category: 'Games', play: 'https://badjuice.github.io/tximtxom/' },
    { repo: 'EpicLibraryToolExplode', image: 'images/logos/EpicLibraryToolExplode.png', category: 'Tools' },
    { repo: 'TabsExplode', image: 'images/logos/TabsExplode.png', category: 'Browser' },
    { repo: 'url2pdf', image: 'images/logos/url2pdf.png', pixel: true, category: 'Tools' },
    { repo: 'scrollshot', image: 'images/logos/scrollshot.png', category: 'Browser' },
    { repo: 'twitter-media-downloader', image: 'images/logos/twitter-media-downloader.png', category: 'Browser' },
    { repo: 'reddit-media-downloader', image: 'images/logos/reddit-media-downloader.png', category: 'Browser' },
    { repo: 'sketchplanations-reader', image: 'images/logos/sketchplanations-reader.png', category: 'Kotlin' },
    { repo: 'SketchplanationsExplode', image: 'images/logos/SketchplanationsExplode.png', category: 'Kotlin' },
    { repo: 'fsck_you', image: 'images/logos/fsck_you.png', pixel: true, category: 'Tools' },
    { repo: 'elsa-document-management', image: 'images/logos/elsa-document-management.png', pixel: true, category: '.NET' },
    { repo: 'ocelot-demo', image: 'images/logos/ocelot-demo.png', pixel: true, category: '.NET' },
  ],

  /* Public repos that should not appear in the Projects window. */
  hideRepos: ['badjuice', 'badjuice.github.io'],
};
