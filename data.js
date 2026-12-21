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
    bio: 'I bring things to life through code... Mostly small tools for problems I keep running into, and TximTxom, a card game you can play in the browser. I also make music as Kxng Nox.',
    bioSecondary: "I wanted to say something more meaningful here, but I think there is a character lim",
    facts: [
      ['Location', 'Nowhere to be found'],
    ],
    contactHeading: 'Find me',
  },

  /* Profile links in the About window. "icon" is shown in the button. */
  contacts: [
    { label: 'GitHub', icon: 'images/platforms/github.svg', href: 'https://github.com/badjuice' },
    { label: 'GitLab', icon: 'images/platforms/gitlab.svg', href: 'https://gitlab.com/badjuice' },
    { label: 'SoundCloud', icon: 'images/platforms/soundcloud.svg', href: 'https://soundcloud.com/kxngnox/tracks' },
    { label: 'YouTube', icon: 'images/platforms/youtube.svg', href: 'https://www.youtube.com/@kxngnox/videos' },
    { label: 'Spotify', icon: 'images/platforms/spotify.svg', href: 'https://open.spotify.com/artist/5e2sqvZ9YXV64MDcFupsWb' },
    { label: 'Instagram', icon: 'images/platforms/instagram.svg', href: 'https://www.instagram.com/kxngnox/' },
  ],

  startMenu: { label: 'Start', icon: 'start', banner: 'Nox Fortes', shutdown: true },

  /* Desktop icons, in order. Each opens a window ("open") or a link ("href"). */
  desktop: [
    { label: 'About Me', icon: 'computer', open: 'about' },
    { label: 'Projects', icon: 'folder', open: 'projects' },
    { label: 'Music', icon: 'music', open: 'music' },
    { label: 'Snake', icon: 'joystick', open: 'snake' },
    { label: 'PCFR', icon: 'images/pcfr.png', href: '/pcfr/' },
    { label: 'TximTxom', icon: 'images/tximtxom.png', href: 'https://badjuice.github.io/tximtxom/', external: true },
    { label: 'Katxupi', icon: 'images/katxupi.png', href: 'https://katxupi-react.vercel.app/', external: true },
  ],

  /* Windows. The key is the window id used by "open" above.
   * type: about | articles | projects | music | gallery | table | snake | text
   * Optional on every window: width, height, x, y, resizable, openOnLoad,
   * fit (narrower than "width" when there isn't room for it right of x),
   * center (middle of the desktop) */
  windows: {
    about: { type: 'about', title: 'About Me', icon: 'computer', width: 580, center: true, openOnLoad: true },
    projects: { type: 'projects', title: 'C:\\Dev\\Projects', icon: 'folder', width: 860, x: 120, y: 20, fit: true, allLabel: 'All' },
    music: { type: 'music', title: 'C:\\Music', icon: 'music', width: 520 },
    snake: { type: 'snake', title: 'Snake.exe', icon: 'joystick', width: 310, resizable: false },
  },

  /* Projects window, in this order. "repo" is the GitHub repo name. Optional:
   * name, description, tags, url, play (adds a Play button), pixel (keeps
   * pixel-art logos sharp). Without an "image" a card shows a folder. */
  projects: [
    { repo: 'tximtxom', name: 'TximTxom', image: 'images/logos/tximtxom.png', pixel: true, category: 'Games', play: 'https://badjuice.github.io/tximtxom/' },
    { repo: 'salandreas', name: 'Salandreas', image: 'images/logos/salandreas.png', pixel: true, category: 'Games' },
    { repo: 'snag', image: 'images/logos/snag.png', category: 'Browser' },
    { repo: 'EpicLibraryToolExplode', image: 'images/logos/EpicLibraryToolExplode.png', category: 'Tools' },
    { repo: 'noesis', name: 'Noesis', image: 'images/logos/noesis.png', pixel: true, category: 'Tools' },
    { repo: 'TabsExplode', image: 'images/logos/TabsExplode.png', category: 'Browser' },
    { repo: 'scrollshot', image: 'images/logos/scrollshot.png', category: 'Browser' },
    { repo: 'url2pdf', image: 'images/logos/url2pdf.png', pixel: true, category: 'Tools' },
    { repo: 'twitter-media-downloader', image: 'images/logos/twitter-media-downloader.png', category: 'Browser' },
    { repo: 'reddit-media-downloader', image: 'images/logos/reddit-media-downloader.png', category: 'Browser' },
    { repo: 'sketchplanations-reader', image: 'images/logos/sketchplanations-reader.png', category: 'Android' },
    { repo: 'SketchplanationsExplode', image: 'images/logos/SketchplanationsExplode.png', category: 'Android' },
    { repo: 'fsck_you', image: 'images/logos/fsck_you.png', pixel: true, category: 'Tools' },
  ],

  /* Music window: one block per heading. "art" is the cover, "platform" the
   * site it opens on (its logo sits on the cover), "credit" an optional
   * tooltip line such as the track I'm on. */
  music: [
    {
      heading: 'My releases',
      items: [
        { title: 'The Box Vol. II', artist: 'Kxng Nox', year: 2023, tracks: 33, art: 'images/music/the-box-vol-ii.jpg', platform: 'soundcloud', url: 'https://soundcloud.com/kxngnox/sets/the-box-vol-ii' },
        { title: 'The Box Vol. I - 2014 Lost Records', artist: 'Kxng Nox', year: 2022, tracks: 23, art: 'images/music/the-box-vol-i.jpg', platform: 'soundcloud', url: 'https://soundcloud.com/kxngnox/sets/the-box-vol-i-2014-lost-records' },
      ],
    },
    {
      heading: "Projects I'm on",
      items: [
        { title: '24 HOURS OVERSEAS', artist: 'ACe', year: 2024, tracks: 12, credit: 'WE OUTSIDE (feat. Kxng Nox & Dace)', art: 'images/music/24-hours-overseas.jpg', platform: 'audiomack', url: 'https://audiomack.com/aceyokwe/album/24-hours-overseas' },
        { title: 'L05TF1L35', artist: 'T3NSHI', year: 2022, tracks: 17, art: 'images/music/l05tf1l35.jpg', platform: 'soundcloud', url: 'https://soundcloud.com/t3nshii/sets/l05tf1l3s' },
      ],
    },
  ],

  /* Public repos that should not appear in the Projects window. */
  hideRepos: ['badjuice', 'badjuice.github.io', 'elsa-document-management', 'ocelot-demo'],
};
