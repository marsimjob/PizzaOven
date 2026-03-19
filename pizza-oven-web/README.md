# Pizza Oven 🍕🔥

En rolig webapp där du väljer emojis som matchar din vibe — och ugnen bakar rätt pizza åt dig!

## Kundresa

```
Landing → Välj emojis → Baka → Resultat → Utforska menyn
```

1. **Landing** — Användaren möts av Pizza Oven med en varm, inbjudande design
2. **Välj din vibe** — Klicka på 2-3 emojis ur en kuraterad samling (🌴🍍☀️, 🔥🌶️💪, etc.)
3. **Baka!** — Tryck på baka-knappen och se ugnen arbeta med en animerad baksekvens
4. **Resultat** — Pizzan som matchar din vibe serveras med namn, ingredienser och en personlig beskrivning
5. **Utforska menyn** — Alla 7 pizzor visas som kort längst ner på sidan

## Pizzor

| Pizza | Vibe | Ingredienser |
|-------|------|-------------|
| Margherita 🍕 | Klassisk, italiensk, kärlek | Tomatsås, Mozarella, Basilika |
| Pepperoni 🔥 | Het, stark, energi | Tomatsås, Mozarella, Pepperoni |
| Hawaii 🏝️ | Tropisk, sol, semester | Tomatsås, Mozarella, Skinka, Ananas |
| Jägare 🌲 | Skog, natur, äventyr | Tomatsås, Mozarella, Skinka, Champinjoner |
| Vegopizza 🥬 | Grön, fräsch, hälsa | Tomatsås, Mozarella, Paprika, Lök, Oliver, Champinjoner |
| Kebabpizza 🥙 | Fest, nattliv, glädje | Tomatsås, Mozarella, Kebabkött, Lök, Kebabsås |
| Quattro Stagioni 🎭 | Elegant, kreativ, lyxig | Tomatsås, Mozarella, Skinka, Kronärtskocka, Champinjoner, Oliver |

## Design

### Färgpalett

| Färg | Hex | Användning |
|------|-----|-----------|
| 🟠 Fire Orange | `#FF6B35` | Knappar, accenter, ugnsglöd |
| 🔴 Tomato Red | `#D32F2F` | Rubriker, pizzanamn |
| 🟡 Warm Gold | `#FFB347` | Text i ugnen, etiketter |
| ⬜ Dough Cream | `#FFF8F0` | Bakgrund |
| 🟢 Basil Green | `#4CAF50` | Gröna accenter |
| 🟤 Charred Wood | `#2C1810` | Ugn, mörk text |

### Typografi

- **Rubriker**: Baloo 2 — Lekfull, rund, varm känsla
- **Brödtext**: Nunito — Ren, vänlig, lättläst

### Emoji-matchning

Varje pizza har 10 "vibe-emojis" kopplade till sig. Algoritmen räknar hur många av användarens valda emojis som matchar varje pizzas vibes och serverar den med högst poäng. Om ingen emoji matchar väljs en slumpmässig pizza.

## Tech

- **React** + **Vite**
- Ren CSS med CSS-variabler (inga externa UI-bibliotek)
- Google Fonts via CDN

## Kom igång

```bash
cd pizza-oven-web
npm install
npm run dev
```

Öppna http://localhost:5173 i webbläsaren.

## Bygga för produktion

```bash
npm run build
```

Resultat hamnar i `dist/`-mappen.
