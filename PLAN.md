# Race Weekend Lab - Implementation Plan

## 1. Goal, scope and non-goals

### Goal
Build one responsive Formula 1 portfolio application in one GitHub repository and deploy it as one Netlify site. The app will provide five tools that share a race and driver selection:

1. Race Data Dashboard
2. AI Driver Coach
3. Automated Race Summariser
4. Race Outcome Predictor
5. F1 Knowledge Chatbot

The first release opens with the 2024 Italian Grand Prix, Charles Leclerc and Oscar Piastri selected. It should communicate the project clearly to a hiring manager on a mobile or desktop device in 60 seconds.

### Scope
- Historical FastF1 data downloaded only by a scheduled or manually triggered GitHub Actions pipeline.
- Static React + Vite + TypeScript frontend deployed on Netlify.
- Lightweight native page content that progressively loads heavier interactive features.
- Small race artifacts and one SQLite knowledge database stored for Netlify delivery.
- One read-only Netlify Function for the chatbot.
- URL-backed race and driver state shared across routes.
- Tests, documentation, screenshots/placeholders and measured project results.

### Non-goals
- Live timing or live race telemetry.
- Ticket sales, fantasy leagues, live betting or betting recommendations.
- An accuracy claim for the race predictor.
- Full race simulation or manufacturing a telemetry channel.
- Simulator telemetry import in version 1.
- A general-purpose natural-language SQL engine or a paid-LLM dependency.
- A separate backend server or separate Netlify sites per tool.

## 2. Architecture

```mermaid
flowchart LR
    GH["GitHub Actions<br/>FastF1 refresh"] --> CACHE["Cached FastF1 HTTP data"]
    GH --> EXPORT["Validated JSON / CSV / Parquet"]
    GH --> DB["SQLite knowledge database"]
    GH --> MANIFEST["Data manifest"]
    EXPORT --> DIST["web/public/data"]
    DB --> DIST
    MANIFEST --> DIST
    DIST --> NET["Netlify static site"]
    NET --> UI["React + Vite + TypeScript"]
    UI --> |"race + drivers"| ROUTES["5 shared routes"]
    UI --> ASK["/ask request"]
    ASK --> FN["Netlify Function"]
    FN --> |"read-only SQLite"| DB
    FN --> UI
```

The pipeline is separate from visitors because FastF1 network downloads should not slow or fail a page request. GitHub Actions performs downloads and validation, while Netlify publishes only verified generated artifacts. A manifest records the verification time and prevents the site from presenting stale data as current. A shared URL state makes cross-route links and phone sharing deterministic. The React shell stays small, with stlite loaded only when the dashboard visitor opens it. SQLite plus parameterised templates keep the chatbot auditable and prevent arbitrary SQL. The Netlify Function is the only server-side component.

## 3. Repository folder tree

```text
.
├── .github/
│   ├── copilot-instructions.md
│   └── workflows/              # scheduled and manual data refresh
├── pipeline/
│   ├── __init__.py
│   ├── fetch.py                # FastF1 session retrieval
│   ├── validate.py             # schema, completeness and lap checks
│   ├── export.py               # JSON, CSV, Parquet and SQLite exports
│   └── train_predictor.py      # leakage-safe historical evaluation
├── data/
│   ├── verified/               # generated, verified deployable data
│   └── cache/                  # local FastF1 cache; never committed
├── web/
│   ├── public/data/            # deployable race artifacts
│   └── src/
│       ├── components/         # shared selectors, charts and tables
│       ├── routes/             # dashboard, coach, report, predictions and ask
│       ├── state/              # race and driver URL state
│       └── lib/                # calculations and data helpers
├── netlify/functions/
│   └── ask.py                  # read-only SQLite chatbot function
├── tests/
│   ├── pipeline/               # extraction and validation tests
│   ├── web/                    # component, route and accessibility tests
│   └── fixtures/               # small deterministic test data
├── docs/
│   └── architecture.md         # deployment and data documentation
├── PLAN.md
├── CHECKLIST.md
├── README.md
├── netlify.toml
└── .env.example
```

## 4. Data schema

### `manifest.json`
- `manifest_version` (string): schema version.
- `data_version` (string): immutable verified export identifier.
- `last_updated_utc` (ISO-8601 string): successful verification timestamp.
- `source` (string): FastF1.
- `races` (array): event identifiers and available sessions.
- `warnings` (array): missing or invalid source fields.
- Used by all routes for status and freshness.

### `races.json`
- `year` (integer), `round` (integer), `name` (string), `country` (string), `location` (string), `date` (ISO-8601 string), `circuit` (string), `session_type` (string), `drivers` (array).
- Used by shared race and driver selectors.

