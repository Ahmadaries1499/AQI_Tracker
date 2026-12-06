# Component implementation

The temporary showcase is rendered by `src/Showcase.tsx` at `#/showcase` (the default). It displays all four library variants and links to the application welcome screen.

| Component | Figma set | Props |
| --- | --- | --- |
| `BottomNavigation` | `129:219` | `activeTab`: Map, Favourite, AQI Guide, Settings; optional `onChange(tab)` |
| `HealthProfileSelector` | `136:954` | `value`: General, Asthma, Elderly, Children; optional `onChange(profile)` |
| `StatusBadge` | `136:1231` | `status`: Good, Moderate, Unhealthy, Unhealthy for Sensitive People |
| `AdviceCard` | `136:1603` | `status`: the same four values as StatusBadge |

Navigation and selector are controlled components. Their callbacks expose state selection; navigation destinations and persistence are not established. The native profile menu's appearance is browser-dependent; only the closed selector is represented in the library. Advice text, including spelling, follows the Figma variants. The original navigation icons and card artwork are local Figma exports; navigation PNGs are at the original export resolution.

Files: `src/components/shared/BottomNavigation.tsx`, `HealthProfileSelector.tsx`, `StatusBadge.tsx`, `AdviceCard.tsx`, `components.css`, `StatusBadge.css`, `src/assets/figma/`, `src/styles/showcase.css`, and `src/App.tsx` (temporary showcase).
