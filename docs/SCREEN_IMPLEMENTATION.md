# Screen implementation

All listed frames use the 390 × 844 reference size. Routes are hash routes; `#/showcase` remains the component showcase and default.

| Screen | Figma node | Route | React / shared components |
| --- | --- | --- | --- |
| Welcome | `7:3` | `#/welcome` | `AppScreens.tsx` |
| Track onboarding | `7:5` | `#/onboarding/track` | `AppScreens.tsx`; StatusBadge |
| Plan onboarding | `49:333` | `#/onboarding/plan` | `AppScreens.tsx` |
| Air onboarding | `7:7` | `#/onboarding/air` | `AppScreens.tsx` |
| Map | `58:383` | `#/map` | `AppScreens.tsx`; BottomNavigation |
| Search | `58:397` | `#/search` | `AppScreens.tsx` |
| City details | `7:9`, `11:583`, `11:835` | `#/city/:city` | `AppScreens.tsx`; StatusBadge, BottomNavigation |
| Advice | `11:2482`, `11:2448` | `#/advice/:city` | `AppScreens.tsx`; HealthProfileSelector, AdviceCard |
| Trend | `11:972`, `11:1959` | `#/trend/:city` | `AppScreens.tsx` |
| Day detail | `11:435` | `#/day/:index/:city` | `AppScreens.tsx`; StatusBadge, AdviceCard |
| Compare | `7:21`, `57:749` | `#/compare` | `AppScreens.tsx` |
| Comparison picker | `97:262` | `#/compare/choose` | `AppScreens.tsx` |
| AQI guide | `7:17`, `60:534`, `60:605`, `60:676`, `60:747` | `#/guide` | `ReferenceScreens.tsx`; BottomNavigation |
| Favourites | `7:19`, `60:199`, `57:113`, `97:185` | `#/favourites` | `ReferenceScreens.tsx`; BottomNavigation |
| Settings | `57:188`, `57:325`, `57:661` | `#/settings` | `ReferenceScreens.tsx`; BottomNavigation |
| Data sources | `60:428` | `#/sources` | `ReferenceScreens.tsx` |

Onboarding leads to map. Map links to search and the displayed city's detail; search links to each sample city. City detail links to advice, trend and comparison; trend bars link to day detail; comparison opens a city picker. Bottom navigation links map, favourites, guide and settings; settings links data sources. Shared state synchronizes city, favourites, profiles and preferences across screens. See `PROGRESS.md` and `FUNCTIONALITY_IMPLEMENTATION.md` for verification and limitations. Original map, onboarding and gauge artwork are local Figma exports; comparison traces are illustrative approximations.