### `laps/*.json` or `.parquet`
- `race_id` (string), `session` (string), `lap_number` (integer), `driver_id` (string), `lap_time_ms` (nullable integer), `sector1_ms`, `sector2_ms`, `sector3_ms` (nullable integers), `tyre_compound` (string), `tyre_life` (nullable integer), `track_status` (string), `is_personal_best` (boolean), `is_accurate` (boolean), `pit_in_lap`, `pit_out_lap`, `deleted` (nullable booleans).
- Used by dashboard, coach, report and predictor preparation.

### `telemetry/*.json`
- `race_id`, `session`, `lap_number`, `driver_id`, `distance_m` (number), `relative_time_s` (number), `speed_kph`, `throttle_pct`, `brake_pct`, `rpm`, `gear`, `x`, `y`, `z`.
- Historical values sampled and downsampled. Nulls remain explicit.
- Used only by the coach and dashboard evidence links.

### `classification.json`
- `race_id`, `position` (integer), `driver_id`, `team`, `points`, `status`, `grid_position`, `laps_completed`.
- Used by report and predictor reveal/comparison.

### `pit_stops.json`
- `race_id`, `driver_id`, `lap_number`, `stop_number`, `pit_duration_s`, `team`.
- Used by report and pit-window calculations.

### `race_control.json`
- `race_id`, `lap_number`, `category`, `message`, `utc_timestamp`.
- Used by report and red/flag explanations.

### `weather/*.json`
- `race_id`, `lap_number`, `air_temp_c`, `track_temp_c`, `humidity_pct`, `rainfall`, `wind_speed_kph`, `wind_direction_deg`.
- Used by dashboard.

### SQLite tables
- `races(race_id, year, round, name, country, location, date, circuit)`
- `drivers(driver_id, code, name)`
- `race_drivers(race_id, driver_id, team)`
- `laps(race_id, session, lap_number, driver_id, lap_time_ms, sector1_ms, sector2_ms, sector3_ms, tyre_compound, tyre_life, track_status, pit_in_lap, pit_out_lap, is_deleted)`
- `pit_stops(race_id, driver_id, lap_number, stop_number, pit_duration_s)`
- `race_control(race_id, lap_number, category, message, utc_timestamp)`
- `classification(race_id, position, driver_id, team, status, grid_position, laps_completed)`
- `weather(race_id, lap_number, air_temp_c, track_temp_c, humidity_pct, rainfall, wind_speed_kph)`
- `refreshes(refresh_id, manifest_version, last_updated_utc, source_version, row_counts_json)`

SQLite is read-only by the deployed function. Tables above are the approved data source for query templates.

## 5. Tech stack

Verified or pinned in implementation:

| Area | Package/tool | Version |
|---|---|---|
| Python runtime | CPython | 3.14.2 local; production compatibility must be verified before Phase 1 |
| F1 source | FastF1 | 3.10.0 |
| Data | pandas | 3.1.2 preferred only after FastF1 compatibility verification |
| Parquet | pyarrow | 26.0.1 |
| Predictor | scikit-learn | 1.9.1 |
| Predictor option | LightGBM | 4.7.0 |
| Frontend | React | 19.3.1 |
| Build | Vite | 8.4.1 |
| TypeScript | typescript | 7.0.2 |
| Charts | Recharts | 3.11.3 |
| Browser stlite | @stlite/browser | 1.13.0 |
| Routes | react-router-dom | 7.18.7 |
| Hosting | Netlify Functions | platform default; pinned configuration in `netlify.toml` |

Production Python versions will be pinned to a minor interpreter that passes a FastF1 compatibility smoke test. The `Pandas 3.1.2` and package versions above are registry results, not approval to install incompatible combinations. Versions may be changed only after an compatibility check and changelog inspection.

## 6. Tool specifications

### Race Data Dashboard
**User story:** As a viewer, I select a race, two drivers and a stint, then understand pace, degradation and track evolution with readable evidence.

**Matching-lap pace calculation**
1. Filter lap rows to race, session and selected stint.
2. Remove laps with invalid lap time, deleted lap, out lap or in lap.
3. Match laps by lap number and retain rows for both drivers.
4. Calculate `driver A lap ms - driver B lap ms`; negative means A is faster.
5. Average matched valid laps; label sample count and missing laps.

**Tyre degradation calculation**
1. Group remaining lap rows by compound and stint.
2. Plot lap time against tyre life.
3. Fit a robust linear trend only with at least five valid laps.
4. Report `slope_ms_per_lap`, confidence limits and sample count.
5. Never interpret a one-outlier trend as degradation.

