# Selected work assets

The portfolio pairs a site's homepage with its distinctive interactive feature. Captures were made from the live sites on November 28, 2026, in a 1440 × 960 desktop viewport. Hunt and Clark's feature captures use the full feature section instead of the viewport; their actual dimensions are recorded in `src/data/projects.ts`. Each capture has a 768px variant.

## Logos

All five portfolio logos contain vector outlines, without embedded raster images or font dependencies. Their visible artwork uses Peninsular ink, `#1B2926`, on a transparent background. ViewBoxes remove empty export margins, and the layout adjusts each lockup's size optically.

- **Hunt:** the shop's original vector mascot, combined with its live Overpass wordmark. The type is outlined from the site's Overpass 600/400 font files, retaining its spacing.
- **Lotus:** the original Lotus sail-and-wordmark SVG supplied by the Lotus theme.
- **Clark:** the original full Clark Basement Waterproofing SVG supplied by the Clark theme.
- **TrialAssure:** the full path-based SVG from the live TrialAssure theme.
- **Johnny Rhoades:** the original high-resolution press-kit wordmark, converted to vector contours with Potrace. The distinctive letterforms are retained; the PNG is not embedded in the SVG.

## Capture states

| Project | Homepage | Foreground feature |
| --- | --- | --- |
| Hunt | `https://huntsign.com/` | The sign designer on the same page, with the illustrative name “Peninsular Studio” entered. No quote submitted. |
| Lotus | `https://licus.com/` | Build a Program, with robotics and launch stage selected, at the service-selection step. No inquiry submitted. |
| Clark | `https://www.clarkwaterproofing.com/` | `https://www.clarkwaterproofing.com/beat-the-storm/`, with the game started. |
| TrialAssure | `https://trialassure.com/` | `https://trialassure.com/resources/readability-checker/`, using the tool's fictional built-in example. |
| Johnny Rhoades | `https://johnnyrhoades.com/` | `https://johnnyrhoades.com/jam/`, during the Friday Night call-and-response gig. |

The TrialAssure project page also includes a separate capture of `https://trialassure.com/about/aimwc-program/`.

Keep the homepage's identity and headline visible behind the feature. On narrow screens the two images use a small overlap, so both can be understood. Each image links to its original file; JavaScript enhances that link with a native dialog, Escape dismissal and focus restoration. Direct links to the actual sites remain separate from the image viewer.
