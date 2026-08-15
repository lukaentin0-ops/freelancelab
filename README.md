# FreelanceLab

A learning and practice application to become freelance-ready.

## Overview

FreelanceLab is designed to help you learn, practice, and become ready for beginner remote freelance work.
It focuses on learning by doing through interactive exercises, simulated client tasks, and practice projects.

## Features

- **Dashboard**: Track your progress across skills and modules
- **Modules**: Structured learning paths for various freelance skills
- **Portfolio**: Build and showcase your freelance projects
- **Client Simulation Mode**: Practice with realistic client assignments (to be implemented)
- **Progress Tracking**: Monitor your skill levels and completion rates
- **PWA Capabilities**: Installable as a desktop/application (Progressive Web App)

## Modules Planned

1. Microsoft Word / Google Docs
2. Microsoft Excel / Google Sheets
3. Basic Bookkeeping
4. Virtual Assistant Skills
5. Professional Communication
6. Business Administration
7. AI for Business
8. AI Automation
9. Data Analysis
10. Python for Freelancing
11. Basic Website/Technical Support
12. Freelancing Itself

## Getting Started

### Local Development

1. Clone or download this repository
2. Navigate to the FreelanceLab folder:
   ```bash
   cd /c/Users/User/freelancelab
   ```
3. Start the local development server:
   ```bash
   python -m http.server 8000
   ```
4. Navigate to `http://localhost:8000` in your browser

### Production Installation (PWA)

Once deployed to a hosting service (like GitHub Pages, Netlify, etc.), you can install FreelanceLab as an application:

1. Visit the deployed URL (e.g., `https://yourusername.github.io/freelancelab/`)
2. Look for the install button in your browser's address bar (usually a "+" or download icon)
3. Click "Install" to add FreelanceLab to your desktop/applications menu
4. Launch FreelanceLab like any other application - no need to start a server manually

## PWA Features Added

- **Web App Manifest** (`manifest.json`): Defines app name, icons, theme colors, and installation behavior
- **Service Worker** (`service-worker.js`): Caches application files for offline availability and faster loading
- **Manifest Link**: Added to `index.html` to connect the app to its manifest
- **Service Worker Registration**: Added to `app.js` to activate caching functionality

## Development

This is a frontend PWA built with HTML, CSS, and JavaScript.
Future enhancements will include:
- Backend for saving progress
- Interactive exercises within each module
- Client simulation engine
- Portfolio project builder
- Freelance-readiness assessments

## Important Notes

- This application is separate from Stephie AI Tutor and StephieLifeOS
- Focus is on practical skills through doing, not just watching or reading
- Designed to be modular so new skills and modules can be added easily
- The PWA will work best when served over HTTPS (required for service workers in production)
- For local development, HTTP on localhost is sufficient

## File Structure

```
freelancelab/
├── index.html          # Main application file
├── style.css           # Styling
├── app.js              # Application logic + PWA service worker registration
├── manifest.json       # PWA manifest
├── service-worker.js   # PWA service worker for caching
├── icons/              # Application icons (multiple sizes)
├── README.md           # This file
├── .venv/              # Python virtual environment (for local server)
├── backend/            # Future backend functionality
├── frontend/           # Future frontend enhancements
├── verify.py           # Verification script
└── nul                 # Placeholder file
```

## License

MIT