**Track evolution calculation**
1. Resample matching valid laps into session sequence order.
2. Compare median lap pace by lap-number bands or each stint.
3. Plot median/lap and weather overlays when available.
4. Explain missing weather, red flags and pit windows.

**Edge cases:** no matching laps, deleted laps, safety-car laps, red flags, short stints and missing weather. **Acceptance:** URL persistence, chart/table agreement, visible invalid-lap rules, no chart-only evidence, 360 px layout usable.

### AI Driver Coach
**User story:** As a learner, I compare two historical laps at a corner and receive trace-backed observations.

**Reference lap:** require a valid lap for the reference driver and selected lap number; fallback to a clearly labelled "no valid lap".
**Braking point:** find the first telemetry point where brake application rises above a stable threshold and normalize it by distance. Report difference in metres from reference.
**Throttle application:** find throttle transition points and compare distance, throttle ramp and minimum throttle. Report approximate metres or percentage differences.
**Racing line:** resample X/Y coordinates by distance, align both laps by distance, and calculate lateral displacement; do not claim exact racing-line truth.
**Evidence:** each observation links to exact trace sample and lap source. **Edge cases:** missing telemetry, lap deletion, duplicate distance points and inconsistent coordinate channels. **Acceptance:** only historical wording, actionable observations, trace-backed claims and explicit confidence/limitations.

### Automated Race Summariser
**User story:** As a fan, I open a one-minute report about fastest laps, strategy and key events.

**Calculation:** fastest valid lap per session; biggest on-track position gains from lap-to-lap race position; pit-cycle gains calculated separately; pit-stop windows grouped by lap range; strategy counts by stint; merge race-control messages and final classification. **Markdown:** evidence links/race identifiers and source timestamp for every claim. **Edge cases:** pit-cycle gains cannot be labelled on-track; missing messages; status abbreviations. **Acceptance:** downloadable Markdown, no unsupported claims, links to source evidence and race timestamp.

### Race Outcome Predictor
**User story:** As an analyst, I reveal an evaluated forecast and compare it to actual finishing positions.

**Features:** grid position, prior-season and recent team pace, driver recent performance, circuit-specific history, qualifying position, age only if reviewed for leakage and availability, changing team context and DNF labels. No post-race or future-race features.
**Split:** chronological training/held-out races; at least one season boundary and no random race split. Team identity and missing values are fitted only on training folds.
**Models:** scikit-learn HistGradientBoosting primary; LightGBM candidate only after a baseline comparison.
**Baselines:** finish position = grid position and simple recent-form baseline.
**Metrics:** held-out MAE and Spearman rank correlation, overall and DNF-aware.
**Leakage checks:** data availability timestamps, feature provenance, no future laps, no race result in training, pipeline-based preprocessing and fold audit. **Acceptance:** real result placeholders until evaluated, no predictive accuracy guarantee.

### F1 Knowledge Chatbot
**User story:** As a fan, I ask approved race questions and receive rows plus SQL.

The chatbot matches parameterised templates by intent and validated race/driver parameters. Unsupported questions return "I can't answer that from the data." It exposes SQL, source session and row count.

## 7. Predictor evaluation design

- Unit of prediction: one driver/race entry before that race starts.
- Training target: official finishing position. DNF status is included and reported separately.
- Hard split: one or more complete seasons held out; no race from the held-out period in fitting or hyperparameter selection.
- Inner tuning only on earlier chronological folds.
- Leakage exclusions: lap times, classification, pit stops, race control and weather after race start; only pre-race-granularity fields.
- Missing values represented explicitly; changing team performance uses time-bounded historical aggregates.
- Grid penalties and qualifying changes must be incorporated if known before the prediction cut-off.
- Safety cars: model limitations and/or pre-race feature only; no live correction.
- Report held-out MAE and Spearman correlation; baseline grid position; sample size and confidence/dispersion placeholders until measured.
- Never state "accuracy" or future-race probability without a measured probability/calibration framework.

## 8. Chatbot design

### Query templates
- fastest lap for a race
- five fastest laps
- lap times for selected driver(s)
- classification and starting position
- pit stops for a race or driver
- tyre compounds used in a stint
- race-control messages
- weather summary for a lap window

### Validation rules
- read-only SQLite URI
- allow only `SELECT` statements
- explicit allowlist of tables and columns
- parameterised `WHERE` values
- maximum 200 returned rows
- query timeout
- race/driver/session values resolved from the manifest
- unsupported intent returns no SQL and the refusal message
- all displayed text identifies historical source and refresh timestamp

