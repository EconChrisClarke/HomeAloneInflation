# Home Alone Price Index

In *Home Alone* (1990), Kevin buys ten things and pays $19.83. Every December I price the same cart.

**Live page:** https://homealonepriceindex.org/

| Year | Total | Percent of median monthly earnings |
|---|---|---|
| 1990 | $19.83 | 1.11% |
| 2023 | $43.19 | 0.89% |
| 2024 | $42.36 | 0.84% |
| 2025 | $42.54 | 0.81% |
| 2026 | $44.59 | 0.83% |

Prices are from Walmart.com with pickup in Pullman, WA, and include tax at Illinois rates. Every item is the same brand in the same quantity each year. Toy army men are the exception, because the set changes.

## Add a year

Edit `js/data.js`. It is the only file with numbers in it.

1. Find the year and replace each `shelf: null` with the price on Walmart.com.
2. Check `pack` against the listing. If the size changed, update `pack` and `scale`. Example: an 80 oz bottle counted as 64 oz is `scale: [64, 80]`.
3. Check `weekly`, `foodCpi` and `cpi` against FRED (`LES1252881500Q` Q3, `CUUR0000SAF11` November, `CPIAUCNS` November), and add the same three to `history`.
4. Open each item's `url` and swap it if Walmart now sells the product on a different page.
5. Add `pizza` if you priced the ten-pizza order. Leave it `null` if not. Save the order screenshot as `img/pizza-YEAR.webp`.

The year appears on the page once all ten prices are in. Totals, headlines, charts and the CSV download update by themselves. Save that year's price screenshot as `img/prices-YEAR.webp` (1080 x 1404) so it shows in the gallery, and update the table above. Rewrite the sentence about this year's biggest mover under the opening chart in `index.html`; it is typed by hand.

To start a new year, copy the last block in `js/data.js` and set the shelf prices to `null`.

## Files

- `index.html`, `css/style.css`: the page
- `js/data.js`: prices, sizes and macro data
- `js/chart.js`: the line charts
- `js/site.js`: arithmetic and charts
- `js/sheet.js`: the spreadsheet on the page and its Excel download
- `js/art.js`: the drawings, all original
- `img/prices-YEAR.webp`: the price screenshots
- `img/pizza-YEAR.webp`: the Little Caesars orders
- `img/pizza-scene.webp`: the pizza delivery scene
- `img/tide-measure.webp`: the Tide measurement, from the 2023 Monday Morning Economist post
- `img/share.png`: preview image for social posts

There is no build step. Open `index.html` in a browser to preview.

Before publishing any change to `css/` or `js/`, change the `?v=` value on all six of those links in `index.html`. Browsers keep saved copies of these files, and a new value makes them load the new ones. Without it, a returning visitor can get the new page with old charts.

A fan project for teaching economics. Not affiliated with the film or any brand named here.
