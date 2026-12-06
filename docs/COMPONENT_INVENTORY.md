# Component inventory

Source: [Figma component library](https://www.figma.com/design/MUiwlk5tsAMFa9Z2CSQfo1/HCI-GROUP-PROJECT?node-id=129-164). Component sets below are actual Figma sets. Other controls are observed screen patterns and are not asserted to be components.

| Figma set | Variants | Variant dimensions (px) | Role |
| --- | --- | --- | --- |
| `Group 25` (`129:219`) | Active Tab: Map, Favourite, AQI Guide, Settings | 349.2 × 61.2 | Bottom navigation |
| `Component 1` (`136:954`) | Health Profile: General, Asthma, Elderly, Children | 315 × 43.2 | Health profile selector |
| `Component 2` (`136:1231`) | Status: Good, Moderate, Unhealthy, Unhealthy for Sensitive People | 74.64 / 88.93 / 94.29 / 234.9 × 30.6 | Status badges |
| `Group 11` (`136:1603`) | Card: Good, Moderate, Unhealthy, Unhealthy for sensitive People | 315 × 184.5 | Advice cards |

The four status badges have pill-shaped backgrounds with a recorded radius of 899.1 px. Advice cards have 14.4 px corners and 1.35 px borders. Navigation instances on screens may be scaled relative to library variants.

| Pattern | Evidence | Notes |
| --- | --- | --- |
| Buttons | Add sample cities, Compare cities, Remove (`7:19`, `60:199`) | Screen frames; some are 342 × 44 or 80 × 44. States and shared component definitions not verified. |
| Search | Search instance on map (`58:534`) | Input behavior and states not verified. |
| Selector | Health Profile set (`136:954`); Chevron down instance | Dropdown behavior and menu states not verified. |
| Cards | AQI level cards (`60:478`); city rows; chart card | Guide cards include badge and progress bar; expanded states appear in the flow. |
| Navigation | `Group 25` | Four active-tab variants. |
| Header | White 390 × 80 rectangle (`10:156`) | Observed on guide; not verified as a shared component. |
| Badges | `Component 2`; guide badge (`60:479`) | Distinct implementations with different dimensions and colors. |
| Settings controls | Text size and High contrast (`57:560`, `57:570`) | Control states not fully inspected. |
| Tables, sidebars, modals, separate tab components | Not verified | Absence is not established. |

The library sets are confirmed by Figma node types. Individual states, interactions, exact input borders, shadows and component property definitions beyond variant names remain unverified.
