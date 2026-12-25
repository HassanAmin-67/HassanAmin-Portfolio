export type Shot = { src: string; alt: string; note?: string }

export type Project = {
  id: 'smartswitch' | 'tallywise' | 'prayer-tracker' | 'job-fit' | 'movie-search'
  title: string
  kind: string
  line: string
  about: string
  points: string[]
  tags: string[]
  code: string | null
  shape: 'phone' | 'wide'
  shots: Shot[]
}

export const projects: Record<Project['id'], Project> = {
  smartswitch: {
    id: 'smartswitch',
    title: 'SmartSwitch',
    kind: 'Final year project, team of three',
    line: 'Turn on the lights from your phone, with no internet.',
    about:
      'Most smart home devices stop working when the internet does. SmartSwitch keeps going, because the phone and the switch talk to each other over the router at home.',
    points: [
      'A Flutter app and a web page send the command over the local router.',
      'An ESP8266 microcontroller receives it and switches the right relay.',
      'We wired the board ourselves, with relays for lights, fans and sockets.',
    ],
    tags: ['ESP8266', 'Flutter', 'Relay modules', 'Local network'],
    code: null,
    shape: 'phone',
    shots: [
      { src: '/projects/smartswitch/circuit.webp', alt: 'The SmartSwitch board with an ESP8266, four relays and a wall switch panel', note: 'The board we built' },
      { src: '/projects/smartswitch/app.webp', alt: 'Concept of the SmartSwitch app with lights and fans for a bedroom', note: 'Concept preview' },
    ],
  },
  tallywise: {
    id: 'tallywise',
    title: 'Tallywise',
    kind: 'Android app',
    line: 'Know where your money goes. Nothing leaves your phone.',
    about:
      'An expense tracker with no account and no internet. Everything is saved in a database on the phone, behind a fingerprint lock.',
    points: [
      'Accounts, transfers, budgets, repeating entries and spending charts.',
      'Money you owe or are owed, with part repayments, interest and due dates.',
      'Backup and restore, and export to Excel or Google Sheets.',
    ],
    tags: ['Flutter', 'Dart', 'SQLite', 'Riverpod'],
    code: 'https://github.com/HassanAmin-67/Tallywise',
    shape: 'phone',
    shots: [
      { src: '/projects/tallywise/home.webp', alt: 'Tallywise home screen with balance, monthly summary and budgets' },
      { src: '/projects/tallywise/charts.webp', alt: 'Tallywise charts of spending by category' },
      { src: '/projects/tallywise/debt.webp', alt: 'Tallywise debt screen with repayment history' },
      { src: '/projects/tallywise/transactions-dark.webp', alt: 'Tallywise transactions in dark mode' },
    ],
  },
  'prayer-tracker': {
    id: 'prayer-tracker',
    title: 'Prayer Tracker',
    kind: 'Android app',
    line: 'Five prayers a day, ticked from the home screen.',
    about:
      'A calm, offline app for the five daily prayers. It works out the prayer times on the phone, so it never needs a connection.',
    points: [
      'A home-screen widget you can tick and undo without opening the app.',
      'A separate reminder for each prayer, from a quiet notification to the full azaan.',
      'A Qibla compass that tells you which way to turn, and warns you when metal is confusing it.',
      'Prayers stay locked until their time arrives, so you can only tick what has started.',
    ],
    tags: ['Flutter', 'Dart', 'Kotlin', 'Android widget'],
    code: 'https://github.com/HassanAmin-67/Prayer-Tracker',
    shape: 'phone',
    shots: [
      { src: '/projects/prayer-tracker/home-screen.webp', alt: "Prayer Tracker home screen with the week and today's prayers" },
      { src: '/projects/prayer-tracker/widget.webp', alt: 'Prayer Tracker widget with five circles to tick' },
      { src: '/projects/prayer-tracker/qibla.webp', alt: 'Prayer Tracker Qibla compass saying which way to turn' },
      { src: '/projects/prayer-tracker/settings.webp', alt: 'Prayer Tracker settings with a reminder for each prayer' },
    ],
  },
  'job-fit': {
    id: 'job-fit',
    title: 'Job Fit Analyzer',
    kind: 'AI agent',
    line: 'Paste a job. The agent scores the match and drafts your first message.',
    about:
      'I built this for my own job search. It reads a job posting, compares it with my background and tells me honestly where I fall short.',
    points: [
      'A public form starts an n8n workflow.',
      'Gemini compares the posting with my background.',
      'The results page shows a fit score, the skill gaps and a draft message.',
    ],
    tags: ['n8n', 'Gemini API', 'Prompt engineering', 'Automation'],
    code: null,
    shape: 'wide',
    shots: [{ src: '/projects/job-fit/preview.webp', alt: 'Concept of the Job Fit Analyzer with a score, skill gaps and a draft message', note: 'Concept preview with sample data' }],
  },
  'movie-search': {
    id: 'movie-search',
    title: 'Movie Search',
    kind: 'Full-stack web app',
    line: 'Find a film, read about it, save your favourites.',
    about:
      'A React app with its own API behind it. Search and details come from TMDB, and favourites are saved in a PostgreSQL database.',
    points: [
      'React and Vite in front, Node.js and Express behind.',
      'PostgreSQL on Supabase, with foreign keys to keep favourites consistent.',
      'Routes, controllers and middleware kept separate, with secrets outside the code.',
    ],
    tags: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Supabase'],
    code: 'https://github.com/HassanAmin-67/Movies_Search_FullStack',
    shape: 'wide',
    shots: [
      { src: '/projects/movie-search/search.webp', alt: 'Movie Search results' },
      { src: '/projects/movie-search/view-details.webp', alt: 'Movie Search film details' },
      { src: '/projects/movie-search/favourites.webp', alt: 'Movie Search saved favourites' },
      { src: '/projects/movie-search/home.webp', alt: 'Movie Search home page' },
    ],
  },
}

export const smaller = [
  { title: 'Asphalt Leaderboard', line: 'Live rankings, charts and PDF export for game tournaments', code: 'https://github.com/HassanAmin-67/Asphalt_Leaderboad' },
  { title: 'WeatherNow', line: 'City search, a 5-day forecast and a background that follows the weather', code: 'https://github.com/HassanAmin-67/WeatherApp' },
  { title: 'Multi-vendor store', line: 'Seller and buyer sides, built with React, Express and MongoDB', code: null },
]
