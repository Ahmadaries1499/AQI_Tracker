# Functionality implementation

## Shared state

`src/state/AppState.tsx` provides React Context and a reducer for the selected profile, favourite cities, current city, up to two comparison cities, text size and high contrast. State is saved under `aqi-preferences-v1` in localStorage when available; invalid saved values are ignored. Data stays on the device. No backend or API is used.

## Interactions and data

| Feature | Behavior |
| --- | --- |
| Favourites | Map and city star controls update the shared list; favourites can add or remove sample cities and show an empty state. |
| Profile | Selection persists across screens. Advice is transcribed from the Figma Good, Unhealthy, and Unhealthy for Sensitive People profile frames. No moderate advice was verified, so the app explicitly reports it unavailable rather than inventing text. |
| Settings | Text size affects main screen text and controls; navigation labels are bounded to fit. High contrast applies a black/white treatment to major surfaces and borders. Both persist across navigation and reload. |
| City selection and search | Search filters the three local sample cities and shows an empty result. Search, map markers and city routes update the current city. |
| Comparison | Choose up to two sample cities. Lahore and Islamabad have illustrative Figma prototype traces, not underlying measured time-series values. Faisalabad has no verified comparison trace and is reported as unavailable. Latest cards use the shared mock city readings. |
| Trends and day details | Seven-day readings come from the three Figma prototype trend frames; day details follow the selected city's sample sequence. These are not live observations. |
| Navigation | Onboarding, bottom navigation, search, city, advice, trend, day, comparison and settings routes remain local hash routes. The guide has expandable level descriptions. |

Figma frames contain inconsistent sample readings between views; the shared current city uses the values in `airQuality.ts` consistently. Profile advice and data-source copy are prototype content, not live advice or measurements.

## Verification and limitations

At 390 × 844, browser checks visited all 16 screen types and the showcase, checked loaded image assets and horizontal overflow at default settings, and exercised favourite synchronization, all four profiles, search empty state, comparison, city-specific trends, settings persistence and guide expansion. No runtime exceptions or console errors occurred on the tested path. Screenshots of map, city, advice, comparison, settings and large-text/high-contrast guide were inspected against the Figma references. The production build passed.

The final QA pass added original Figma search and back icons, fixed narrow-screen map, navigation and advice-card clipping, improved measured badge contrast, and added comparison-dialog focus handling. The high-contrast treatment and text scaling have not been formally audited for WCAG compliance, all zoom levels, or every alternate screen state; fixed-height layouts may need further accessibility refinement. Some chart/layout details remain approximations, and map legend labels have no verified prototype destinations. The comparison picker allows up to two cities and is a functional adaptation of the prototype picker. The chart traces are illustrative and do not imply exact AQI values. See `FINAL_QA_REPORT.md` for the exact test scope and remaining limitations.
