# DevDash — Personal Developer Dashboard

A clean, fast personal dashboard for developers. Built with React + Tailwind CSS.

![DevDash Preview](https://via.placeholder.com/1200x630/0f0f11/6ee7b7?text=DevDash)

## Features

- **Profile** — Name, title, bio, links (GitHub, Twitter, website) — all editable, saved locally
- **GitHub Stats** — Public repos, followers, top repos by stars, contribution graph (via public API)
- **Weather** — Live weather for any city via [Open-Meteo](https://open-meteo.com) (free, no API key)
- **Tasks** — Add/complete/delete tasks with priority levels, filter by status
- **Quick Notes** — Persistent scratch pad, autosaved to localStorage
- **Bookmarks** — Categorized bookmark manager with favicons
- **Dark/Light Mode** — Persistent theme toggle

## Stack

| Technology | Purpose |
|---|---|
| React 18 | UI framework |
| Tailwind CSS | Styling |
| localStorage | Persistent state |
| GitHub REST API | User stats & repos |
| Open-Meteo API | Weather (no key needed) |
| Open-Meteo Geocoding | City → coordinates |

## Getting Started

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/dev-dashboard.git
cd dev-dashboard

# Install dependencies
npm install

# Start development server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view it.

## Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or connect your GitHub repo at [vercel.com](https://vercel.com) for automatic deployments on push.

## Project Structure

```
src/
├── components/
│   ├── Profile.jsx       # Editable profile card
│   ├── GitHubStats.jsx   # GitHub API integration
│   ├── Weather.jsx       # Open-Meteo weather widget
│   ├── Tasks.jsx         # Task manager with priorities
│   ├── Bookmarks.jsx     # Bookmark manager
│   ├── QuickNotes.jsx    # Persistent notes pad
│   └── Clock.jsx         # Live clock + greeting
├── hooks/
│   ├── useLocalStorage.js  # Generic localStorage hook
│   └── useDarkMode.js      # Dark mode with persistence
├── App.jsx               # Root layout + dark mode
└── index.css             # Tailwind + CSS variables
```

## Roadmap / Add Over Time

- [ ] Keyboard shortcuts (⌘K command palette)
- [ ] Drag-and-drop widget reordering
- [ ] Custom widgets (RSS feed, Hacker News, etc.)
- [ ] Analytics (session time, tasks completed per day)
- [ ] GitHub Copilot / AI quick chat widget
- [ ] Pomodoro timer
- [ ] Calendar integration

## License

MIT