Example supported: "Which five drivers set the fastest laps in this race?"
Example refused: "How will the next race end?" or "Search the internet for today's results."

## 9. Testing plan

- Python unit tests for parsing, lap filtering, telemetry resampling, stint calculations and predictor feature time boundaries.
- React unit tests for URL state, selector persistence and downloadable report content.
- Integration tests for all five routes using fixture data.
- Pipeline fixture tests for missing laps, duplicate laps, DNF, deleted laps and red flags.
- Netlify Function tests for parameterisation, read-only validation, limits and timeout.
- Responsive checks at 360, 390, 768 and 1366 px.
- Accessibility: keyboard controls, labels, focus order, contrast, chart alternatives and reduced-motion behavior.
- Mobile-data first-load: report JavaScript bundle size and first route load locally; no benchmark number until measured.
- Build and test after every feature phase.

## 10. Deployment workflow

1. Create or use the GitHub repository and keep `main` protected.
2. Store no secrets in source. Define any future provider key only in Netlify/GitHub environment variables.
3. Connect the repository to one Netlify site.
4. Build command: `npm run build` after a successful frontend implementation.
5. Publish directory: `web/dist`.
6. Functions directory: `netlify/functions`.
7. GitHub Action refresh can run on schedule or manually, export into `web/public/data`, run validation and open a PR or commit only verified output.
8. If export refresh fails, do not overwrite the last verified dataset. The manifest remains unchanged and the UI marks refresh failure.
9. Rollback: restore the previous Git commit or Netlify deploy; the generated data artifact should remain coherent with that commit.
10. Verify `/dashboard`, `/coach`, `/report`, `/predictions` and `/ask` directly, plus mobile sharing URLs and missing-data states.

## 11. Windows setup commands

```powershell
# From the repository root
py -0p
python --version
node --version
npm --version
git --version

# Create and activate a project virtual environment
py -3.12 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip

# Install pinned Python dependencies only after requirements are approved
python -m pip install -r pipeline/requirements.txt

# Install pinned frontend dependencies
npm --prefix web install

# Run local frontend
npm --prefix web run dev

# Run tests and build
python -m pytest
npm --prefix web run test
npm --prefix web run build

# Optional Netlify CLI
npm install -g netlify-cli
netlify dev
```

The project does not yet require a system-wide Node or Python install. Missing Windows tools will be installed only with the user's approval.

## 12. 60-hour week plan

| Week | Scope | Hours |
|---|---|---:|
| 1 | Shared pipeline skeleton, site shell, race selector, dashboard and empty Netlify deployment | 15 |
| 2 | AI Driver Coach, telemetry calculations and Race Summariser | 15 |
| 3 | Race Outcome Predictor, leakage-safe evaluation and metrics UI | 15 |
| 4 | SQLite chatbot, integration tests, responsive/accessibility hardening, public release, screenshots and measured results | 15 |

## 13. Risks and mitigations

| Risk | Mitigation |
|---|---|
| FastF1 downloads are slow or unavailable | GitHub Actions cache, scheduled refresh, last verified data fallback and visible refresh timestamp |
| Missing telemetry or deleted laps | Explicit null handling, visible explanations and chart/table alternates |
| Race Control and weather gaps | nullable schemas and source coverage warnings |
| stlite bundle size | native page shell first, lazy-load stlite only on dashboard interaction |
| Netlify Function size | small SQLite database, allowlisted templates, no data copies or ML packages in the function bundle |
| Free-tier limits | cached static files, no visitor downloads, scheduled refresh and bounded refresh scope |
| Predictor leakage | chronologic splits, pre-race feature allowlist and pipeline tests |
| Historical data ambiguity | source/session/timestamp labels on every data-driven view |
| Security or malformed queries | read-only URI, SELECT-only allowlist, parameterisation, timeout and row limit |

## 14. Definition of done

- One deployed Netlify site exposes working direct links for all five routes.
- Every route reads shared race and driver URL state and preserves it.
- All five tools have loading, empty and error states.
- Every chart has a readable table or equivalent text evidence.
- Generated data has a manifest timestamp and source/session information.
- The chatbot rejects unsupported questions and arbitrary SQL.
- Predictor metrics are real or deliberately marked `[N]`; no claim of future accuracy.
- Tests, type checks and production build pass.
- README includes setup, architecture, limitations and direct live-route links.
- Accessibility and responsive checks cover 360, 390, 768 and 1366 px.
- Scheduled refresh behavior and rollback are documented.
