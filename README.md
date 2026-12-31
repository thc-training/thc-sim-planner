# THC Sim Planner

Simulator training planner for THC crews on AW139, H145 and H160.

## Features

- **Planner:** weekly REC and VFR/IFR/PC slots. Each slot is Planned (amber) or Confirmed (green).
- **Pilot profiles:** details, fleets, rotation pattern and start date, and training status. Includes a training-plan text you can send to the pilot.
- **Plan windows:** each pilot's target weeks, showing whether they're ON or OFF and how many slots are free.
- **Rotation:** a calendar of every pilot's ON/OFF weeks with their training marked.
- **Lock screen:** 3D films (`film/`) that swap every 90 seconds: the City film, the KAFD film and the old KAFD view in 3D. The original drawn lock screen, with its six flight stories, can be chosen at any time ("Original"). One can be kept permanently (Settings → Login & security → Lock screen). On 31 December and 1 January a New Year show joins them. Films load only while the app is locked; a computer without 3D graphics keeps the drawn KAFD scene. KAFD building outlines, roads and tracks: © OpenStreetMap contributors, ODbL.
- **Settings:** slots and weeks for each fleet, the rotation rule, CSV export, and backup / restore.

The app is plain HTML and JavaScript and needs no server or build step. It installs as an app (PWA) on desktop and phone.

## Put it on GitHub Pages

1. On github.com, create a new repository, for example `thc-sim-planner`. A private repository needs a paid plan for Pages, so make it public if you're on the free plan.
2. Upload every file in this folder, including `.nojekyll`, `data.json`, `sw.js`, `manifest.webmanifest` and the `icons` folder. Either drag them into "Add file → Upload files", or push from a terminal:
   ```
   git remote add origin https://github.com/<your-user>/thc-sim-planner.git
   git push -u origin main
   ```
3. Go to **Settings → Pages → Build and deployment → Source: Deploy from a branch**, then pick **main** and **/ (root)**, and press Save.
4. After a minute the app is live at `https://<your-user>.github.io/thc-sim-planner/`.

## Install it as an app

- **Desktop Chrome or Edge:** open the link, then click the install icon in the address bar.
- **iPhone:** open the link in Safari, then Share → Add to Home Screen.
- **Android:** open the link in Chrome, then ⋮ → Install app.

## Where your data lives

- Data is saved **in the browser on each device** (localStorage). Nothing goes to a server, and **no crew data is stored in this repository**, so it's safe to make it public.
- On first run the app is empty. Open **Settings → Import backup** and choose your backup file, for example `thc-sim-planner-backup-2026-12-13.json`. It loads all pilots, bookings and settings.
- To bring in later changes from the Claude version, open Settings there and press **Copy all data (JSON)**. Then in this app go to Settings, paste into the box and press **Import from pasted text**.
- To back up, or to move to another device, use **Download backup file** and then **Import backup**.
- Clearing the browser's site data erases the planner on that device, so download a backup regularly.
- Don't commit your backup files to the repository.
