![BehtarFasal](thumbnail.svg)

# BehtarFasal — Crop Recommendation

**Live:** https://whoisumair.github.io/behtarfasal/

BehtarFasal was my university smart-farming project: helping farmers choose a crop that fits their soil, season, water and climate instead of copying last year's choice.

This web version lets anyone try the project live in a browser:

- Inputs: soil type, Rabi/Kharif season, water availability, temperature, rainfall
- Output: top 3 ranked crops with a match score, sowing window and plain-language reasons
- Crop set tuned for Pakistani conditions (wheat, cotton, rice, maize, sugarcane, pulses, mustard, potato)
- Recommendations use transparent scoring rules in `app.js` — every result can be explained. The scoring is rule-based and explainable.

## Tech

HTML, CSS and vanilla JavaScript. Pure recommendation logic with unit tests. Deployed on GitHub Pages from the `main` branch.

```bash
npx serve .   # open the project
node test.js  # run recommendation tests
```

Built by [Umair Saeed](https://github.com/whoisumair).
