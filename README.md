# Edy De Rosas

[Portfolio](https://edyzero.github.io/) · [Español](https://edyzero.github.io/es.html)

A bilingual, static portfolio for applied AI, enterprise automation and independent software development. GitHub Pages serves the root of the main branch. There is no build step or API key.

## Local preview

Run `python -m http.server 8000 --bind 127.0.0.1` from the repository root and open [the preview](http://127.0.0.1:8000/).

- `index.html` and `es.html` contain the English and Spanish pages.
- `style.css` and `theme.js` handle responsive layout and theme preferences.
- `sculpture.js` renders an interactive trefoil. Animation stops offscreen and respects reduced motion.
- `lab.js` computes population differences in the browser and displays recorded excerpts from [Public Evidence Lab](https://github.com/Edyzero/public-evidence-lab).
- The agent integration example is illustrative. It has no access to employer systems.

## Sources

The [population snapshot](https://github.com/Edyzero/public-evidence-lab/tree/main/third_party/worldbank-population) derives from World Bank World Development Indicators, SP.POP.TOTL. The chart selects India and China from 2000 to 2024 and computes the difference. Underlying sources include UN Population Division, national statistical offices, Eurostat and UN Statistics Division. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) and [additional terms](https://datacatalog.worldbank.org/public-licenses) apply. No endorsement implied.

The [recorded examples](https://github.com/Edyzero/public-evidence-lab/blob/main/reports/release-evaluation.md) use Llama 3.2. The Spanish page preserves the original generated English text. The English résumé is available on both pages.

The locally hosted [Manrope](assets/fonts/manrope-license.txt) and [IBM Plex Mono](assets/fonts/plex-mono-license.txt) typefaces are distributed under the SIL Open Font License.
