# Final QA report

## Scope and result

Sixteen identified screen types are implemented and were visited in a headless Chrome route/asset smoke test, together with `#/showcase`. This is an audit of the current mock frontend, not a claim of pixel-perfect fidelity or WCAG conformance.

## Functionality tested

The automated browser checks exercised onboarding, map → search → city selection, city and map favourite add/remove synchronization, all four profile selections on the Lahore advice screen, search with no results, comparison selection and chart changes, the unavailable Faisalabad series message, Lahore trend/day data, guide expansion, settings across navigation and reload, and data sources. All screen routes and images loaded on that run. No runtime exceptions or browser console errors were observed on the tested paths. Previous/next day controls and other screens were also exercised in the earlier browser flow; the entire cross-product of city/profile/day states was not tested.

## Accessibility audit

- A keyboard check verified visible 3 px focus styling, initial focus inside the comparison dialog, Tab wrapping, and Escape returning to comparison. Interactive elements in the checked screen routes had a text label, associated label or accessible name in a DOM-based check. This is not a screen-reader audit.
- Favourites remove buttons now identify the city; the welcome screen has a semantic heading; the comparison picker has dialog semantics and focus management. Search and back controls use original Figma vector assets.
- Badge text colors were adjusted from the reference to improve contrast. Calculated foreground/background ratios: Good black on `#16A34A` **6.37:1**; Moderate black on `#EAB308` **10.95:1**; Unhealthy white on `#DC2626` **4.83:1**; Sensitive black on `#F97316` **7.49:1**. These measurements cover those solid-color pairs only. Additional measured pairs: `#0F766E` on white **5.47:1**, `#4A5B73` on `#F8FAFC` **6.61:1**. Map labels and decorative advice symbols were also darkened for readability.
- Text-size and high-contrast preferences were checked across navigation and reload; representative large-text/high-contrast screens were visually inspected. A full audit of every control, color, focus order, zoom setting, assistive technology and state was not performed. No WCAG compliance claim is made.

## Responsive and visual testing

Browser checks traversed all routes at **320 × 844**, **390 × 844**, and **430 × 844** and found no horizontal overflow or off-viewport buttons, inputs, or images in the tested default states. Screenshots of map, city details, comparison, guide and advice at each width were inspected; representative large-text/high-contrast screenshots at the three widths and a 320 px two-city comparison were also inspected. This does not cover every alternate state or viewport height.

Fixed narrow-screen clipping of map and bottom navigation, overlapping advice-card text, and the two-city comparison wrapping. The map, city, guide, advice and comparison were compared with the available Figma reference screenshots. Original Figma search and back vector artwork replaces the prior text-symbol approximations. Some spacing and chart details still differ from Figma.

## Data and design limitations

- The comparison chart uses illustrative traces already in the prototype implementation, not verified historical AQI values. The underlying data and a Faisalabad comparison series could not be verified; the app explicitly reports the latter unavailable. Figma sample readings vary between screens.
- A Figma MCP inspection of the available advice frames did not verify moderate-level recommendations for the four profiles. The app reports those samples unavailable rather than inventing medical advice.
- Map legend labels have no verified prototype destinations. Some icons and layout details remain approximations, and the functional three-city comparison picker differs from the prototype's narrower sample picker.
- Text scaling and high-contrast behavior have not been exhaustively checked at all zoom levels or against all accessibility criteria. Fixed-height layouts and less common alternate states warrant further review.

## Build and commands

`npm run build` passed (TypeScript and Vite). No test or lint script is configured in `package.json`; the browser checks were ad hoc Chrome DevTools tests, not a committed automated test suite. No debugging logs were found in `src`; original assets and dependencies were retained.

To run locally:

```sh
npm install
npm run dev
```

Open the URL printed by Vite. `npm run build` creates the production build and `npm run preview` serves that build locally. The component showcase is available at `#/showcase`; its link opens the app welcome screen.
