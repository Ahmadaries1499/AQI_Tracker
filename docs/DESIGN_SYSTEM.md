# Design system extraction

Source: [HCI GROUP PROJECT](https://www.figma.com/design/MUiwlk5tsAMFa9Z2CSQfo1/HCI-GROUP-PROJECT). Values below are observed in the library and representative screens; they are not a complete token audit. Dimensions are Figma pixels. Fractional values are rounded to two decimal places.

## Colors

| Observed use | Value | Source node |
| --- | --- | --- |
| Guide and favourites background | `#F8FAFC` | `7:17`, `7:19` |
| Guide card and header surface | `#FFFFFF` | `60:478`, `10:156` |
| Heading text | `#000000` | `7:17` |
| Guide card title | `#0F1B2D` | `60:478` |
| Secondary text | `#4A5B73` | `7:17` |
| Guide border | RGB 82%, 87%, 94% | `60:478` |
| Guide bar track | `#E3EAF3` | `60:485` |
| Guide good badge | `#1B7F46` | `60:479` |
| Guide moderate badge | `#F5C400` | `60:489` |
| Library status: Good / Moderate / Unhealthy / sensitive | `#16A34A` / `#EAB308` / `#DC2626` / `#F97316` | `136:1231` |
| Library navigation accent | `#0F766E` | `129:219` subtree |

Status colors vary between the guide and library. Primary/secondary brand roles and a general error color are not explicitly established by these observations. No gradients were found in the inspected library subtree; other pages were not exhaustively checked.

## Typography

Inter is used in inspected text, with Regular (400), Medium (500), Semi Bold (600), and Bold (700). Line height is `AUTO` and letter spacing is `0%` in the inspected examples.

| Example | Size | Style | Source |
| --- | ---: | --- | --- |
| Guide heading | 24 | Bold | `7:17` |
| Guide explanatory text | 14 | Regular | `7:17` |
| Guide level title | 16 | Semi Bold | `60:478` |
| Guide range | 13 | Regular | `60:478` |
| Favourite button label | 15 | Semi Bold | `7:19` |
| Library status label | 12.6 | Semi Bold | `136:1231` |
| Library advice heading / body | 21.6 / 14.4 | Bold / Medium | `136:1603` |

Named typography styles, custom font files and complete text-size coverage have not been verified.

## Layout and visual styling

| Observation | Value | Source |
| --- | --- | --- |
| Typical mobile frame | 390 × 844; radius 40 | `7:17` |
| Guide header | 390 × 80; 1.5 border | `10:156` |
| Guide level card | 358 × 96; 14 radius; 1 border | `60:478` |
| Guide level card position and gap | 16 side inset; 12 vertical gap between first two cards | `7:17` |
| Guide badge | 40 × 40; 10 radius | `60:479` |
| Guide progress track | 330 × 8; 4 radius | `60:485` |
| Library advice card | 315 × 184.5; 14.4 radius; 1.35 border | `136:1603` |
| Status variant layout | horizontal; gap 9; padding top 5.4, sides 14.4, bottom 0 | `136:1230` |
| Bottom navigation instance | 390 × 68.35 | `135:511` |

The sampled card and screen shapes have no effects and node opacity 100%; a guide toggle overlay uses 1% fill opacity. These are observations, not global rules. A desktop sidebar, responsive grid, global spacing scale and complete shadow inventory were not verified. Several inspected frames use absolute positioning (`layoutMode: NONE`), so their stored padding does not establish an active layout rule.

## Assets

| Asset | Reference |
| --- | --- |
| Map image | `maps 1`, node `58:499`; Figma image hash `12bebdad4f5948b4a851c34989396f1c5248ffaf` |
| Icons | `Search`, `arrow_forward`, `Chevron down` instances; `lucide/user` (`136:2502`) and `lucide/stethoscope` (`136:2507`) |
| Logo, illustrations and custom font files | Not verified in this inspection |

Image hash is a Figma reference, not a downloadable URL. No assets were exported.
