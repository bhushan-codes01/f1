# Race Weekend Lab

**One historical Formula 1 workspace for pace analysis, lap coaching, race summaries, outcome evaluation and evidence-linked questions.**

[![Netlify Status](https://img.shields.io/badge/deploy-Netlify-00C7B7?logo=netlify&logoColor=white)](https://www.netlify.com/)

> FastF1 is an historical data source. This project does not provide live telemetry or future-race predictions.

## Project map

| Tool | Route | Status |
|---|---|---|
| Race Data Dashboard | [`/dashboard`](#race-data-dashboard) | Implemented with labeled demo fixture |
| AI Driver Coach | [`/coach`](#ai-driver-coach) | Implemented with labeled trace fixture |
| Automated Race Summariser | [`/report`](#automated-race-summariser) | Implemented with verified-export pending state |
| Race Outcome Predictor | [`/predictions`](#race-outcome-predictor) | Evaluation interface; metrics `[N]` |
| F1 Knowledge Chatbot | [`/ask`](#f1-knowledge-chatbot) | Parameterised template guardrails |

```mermaid
flowchart LR
    GH["GitHub Actions<br/>scheduled refresh"] --> FF["FastF1 3.10.0"]
    FF --> CACHE["Cached historical data"]
    CACHE --> EXPORT["Validated exports"]
    EXPORT --> DATA["JSON, Parquet and SQLite"]
    DATA --> NET["Netlify static site"]
    NET --> UI["React + TypeScript"]
    UI --> FN["Read-only Ask function"]
    FN --> DB["SQLite"]
```

## Screenshots

Screenshot and GIF placeholders will be captured after public deployment.

## Race Data Dashboard

The dashboard opens on the 2024 Italian Grand Prix with Charles Leclerc and Oscar Piastri selected. It demonstrates:

- Shared race and driver controls
- URL persistence for shared links
- Lap-time chart and matching readable table
- Historical/FastF1 data labeling
- Final-stint controls, tyre-age summary, pace trends and matching lap evidence
- Explicit data-source and missing-data limitations

## AI Driver Coach

Planned: compare historical braking, throttle application and approximate racing line for two selected laps and a corner. Every observation will point back to telemetry evidence. This is not live simulator telemetry.

## Automated Race Summariser

Planned: generate an evidence-linked one-minute report covering valid fastest laps, overtakes, pit-cycle position changes, tyre strategies and race-control events.

## Race Outcome Predictor

Planned: evaluate a pre-race finishing-position model using chronological splits and compare it with grid-position and recent-form baselines. No future accuracy claim is made until held-out metrics are measured.

## F1 Knowledge Chatbot

Planned: approved, parameterised query templates over verified SQLite data. The function will allow only validated `SELECT` statements and return SQL, rows, source and refresh information.

## Data source and refresh

FastF1 provides historical Formula 1 timing and session data. The refresh pipeline must run in GitHub Actions, not in a browser. A successful refresh exports verified data and updates a manifest. A failed refresh leaves the last verified dataset and timestamp unchanged.

The scheduled workflow runs weekly and can be triggered manually. The site never starts a FastF1 download.

## Windows setup

Requirements:

- Python 3.14 or a FastF1-compatible interpreter verified in this repository
- Node.js 24.14.1 or newer compatible Node 24 release
- npm 11.11.0 or newer
- Git 2.53.0 or newer

```powershell
git clone https://github.com/bhushan-codes01/f1.git
cd f1

py -0p
py -3.14 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
python -m pip install -r pipeline\requirements.txt

npm --prefix web install
npm --prefix web run dev
```

Open the local Vite URL, normally `http://localhost:5173/dashboard`.

## Test and build

```powershell
python -m pytest tests\pipeline
npm --prefix web run test
npm --prefix web run build
```

## Netlify deployment

The repository includes `netlify.toml` with:

- Build command: `npm run build` (installs from `web/package-lock.json`, then builds)
- Publish directory: `web/dist`
- Functions directory: `netlify/functions`
- Client-side route redirect to `index.html`

Connect the GitHub repository to one Netlify site. Do not add secrets to source. Future chatbot provider credentials belong in Netlify environment variables.

The Ask function size should remain small: static templates, read-only SQLite access and no ML runtime in the function bundle.

### Netlify Chrome deployment

1. Import `bhushan-codes01/f1` in Netlify.
2. Leave the build command as `npm run build`.
3. Set publish directory to `web/dist`.
4. Set Node to `24`.
5. Deploy the `main` branch.
6. Verify `/dashboard`, `/coach`, `/report`, `/predictions`, and `/ask` directly after deployment.

## Live links

Live URLs will be added after the first public Netlify deployment:

- [Dashboard](/dashboard)
- [Coach](/coach)
- [Report](/report)
- [Predictions](/predictions)
- [Ask](/ask)

## Limitations and future work

- The dashboard uses a labeled demonstration fixture until race timing export is verified.
- The predictor is not implemented and no held-out metrics exist yet.
- - The coach, report and chatbot currently expose labeled fixture or pending states until a verified export is available.
- Simulator telemetry and live timing are future extensions only.
- Netlify and GitHub free tiers can impose build, bandwidth and function limits.
