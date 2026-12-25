/* Home Alone Price Index: the one file to edit each December.

   To add a year, fill in its `items` (and `pizza`, if you priced one).
   A year stays marked "coming soon" until all ten shelf prices are in.
   The site then works out every total, percent change and chart by itself.

   shelf : price on the Walmart page, in dollars
   pack  : what that price buys today, as text
   scale : [a, b] multiplies the shelf price by a/b to match the size being
           tracked. Use [1, 1] when no adjustment is needed.
   note  : what exactly was on the shelf that year, shown on the receipt
   url   : the Walmart page people see when they click an item today         */
window.HOME_ALONE = {
  tax: { grocery: 0.01, general: 0.10 },   // Illinois rates used since 2023

  items: [
    { id: 'milk', name: 'Great Value whole milk', size: 'half gallon',    tax: 'grocery', url: 'https://www.walmart.com/ip/10450118' },
    { id: 'tp', name: 'Quilted Northern Ultra Plush toilet paper', size: '4 rolls',        tax: 'general', url: 'https://www.walmart.com/ip/1271526795' },
    { id: 'bread', name: 'Wonder Bread Classic White', size: '20 oz loaf',     tax: 'grocery', url: 'https://www.walmart.com/ip/37858875' },
    { id: 'tide', name: 'Tide Original liquid detergent', size: '64 fl oz',       tax: 'general', url: 'https://www.walmart.com/ip/5060916272' },
    { id: 'oj', name: 'Tropicana Pure Premium orange juice', size: '52 fl oz',       tax: 'grocery', url: 'https://www.walmart.com/ip/5478658166' },
    { id: 'sheets', name: 'Snuggle Blue Sparkle dryer sheets', size: '20 sheets',      tax: 'general', url: 'https://www.walmart.com/ip/13908606' },
    { id: 'wrap', name: 'Great Value plastic wrap', size: '100 sq ft',      tax: 'general', url: 'https://www.walmart.com/ip/184907101' },
    { id: 'turkey', name: "Marie Callender's turkey dinner", size: '13 oz',          tax: 'grocery', url: 'https://www.walmart.com/ip/857503098' },
    { id: 'mac', name: "Stouffer's macaroni & cheese", size: '12 oz',          tax: 'grocery', url: 'https://www.walmart.com/ip/10804764' },
    { id: 'army', name: 'Toy army men', size: '1 set',          tax: 'general', url: 'https://www.walmart.com/ip/21594808815' }
  ],

  /* Grocery CPI for the November before the first modern cart, so 2023 has a rate. */
  priorFoodCpi: { 2022: 298.284 },

  /* For the affordability line chart: [median weekly earnings Q3, CPI all items November,
     CPI food at home November], same FRED series as below. Add one entry each year. */
  history: {
    1990: [412, 133.800, 133.800], 1991: [427, 137.800, 135.000], 1992: [443, 142.000, 137.000], 1993: [461, 145.800, 141.200],
    1994: [467, 149.700, 145.100], 1995: [484, 153.600, 149.500], 1996: [493, 158.600, 157.200], 1997: [504, 161.500, 159.100],
    1998: [525, 164.000, 162.500], 1999: [551, 168.300, 165.100], 2000: [579, 174.100, 168.800], 2001: [601, 177.400, 174.700],
    2002: [608, 181.300, 175.500], 2003: [621, 184.500, 182.400], 2004: [635, 191.000, 188.100], 2005: [651, 197.600, 191.000],
    2006: [678, 201.500, 194.300], 2007: [698, 210.177, 204.745], 2008: [724, 212.425, 219.086], 2009: [742, 216.330, 212.816],
    2010: [746, 218.803, 216.538], 2011: [760, 226.230, 229.380], 2012: [766, 230.221, 232.295], 2013: [779, 233.069, 233.639],
    2014: [798, 236.151, 241.576], 2015: [809, 237.336, 242.240], 2016: [834, 241.353, 236.930], 2017: [864, 246.669, 238.403],
    2018: [891, 252.038, 239.352], 2019: [921, 257.208, 241.726], 2020: [995, 260.229, 250.407], 2021: [1002, 277.948, 266.384],
    2022: [1071, 297.711, 298.284], 2023: [1119, 307.051, 303.224], 2024: [1166, 315.493, 307.972], 2025: [1215, 324.122, 313.954],
    2026: [1239, 336.040, 323.570]
  },

  /* Source pages, linked from the spreadsheet. */
  links: {
    weekly: 'https://fred.stlouisfed.org/series/LES1252881500Q',
    cpi: 'https://fred.stlouisfed.org/series/CPIAUCNS',
    foodCpi: 'https://fred.stlouisfed.org/series/CUUR0000SAF11',
    pizza: 'https://littlecaesars.com/en-us/'
  },

  /* weekly  : median usual weekly earnings, full-time, Q3 (FRED LES1252881500Q)
     foodCpi : CPI food at home, November, not seasonally adjusted (CUUR0000SAF11)
     cpi     : CPI all items, November, not seasonally adjusted (CPIAUCNS)      */
  years: {
    1990: {
      movieTotal: 19.83,   // after the coupon; the film never says how much it was for
      weekly: 412, foodCpi: 133.8, cpi: 133.8,
      pizza: 122.50
    },
    2023: {
      weekly: 1119, foodCpi: 303.224, cpi: 307.051,
      pizza: 91.98,
      items: {
        milk:   { shelf: 2.40,  pack: 'half gallon', scale: [1, 1] },
        tp:     { shelf: 6.98,  pack: '6 rolls',     scale: [2, 3] },
        bread:  { shelf: 2.92,  pack: '20 oz loaf',  scale: [1, 1] },
        tide:   { shelf: 12.97, pack: '92 fl oz',    scale: [64, 92] },
        oj:     { shelf: 3.94,  pack: '52 fl oz',    scale: [1, 1], note: 'Original, No Pulp' },
        sheets: { shelf: 1.97,  pack: '40 sheets',   scale: [1, 2] },
        wrap:   { shelf: 1.97,  pack: '200 sq ft',   scale: [1, 2] },
        turkey: { shelf: 3.48,  pack: '13 oz',       scale: [1, 1], note: 'Honey Roasted Turkey Breast' },
        mac:    { shelf: 3.27,  pack: '12 oz',       scale: [1, 1] },
        army:   { shelf: 8.92,  pack: '50 pieces',   scale: [1, 1], note: 'JA-RU Team Xtreme Soldiers, 50 pieces' }
      }
    },
    2024: {
      weekly: 1166, foodCpi: 307.972, cpi: 315.493,
      pizza: null,
      items: {
        milk:   { shelf: 2.04,  pack: 'half gallon', scale: [1, 1] },
        tp:     { shelf: 6.98,  pack: '6 rolls',     scale: [2, 3] },
        bread:  { shelf: 2.92,  pack: '20 oz loaf',  scale: [1, 1] },
        tide:   { shelf: 12.97, pack: '84 fl oz',    scale: [64, 84] },
        oj:     { shelf: 3.96,  pack: '46 fl oz',    scale: [52, 46], note: 'Original, Some Pulp' },
        sheets: { shelf: 1.97,  pack: '40 sheets',   scale: [1, 2] },
        wrap:   { shelf: 1.97,  pack: '200 sq ft',   scale: [1, 2] },
        turkey: { shelf: 3.48,  pack: '13 oz',       scale: [1, 1], note: 'Honey Roasted Turkey Breast' },
        mac:    { shelf: 2.97,  pack: '12 oz',       scale: [1, 1] },
        army:   { shelf: 7.42,  pack: '100 pieces',  scale: [1, 1], note: '100 pieces, 1.5 inch (3.8 cm) figures' }
      }
    },
    2025: {
      weekly: 1215, foodCpi: 313.954, cpi: 324.122,
      pizza: 98.09,
      items: {
        milk:   { shelf: 1.92,  pack: 'half gallon', scale: [1, 1] },
        tp:     { shelf: 6.98,  pack: '6 rolls',     scale: [2, 3] },
        bread:  { shelf: 2.47,  pack: '20 oz loaf',  scale: [1, 1] },
        tide:   { shelf: 12.97, pack: '80 fl oz',    scale: [64, 80] },
        oj:     { shelf: 4.34,  pack: '46 fl oz',    scale: [52, 46], note: 'Original, Some Pulp' },
        sheets: { shelf: 1.97,  pack: '40 sheets',   scale: [1, 2] },
        wrap:   { shelf: 2.14,  pack: '200 sq ft',   scale: [1, 2] },
        turkey: { shelf: 3.48,  pack: '11.85 oz',    scale: [13, 11.85], note: 'Roasted Turkey Breast & Stuffing' },
        mac:    { shelf: 2.97,  pack: '12 oz',       scale: [1, 1] },
        army:   { shelf: 6.82,  pack: '100 pieces',  scale: [1, 1], note: '100 pieces, 2 inch figures' }
      }
    },
    2026: {
      weekly: 1239, foodCpi: 323.570, cpi: 336.040,
      pizza: 101.78,
      items: {
        milk:   { shelf: 2.16, pack: 'half gallon', scale: [1, 1] },
        tp:     { shelf: 7.26, pack: '6 rolls',     scale: [2, 3] },
        bread:  { shelf: 2.47, pack: '20 oz loaf',  scale: [1, 1] },
        tide:   { shelf: 12.97, pack: '80 fl oz',    scale: [64, 80] },
        oj:     { shelf: 3.88, pack: '46 fl oz',    scale: [52, 46], note: 'Original, Some Pulp' },
        sheets: { shelf: 1.97, pack: '40 sheets',   scale: [1, 2] },
        wrap:   { shelf: 2.14, pack: '200 sq ft',   scale: [1, 2] },
        turkey: { shelf: 3.77, pack: '11.85 oz',    scale: [13, 11.85], note: 'Roasted Turkey Breast & Stuffing' },
        mac:    { shelf: 2.97, pack: '12 oz',       scale: [1, 1] },
        army:   { shelf: 8.46, pack: '100 pieces',  scale: [1, 1], note: 'PERHAPSFIT, 100 pieces, 1.38 inch figures' }
      }
    }
  }
};
