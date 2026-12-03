# Architecture and Deployment Notes

## Refresh boundary

GitHub Actions is the only scheduled or manual process that imports FastF1. It writes verified exports into `web/public/data`. The browser and Netlify Function never trigger a visitor-time FastF1 download.

## Export safety

The refresh manifest is updated only after validation. Failed refreshes leave the prior verified dataset unchanged and the UI shows the manifest timestamp. Cache and raw files are excluded from Git.

## Netlify function

The Ask function opens SQLite using `mode=ro`, accepts only approved template intents, binds race values as parameters and fetches no more than 200 rows.

## Bundle

Vite route laziness separates tool screens from the initial shell. Recharts and route-specific code are loaded only when the visitor opens that route.

## Direct routes

Netlify rewrites unknown paths to `index.html`. Keep the following routes in release verification:

- `/dashboard`
- `/coach`
- `/report`
- `/predictions`
- `/ask`
