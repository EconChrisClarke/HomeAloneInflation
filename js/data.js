/* Home Alone Price Index: the one file to edit each December.

   To add a year, fill in its `items` (and `pizza`, if you priced one).
   A year stays marked "coming soon" until all ten shelf prices are in.
   The site then works out every total, percent change and chart by itself.

   shelf : price on the Walmart page, in dollars
   pack  : what that price buys today, as text
   scale : [a, b] multiplies the shelf price by a/b to match the size being
           tracked. Use [1, 1] when no adjustment is needed.
   url   : the Walmart page people see when they click an item today         */
window.HOME_ALONE = {
  tax: { grocery: 0.01, general: 0.10 },   // Illinois rates used since 2023

  items: [
    { id: 'milk',   name: 'Whole milk',             size: 'half gallon',    tax: 'grocery', url: 'https://www.walmart.com/ip/10450118' },
    { id: 'tp',     name: 'Quilted Northern',       size: '4 rolls',        tax: 'general', url: 'https://www.walmart.com/ip/1271526795' },
    { id: 'bread',  name: 'Wonder Bread',           size: '20 oz loaf',     tax: 'grocery', url: 'https://www.walmart.com/ip/37858875' },
    { id: 'tide',   name: 'Tide detergent',         size: '64 fl oz',       tax: 'general', url: 'https://www.walmart.com/ip/5060916272' },
    { id: 'oj',     name: 'Tropicana orange juice', size: '52 fl oz',       tax: 'grocery', url: 'https://www.walmart.com/ip/5512318310' },
    { id: 'sheets', name: 'Snuggle dryer sheets',   size: '20 sheets',      tax: 'general', url: 'https://www.walmart.com/ip/13908606' },
    { id: 'wrap',   name: 'Plastic wrap',           size: '100 sq ft',      tax: 'general', url: 'https://www.walmart.com/ip/184907101' },
    { id: 'turkey', name: 'Turkey TV dinner',       size: '13 oz',          tax: 'grocery', url: 'https://www.walmart.com/ip/857503098' },
    { id: 'mac',    name: 'Mac & cheese dinner',    size: '12 oz',          tax: 'grocery', url: 'https://www.walmart.com/ip/10804764' },
    { id: 'army',   name: 'Toy army men',           size: '1 set',          tax: 'general', url: 'https://www.walmart.com/ip/18359070866' }
  ],

  /* The years between the movie and the first modern cart: [weekly, foodCpi], see the series below. */
  history: {
    1991: [427, 135], 1992: [443, 137], 1993: [461, 141.2], 1994: [467, 145.1],
    1995: [484, 149.5], 1996: [493, 157.2], 1997: [504, 159.1], 1998: [525, 162.5],
    1999: [551, 165.1], 2000: [579, 168.8], 2001: [601, 174.7], 2002: [608, 175.5],
    2003: [621, 182.4], 2004: [635, 188.1], 2005: [651, 191], 2006: [678, 194.3],
    2007: [698, 204.745], 2008: [724, 219.086], 2009: [742, 212.816], 2010: [746, 216.538],
    2011: [760, 229.38], 2012: [766, 232.295], 2013: [779, 233.639], 2014: [798, 241.576],
    2015: [809, 242.24], 2016: [834, 236.93], 2017: [864, 238.403], 2018: [891, 239.352],
    2019: [921, 241.726], 2020: [995, 250.407], 2021: [1002, 266.384], 2022: [1071, 298.284]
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
      movieTotal: 19.83, coupon: 1.00,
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
        oj:     { shelf: 3.94,  pack: '52 fl oz',    scale: [1, 1] },
        sheets: { shelf: 1.97,  pack: '40 sheets',   scale: [1, 2] },
        wrap:   { shelf: 1.97,  pack: '200 sq ft',   scale: [1, 2] },
        turkey: { shelf: 3.48,  pack: '13 oz',       scale: [1, 1] },
        mac:    { shelf: 3.27,  pack: '12 oz',       scale: [1, 1] },
        army:   { shelf: 8.92,  pack: '50 pieces',   scale: [1, 1] }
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
        oj:     { shelf: 3.96,  pack: '46 fl oz',    scale: [52, 46] },
        sheets: { shelf: 1.97,  pack: '40 sheets',   scale: [1, 2] },
        wrap:   { shelf: 1.97,  pack: '200 sq ft',   scale: [1, 2] },
        turkey: { shelf: 3.48,  pack: '13 oz',       scale: [1, 1] },
        mac:    { shelf: 2.97,  pack: '12 oz',       scale: [1, 1] },
        army:   { shelf: 7.42,  pack: '100 pieces',  scale: [1, 1] }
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
        oj:     { shelf: 4.34,  pack: '46 fl oz',    scale: [52, 46] },
        sheets: { shelf: 1.97,  pack: '40 sheets',   scale: [1, 2] },
        wrap:   { shelf: 2.14,  pack: '200 sq ft',   scale: [1, 2] },
        turkey: { shelf: 3.48,  pack: '11.85 oz',    scale: [13, 11.85] }, // Turkey Breast & Stuffing; 2023-24 was Honey Roasted Turkey Breast
        mac:    { shelf: 2.97,  pack: '12 oz',       scale: [1, 1] },
        army:   { shelf: 6.82,  pack: '100 pieces',  scale: [1, 1] }
      }
    },
    2026: {
      weekly: 1239, foodCpi: 323.570, cpi: 336.040,
      pizza: null,
      items: {   // fill in shelf prices; check each pack size before trusting its scale
        milk:   { shelf: null, pack: 'half gallon', scale: [1, 1] },
        tp:     { shelf: null, pack: '6 rolls',     scale: [2, 3] },
        bread:  { shelf: null, pack: '20 oz loaf',  scale: [1, 1] },
        tide:   { shelf: null, pack: '80 fl oz',    scale: [64, 80] },
        oj:     { shelf: null, pack: '46 fl oz',    scale: [52, 46] },
        sheets: { shelf: null, pack: '40 sheets',   scale: [1, 2] },
        wrap:   { shelf: null, pack: '200 sq ft',   scale: [1, 2] },
        turkey: { shelf: null, pack: '11.85 oz',    scale: [13, 11.85] },
        mac:    { shelf: null, pack: '12 oz',       scale: [1, 1] },
        army:   { shelf: null, pack: '100 pieces',  scale: [1, 1] }
      }
    }
  }
};
