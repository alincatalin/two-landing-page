// Standard drink maths and the content for /standard-drinks/[container]/.
// Every number on those pages is computed here from volume and ABV, so tables stay consistent with the calculator.

/** Grams of pure alcohol in one standard drink, by country. A UK unit is defined as 10 ml of pure alcohol. */
/** Last content review of the /standard-drinks/ pages. */
export const STANDARD_DRINKS_UPDATED = '2026-12-20';

export const STANDARD_GRAMS = { us: 14, ca: 13.45, au: 10 } as const;
export const ETHANOL_DENSITY = 0.789; // g per ml
export const UK_WEEKLY_UNITS = 14;
export const KCAL_PER_GRAM = 7;

export interface Measure {
  alcoholMl: number;
  grams: number;
  ukUnits: number;
  us: number;
  au: number;
  ca: number;
  kcal: number;
  /** Share of the UK 14-unit weekly guideline, 0-1+. */
  weekShare: number;
}

export function measure(ml: number, abv: number, count = 1): Measure {
  const alcoholMl = (ml * abv * count) / 100;
  const grams = alcoholMl * ETHANOL_DENSITY;
  const ukUnits = alcoholMl / 10;
  return {
    alcoholMl,
    grams,
    ukUnits,
    us: grams / STANDARD_GRAMS.us,
    au: grams / STANDARD_GRAMS.au,
    ca: grams / STANDARD_GRAMS.ca,
    kcal: grams * KCAL_PER_GRAM,
    weekShare: ukUnits / UK_WEEKLY_UNITS,
  };
}

/** One decimal, trailing ".0" dropped: 9.75 → "9.8", 2.0 → "2". */
export const n1 = (x: number) => (Math.round(x * 10) / 10).toString();
export const pct = (x: number) => `${Math.round(x * 100)}%`;
export const oz = (ml: number) => `${Math.round((ml / 29.5735) * 10) / 10} fl oz`;

export type SourceKey = 'niaaa' | 'nhs' | 'nhmrc' | 'ccsa' | 'niaaaBinge' | 'nhsBinge' | 'who';
export const SOURCES: Record<SourceKey, { label: string; url: string; note: string }> = {
  niaaa: { label: 'NIAAA, What is a standard drink?', url: 'https://www.niaaa.nih.gov/alcohols-effects-health/what-standard-drink', note: '14 g of pure alcohol per US standard drink, with beer, wine and spirits examples' },
  nhs: { label: 'NHS, Alcohol units', url: 'https://www.nhs.uk/live-well/alcohol-advice/calculating-alcohol-units/', note: 'one UK unit is 10 ml (8 g) of pure alcohol; the units formula; the 14-unit weekly guideline' },
  nhmrc: { label: 'NHMRC, Australian alcohol guidelines', url: 'https://www.nhmrc.gov.au/health-advice/alcohol', note: '10 g of alcohol per Australian standard drink' },
  ccsa: { label: "CCSA, Canada's Guidance on Alcohol and Health", url: 'https://www.ccsa.ca/en/guidance-tools-resources/substances/alcohol/canadas-guidance-alcohol-and-health', note: '13.45 g of alcohol per Canadian standard drink' },
  niaaaBinge: { label: 'NIAAA, Drinking levels defined', url: 'https://www.niaaa.nih.gov/alcohol-health/overview-alcohol-consumption/moderate-binge-drinking', note: 'binge drinking: about 5 drinks for men or 4 for women in about 2 hours' },
  nhsBinge: { label: 'NHS, The risks of drinking too much', url: 'https://www.nhs.uk/live-well/alcohol-advice/the-risks-of-drinking-too-much/', note: 'binge drinking in the UK: more than 8 units (men) or 6 units (women) in a single session' },
  who: { label: 'WHO, Alcohol fact sheet', url: 'https://www.who.int/news-room/fact-sheets/detail/alcohol', note: 'no level of alcohol consumption is free of health risk' },
};

export interface Size { label: string; ml: number }
export interface Recipe { name: string; spec: string; parts: { ml: number; abv: number }[] }

export interface Container {
  slug: string;
  /** "a bottle of wine": used in running text. */
  name: string;
  /** "Bottle of wine": breadcrumbs and cards. */
  label: string;
  title: string;
  description: string;
  h1: string;
  /** The most common size and strength: drives the answer box and the calculator prefill. */
  primary: { ml: number; abv: number; label: string };
  sizes: Size[];
  abvs: number[];
  /** For cocktails: per-recipe rows instead of a size x ABV grid. */
  recipes?: Recipe[];
  /** Hand-written context. Trusted HTML (inline links and emphasis only). */
  intro: string[];
  /** Extra hand-written sections. */
  sections: { h2: string; html: string }[];
  faq: { q: string; a: string }[];
  related: string[];
  sources: SourceKey[];
}

const m = measure;

export const containers: Container[] = [
  {
    slug: 'pint-of-beer',
    name: 'a pint of beer',
    label: 'Pint of beer',
    title: 'How Many Units in a Pint of Beer? UK and US Pints',
    description: `A UK pint (568 ml) of 4% beer is ${n1(m(568, 4).ukUnits)} units or ${n1(m(568, 4).us)} US standard drinks. A US pint (473 ml) of 5% beer is ${n1(m(473, 5).us)} drinks. Full table by strength.`,
    h1: 'How many units are in a pint of beer?',
    primary: { ml: 568, abv: 4, label: 'UK pint at 4%' },
    sizes: [
      { label: 'Half pint (UK, 284 ml)', ml: 284 },
      { label: 'US pint (16 fl oz, 473 ml)', ml: 473 },
      { label: 'UK pint (20 fl oz, 568 ml)', ml: 568 },
    ],
    abvs: [3.5, 4, 4.5, 5, 6.5],
    intro: [
      'There are two pints, and they are not the same size. A <strong>UK (imperial) pint is 568 ml</strong>, or 20 imperial fluid ounces. A <strong>US pint is 473 ml</strong>, or 16 US fluid ounces. The UK pint holds about a fifth more beer, so a "pint" in a London pub and a "pint" in a Chicago bar are different amounts of alcohol even at the same strength.',
      'The other variable is strength. A session lager at 4% and a craft IPA at 6.5% look identical in the glass, but the IPA has over 60% more alcohol. That is why the table below lists both size and ABV: check the strength on the tap or the can, then read across.',
      'If you have seen "568 × 4" written somewhere, it is the NHS units formula applied to a pint: 568 ml × 4% ABV ÷ 1,000 = 2.27, so a pint of 4% beer is about 2.3 UK units.',
    ],
    sections: [
      { h2: 'Two pints, two numbers', html: `<p>On the 2-2-2 rule (at most 2 drinks on at most 2 days a week), a UK pint of 4% beer counts as about 1.3 drinks, not one. Two pints is closer to 2.6 US standard drinks, or ${n1(m(568, 4, 2).ukUnits)} UK units, which is a third of the UK weekly guideline. Halves, or a lower-strength beer, keep two drinks at two.</p>` },
    ],
    faq: [
      { q: 'How many units are in a pint of beer?', a: `A UK pint (568 ml) of 4% beer is ${n1(m(568, 4).ukUnits)} units; at 5% it is ${n1(m(568, 5).ukUnits)} units. Use 568 × ABV ÷ 1,000 for any other strength.` },
      { q: 'How many standard drinks is a pint of beer?', a: `In US standard drinks, a UK pint of 4% beer is ${n1(m(568, 4).us)} and a US pint of 5% beer is ${n1(m(473, 5).us)}. In Australian standard drinks, a UK pint of 4% beer is ${n1(m(568, 4).au)}.` },
      { q: 'Is a pint of beer one drink?', a: 'Not by any official measure. Even a US pint of ordinary 5% beer is about 1.3 US standard drinks, because a US standard drink of beer is 12 fl oz, not 16.' },
      { q: 'What does 568 x 4 mean?', a: 'It is the NHS units formula for a pint: volume in ml (568) times ABV (4%), divided by 1,000, which gives 2.27 units.' },
    ],
    related: ['can-of-beer', 'bottle-of-beer', 'pint-of-cider'],
    sources: ['nhs', 'niaaa', 'nhmrc'],
  },
  {
    slug: 'can-of-beer',
    name: 'a can of beer',
    label: 'Can of beer',
    title: 'How Many Standard Drinks in a Can of Beer? (By Size)',
    description: `A 12 oz (355 ml) can of 5% beer is ${n1(m(355, 5).us)} US standard drink and ${n1(m(355, 5).ukUnits)} UK units. 330, 440, 500 ml and tallboy cans compared, by strength.`,
    h1: 'How many standard drinks are in a can of beer?',
    primary: { ml: 355, abv: 5, label: '12 oz can at 5%' },
    sizes: [
      { label: '330 ml (UK/EU)', ml: 330 },
      { label: '355 ml (US 12 oz)', ml: 355 },
      { label: '375 ml (Australia)', ml: 375 },
      { label: '440 ml (UK)', ml: 440 },
      { label: '473 ml (US 16 oz tallboy)', ml: 473 },
      { label: '500 ml (EU)', ml: 500 },
    ],
    abvs: [3.5, 4.5, 5, 6.5, 8],
    intro: [
      'A can is the one drink where the label does the work for you: the volume is printed on it, and so is the ABV. The catch is that "a can" covers sizes from 330 ml to 568 ml, and strengths from 3.5% to 8% or more.',
      'The US standard drink was built around a can. A <strong>12 oz (355 ml) can of 5% beer is exactly one US standard drink</strong>, which is why it is NIAAA\'s go-to example. Move to a 16 oz tallboy or a 7% craft beer and the same "one can" becomes one and a half or two drinks.',
      'In the UK, the common sizes are 330 ml and 440 ml. A 440 ml can of 4.5% lager is 2 units. Australian cans are usually 375 ml, and Australian law requires the number of standard drinks to be printed on the label, so check it there first.',
    ],
    sections: [
      { h2: 'The multipack maths', html: `<p>A four-pack of 440 ml cans at 4.5% is ${n1(m(440, 4.5, 4).ukUnits)} UK units, more than half the UK weekly guideline. A six-pack of 12 oz cans at 5% is ${n1(m(355, 5, 6).us)} US standard drinks, which is above NIAAA's binge threshold if drunk in one evening. Counting cans is easy; counting what is in them is what makes the number honest.</p>` },
    ],
    faq: [
      { q: 'Is a can of beer one standard drink?', a: `Only a 12 oz (355 ml) can at about 5%. A 440 ml can at 4.5% is ${n1(m(440, 4.5).us)} US standard drinks and a 16 oz can at 6.5% is ${n1(m(473, 6.5).us)}.` },
      { q: 'How many units are in a 440 ml can?', a: `At 4.5% ABV a 440 ml can is ${n1(m(440, 4.5).ukUnits)} UK units; at 5% it is ${n1(m(440, 5).ukUnits)} units.` },
      { q: 'How many units are in a 330 ml can?', a: `At 5% a 330 ml can is ${n1(m(330, 5).ukUnits)} UK units, or ${n1(m(330, 5).us)} US standard drinks.` },
      { q: 'How many standard drinks in an Australian 375 ml can?', a: `At 4.8% (full strength) it is ${n1(m(375, 4.8).au)} Australian standard drinks; at 3.5% (mid strength) it is ${n1(m(375, 3.5).au)}.` },
    ],
    related: ['pint-of-beer', 'bottle-of-beer', 'hard-seltzer'],
    sources: ['niaaa', 'nhs', 'nhmrc'],
  },
  {
    slug: 'bottle-of-beer',
    name: 'a bottle of beer',
    label: 'Bottle of beer',
    title: 'How Many Units in a Bottle of Beer? 330, 355 and 500 ml',
    description: `A 330 ml bottle of 5% beer is ${n1(m(330, 5).ukUnits)} UK units (${n1(m(330, 5).us)} US standard drinks). A 500 ml bottle of 5% ale is ${n1(m(500, 5).ukUnits)} units. Chart by size and strength.`,
    h1: 'How many units are in a bottle of beer?',
    primary: { ml: 330, abv: 5, label: '330 ml bottle at 5%' },
    sizes: [
      { label: '275 ml (small bottle)', ml: 275 },
      { label: '330 ml (UK/EU)', ml: 330 },
      { label: '355 ml (US 12 oz)', ml: 355 },
      { label: '375 ml (Australian stubby)', ml: 375 },
      { label: '500 ml (UK ale)', ml: 500 },
    ],
    abvs: [0.5, 3.5, 4.5, 5, 6, 7.5],
    intro: [
      'Bottled beer comes in more sizes than most people realise. The small bottles of continental lager are often 275 ml or 330 ml, US bottles are 12 fl oz (355 ml), Australian stubbies are 375 ml, and British ales are commonly sold in 500 ml bottles.',
      'That last one catches people out. A <strong>500 ml bottle of 5% ale is 2.5 UK units</strong>, more than a pint of ordinary 4% lager. Stronger Belgian-style and imported beers at 7% to 9% can make a single bottle worth two or three US standard drinks.',
      'Alcohol-free beers labelled 0.5% are included in the table so you can see how little they contribute: a 330 ml bottle of 0.5% beer is about 0.2 UK units. Beers labelled 0.0% contain effectively none.',
    ],
    sections: [
      { h2: 'Bottle or pint?', html: `<p>A 330 ml bottle of 5% beer (${n1(m(330, 5).ukUnits)} units) has less alcohol than a UK pint of 4% (${n1(m(568, 4).ukUnits)} units). If you are trying to stop at two drinks, switching from pints to bottles is one of the easiest changes you can make: the drink is smaller, so two drinks stays close to two standard drinks.</p>` },
    ],
    faq: [
      { q: 'How many units in a 330 ml bottle of beer?', a: `At 5% ABV, ${n1(m(330, 5).ukUnits)} units. At 4.5%, ${n1(m(330, 4.5).ukUnits)} units.` },
      { q: 'How many units in a 500 ml bottle of beer?', a: `At 5% ABV, ${n1(m(500, 5).ukUnits)} units; at 4.5%, ${n1(m(500, 4.5).ukUnits)} units; at 6%, ${n1(m(500, 6).ukUnits)} units.` },
      { q: 'Is a bottle of beer one standard drink?', a: 'In the US, a 12 oz bottle at about 5% is one standard drink. A stronger beer, or a larger bottle, is more than one.' },
      { q: 'Does 0.5% beer count?', a: 'It contains a very small amount of alcohol: a 330 ml bottle of 0.5% beer is about 0.2 UK units. Many people treat it as alcohol-free; if you need to avoid alcohol completely, choose 0.0%.' },
    ],
    related: ['can-of-beer', 'pint-of-beer', 'hard-seltzer'],
    sources: ['nhs', 'niaaa', 'nhmrc'],
  },
  {
    slug: 'glass-of-wine',
    name: 'a glass of wine',
    label: 'Glass of wine',
    title: 'How Many Units in a Glass of Wine? 125, 175 and 250 ml',
    description: `A 175 ml glass of 13% wine is ${n1(m(175, 13).ukUnits)} UK units; a 250 ml glass is ${n1(m(250, 13).ukUnits)}. A US 5 oz glass at 12% is one standard drink. Chart by glass and strength.`,
    h1: 'How many units are in a glass of wine?',
    primary: { ml: 175, abv: 13, label: '175 ml glass at 13%' },
    sizes: [
      { label: '125 ml (UK small)', ml: 125 },
      { label: '150 ml (US 5 oz)', ml: 150 },
      { label: '175 ml (UK medium)', ml: 175 },
      { label: '250 ml (UK large)', ml: 250 },
    ],
    abvs: [11, 12, 13, 14, 15],
    intro: [
      'A "glass of wine" is the least standard drink there is. The <strong>US standard glass is 5 fl oz (150 ml) of 12% wine</strong>, which is one US standard drink. UK pubs and restaurants usually offer 125 ml, 175 ml and 250 ml, and the 250 ml "large" glass is a third of a bottle.',
      'Strength has crept up too. Many reds and some whites are now 13.5% to 15%, against the 12% used in most official examples. A large glass of 14% wine is 3.5 UK units, a quarter of the UK weekly guideline in one glass.',
      'At home there is no measure at all, and wine glasses have grown much larger over the decades. Pour your usual glass into a measuring jug once. Most people find their "glass" is 175 to 250 ml.',
    ],
    sections: [
      { h2: 'What a glass means on the 2-2-2 rule', html: `<p>Two small (125 ml) glasses of 12% wine are about ${n1(m(125, 12, 2).us)} US standard drinks: on plan. Two large (250 ml) glasses of 13% are ${n1(m(250, 13, 2).us)}, nearly double. Asking for the small glass, or pouring 125 ml at home, is the single biggest change most wine drinkers can make. More ideas in <a href="/blog/how-to-drink-less-wine/">how to drink less wine</a>.</p>` },
    ],
    faq: [
      { q: 'How many units in a 175 ml glass of wine?', a: `At 12% it is ${n1(m(175, 12).ukUnits)} units; at 13%, ${n1(m(175, 13).ukUnits)}; at 14%, ${n1(m(175, 14).ukUnits)}.` },
      { q: 'How many units in a 250 ml glass of wine?', a: `At 12% it is ${n1(m(250, 12).ukUnits)} units; at 13%, ${n1(m(250, 13).ukUnits)}; at 14%, ${n1(m(250, 14).ukUnits)}. That is a third of a 750 ml bottle.` },
      { q: 'Is a glass of wine one standard drink?', a: 'Only a 5 oz (150 ml) glass at about 12%. Restaurant pours are often 6 to 9 oz, which is 1.2 to 1.9 US standard drinks.' },
      { q: 'What is a standard glass of wine in ml?', a: 'In the US, 150 ml (5 fl oz). UK venues usually serve 125, 175 or 250 ml, and must offer the 125 ml size.' },
    ],
    related: ['bottle-of-wine', 'prosecco-and-champagne', 'shot-of-spirits'],
    sources: ['nhs', 'niaaa', 'nhmrc'],
  },
  {
    slug: 'bottle-of-wine',
    name: 'a bottle of wine',
    label: 'Bottle of wine',
    title: 'How Many Standard Drinks in a Bottle of Wine? (Units, US, AU)',
    description: `A 750 ml bottle of 13% wine is ${n1(m(750, 13).ukUnits)} UK units, ${n1(m(750, 13).us)} US standard drinks and ${n1(m(750, 13).au)} Australian standard drinks. By strength, glass count and calories.`,
    h1: 'How many standard drinks are in a bottle of wine?',
    primary: { ml: 750, abv: 13, label: '750 ml bottle at 13%' },
    sizes: [
      { label: 'Mini bottle (187 ml)', ml: 187 },
      { label: 'Half bottle (375 ml)', ml: 375 },
      { label: 'Standard bottle (750 ml)', ml: 750 },
      { label: 'Magnum (1.5 l)', ml: 1500 },
    ],
    abvs: [11, 12, 13, 14, 15],
    intro: [
      `A standard bottle of wine is 750 ml. At 13%, a common strength for both reds and whites, it holds <strong>${n1(m(750, 13).ukUnits)} UK units, ${n1(m(750, 13).us)} US standard drinks or ${n1(m(750, 13).au)} Australian standard drinks</strong>. That is six small (125 ml) glasses, four medium (175 ml) glasses with a little left over, or three large (250 ml) glasses.`,
      'Strength makes more difference than people expect. The same bottle at 11% (many Rieslings and lighter whites) is about 8 units; at 15% (some Zinfandels, Shiraz and Amarone) it is over 11.',
      'People often search for this because they are wondering about their own evenings. That is a good question to ask, and the numbers below are meant to help you answer it honestly, without judgement.',
    ],
    sections: [
      { h2: 'Is a bottle of wine a night too much?', html: `<p><strong>By every official yardstick, a whole bottle in one evening is a heavy drinking session.</strong> At 13% it is ${n1(m(750, 13).ukUnits)} UK units, ${pct(m(750, 13).weekShare)} of the UK's 14-unit weekly guideline, and above the NHS definition of binge drinking (more than 6 units for women or 8 for men in one session). In US terms it is ${n1(m(750, 13).us)} standard drinks, above NIAAA's binge threshold of 4 drinks for women or 5 for men in about two hours.</p><p>If a bottle a night has become your normal, it is common and you are not alone, and it is worth changing gradually rather than all at once. Count the glasses for a week, move to smaller glasses, and add alcohol-free days. <a href="/blog/how-to-drink-less-alcohol/">How to drink less</a> and <a href="/blog/how-to-drink-less-wine/">how to drink less wine</a> have practical steps. If you drink this much most days, or feel unwell when you don't, speak to a doctor before cutting down, because stopping suddenly can be unsafe.</p>` },
      { h2: 'How many glasses in a bottle of wine?', html: '<p>A 750 ml bottle pours six 125 ml glasses, five 150 ml (US 5 oz) glasses, about four 175 ml glasses or three 250 ml glasses. At home, where pours are rarely measured, most bottles go further than people think in the first glass and not as far by the third.</p>' },
    ],
    faq: [
      { q: 'How many units in a bottle of wine?', a: `A 750 ml bottle of 12% wine is ${n1(m(750, 12).ukUnits)} UK units; at 13% it is ${n1(m(750, 13).ukUnits)}; at 14% it is ${n1(m(750, 14).ukUnits)}.` },
      { q: 'How many standard drinks in a bottle of wine in the US?', a: `About ${n1(m(750, 12).us)} at 12% ABV and ${n1(m(750, 13).us)} at 13%. A US standard drink of wine is 5 oz at 12%, and a bottle is about 25 oz.` },
      { q: 'How many standard drinks in a bottle of wine in Australia?', a: `About ${n1(m(750, 13).au)} at 13% and ${n1(m(750, 14).au)} at 14%. Australian wine labels must state the number of standard drinks.` },
      { q: 'How many calories are in a bottle of wine?', a: `The alcohol alone in a 750 ml bottle at 13% provides about ${Math.round(m(750, 13).kcal / 10) * 10} kcal. Sugar adds more, especially in sweeter wines, so the total is usually higher.` },
      { q: 'Is half a bottle of wine a day too much?', a: `Half a bottle at 13% is about ${n1(m(375, 13).ukUnits)} UK units. Every day, that is around ${Math.round(m(375, 13).ukUnits * 7)} units a week, well over the UK guideline of 14. Talk to a doctor if you want advice for your situation.` },
    ],
    related: ['glass-of-wine', 'prosecco-and-champagne', 'bottle-of-spirits'],
    sources: ['nhs', 'niaaa', 'nhmrc', 'nhsBinge', 'niaaaBinge'],
  },
  {
    slug: 'prosecco-and-champagne',
    name: 'a bottle of prosecco or champagne',
    label: 'Prosecco and champagne',
    title: 'How Many Units in Prosecco and Champagne? Glass and Bottle',
    description: `A 750 ml bottle of 11% prosecco is ${n1(m(750, 11).ukUnits)} UK units (${n1(m(750, 11).us)} US standard drinks). A 125 ml flute is ${n1(m(125, 11).ukUnits)} units. Champagne, cava and minis compared.`,
    h1: 'How many units are in prosecco and champagne?',
    primary: { ml: 750, abv: 11, label: '750 ml prosecco at 11%' },
    sizes: [
      { label: 'Flute (125 ml)', ml: 125 },
      { label: 'Mini bottle (200 ml)', ml: 200 },
      { label: 'Bottle (750 ml)', ml: 750 },
    ],
    abvs: [10.5, 11, 11.5, 12, 12.5],
    intro: [
      'Sparkling wine is usually a little lighter than still wine. <strong>Prosecco is typically 10.5% to 11.5%, while champagne and cava are usually 11.5% to 12.5%.</strong> A standard 750 ml bottle of prosecco at 11% is about 8 UK units; the same bottle of champagne at 12% is 9 units, the same as a bottle of still white wine.',
      'Flutes look small, and that is part of the problem. A 125 ml flute of prosecco is 1.4 UK units, roughly one US standard drink, but flutes are topped up constantly at parties, weddings and New Year\'s Eve, which makes them very hard to count.',
      'Mini bottles (200 ml) are a useful middle ground if you want a fixed amount: a 200 ml bottle of 11% prosecco is 2.2 units, one and a quarter US standard drinks, and it ends when it ends.',
    ],
    sections: [
      { h2: 'Counting at a celebration', html: `<p>Top-ups are the reason a "glass or two" of fizz becomes a bottle. Hold your glass rather than leaving it on the table, decide in advance how many you will have, and switch to an alcohol-free sparkling drink once you reach it. See <a href="/blog/how-to-drink-less-at-holiday-parties/">how to drink less at holiday parties</a> for a full plan.</p>` },
    ],
    faq: [
      { q: 'How many units in a bottle of prosecco?', a: `At 11% ABV, a 750 ml bottle of prosecco is ${n1(m(750, 11).ukUnits)} UK units. At 11.5% it is ${n1(m(750, 11.5).ukUnits)}.` },
      { q: 'How many units in a glass of prosecco?', a: `A 125 ml flute at 11% is ${n1(m(125, 11).ukUnits)} units. A larger 175 ml glass is ${n1(m(175, 11).ukUnits)} units.` },
      { q: 'How many standard drinks in a bottle of champagne?', a: `At 12% a 750 ml bottle of champagne is ${n1(m(750, 12).us)} US standard drinks, ${n1(m(750, 12).ukUnits)} UK units or ${n1(m(750, 12).au)} Australian standard drinks.` },
      { q: 'Is prosecco stronger than wine?', a: 'Usually not. Prosecco is typically 10.5% to 11.5%, a little lower than most still wines at 12% to 14%. The bubbles can make it feel quicker, but the alcohol per glass is similar or lower.' },
    ],
    related: ['bottle-of-wine', 'glass-of-wine', 'cocktails'],
    sources: ['nhs', 'niaaa', 'nhmrc'],
  },
  {
    slug: 'shot-of-spirits',
    name: 'a shot of spirits',
    label: 'Shot of spirits',
    title: 'How Many Units in a Shot? 25 ml, 35 ml and 1.5 oz Compared',
    description: `A 25 ml shot of 40% spirit is exactly 1 UK unit. A US 1.5 oz (44 ml) shot is 1 US standard drink. 30 ml Australian nips and 35 ml measures compared, by strength.`,
    h1: 'How many units are in a shot?',
    primary: { ml: 25, abv: 40, label: '25 ml single at 40%' },
    sizes: [
      { label: '25 ml (UK single)', ml: 25 },
      { label: '30 ml (Australian nip)', ml: 30 },
      { label: '35 ml (UK/Ireland larger single)', ml: 35 },
      { label: '44 ml (US 1.5 oz)', ml: 44 },
    ],
    abvs: [37.5, 40, 43, 46],
    intro: [
      'A shot is the easiest drink to count, as long as you know which shot you mean. In the UK, spirits like gin, vodka, rum and whisky must be sold in measures of <strong>25 ml or 35 ml</strong> (a pub picks one). In Ireland the measure is 35.5 ml, in Australia a nip is 30 ml, and in the US a standard shot is <strong>1.5 fl oz, about 44 ml</strong>.',
      'This is where the "10 ml" figure comes from. A UK unit is 10 ml of pure alcohol, and a 25 ml single of 40% spirit contains exactly that. So a 25 ml shot is one unit, but 10 ml is the alcohol in it, not the size of the serving. A US shot is bigger, and it equals one US standard drink.',
      'Strength matters less for spirits than for beer and wine, but it still matters. Most vodka and gin is 37.5% to 40%; many whiskies are 40% to 46%, and cask-strength bottlings can be over 55%.',
    ],
    sections: [
      { h2: 'Is a standard serving of spirits 10 ml?', html: '<p><strong>No.</strong> 10 ml is the pure alcohol in one UK unit. A UK single measure of spirits is 25 ml (or 35 ml) of 40% spirit, and a US standard pour is 1.5 fl oz (44 ml). If you are answering a quiz question, the statement "a standard sample size of spirits is 10 ml" is false.</p>' },
    ],
    faq: [
      { q: 'How many units in a single shot?', a: `A 25 ml single of 40% spirit is ${n1(m(25, 40).ukUnits)} UK unit. A 35 ml single is ${n1(m(35, 40).ukUnits)} units.` },
      { q: 'Is a shot one standard drink?', a: 'In the US, a 1.5 oz shot of 40% spirit is one standard drink. A UK 25 ml single is a little over half a US standard drink.' },
      { q: 'How many ml is a shot?', a: 'It depends on the country: 25 or 35 ml in the UK, 35.5 ml in Ireland, 30 ml in Australia and about 44 ml (1.5 fl oz) in the US.' },
      { q: 'Is a standard serving of spirits 10 ml?', a: 'No. 10 ml is the pure alcohol in one UK unit. A UK single serving is 25 ml of 40% spirit, which contains 10 ml of alcohol.' },
    ],
    related: ['double-spirits', 'bottle-of-spirits', 'cocktails'],
    sources: ['nhs', 'niaaa', 'nhmrc'],
  },
  {
    slug: 'double-spirits',
    name: 'a double',
    label: 'Double (spirits)',
    title: 'How Many Units in a Double? Gin, Vodka and Whisky',
    description: `A 50 ml double of 40% spirit is ${n1(m(50, 40).ukUnits)} UK units (${n1(m(50, 40).us)} US standard drinks). A 70 ml double is ${n1(m(70, 40).ukUnits)}. Doubles by measure and strength, plus the mixer question.`,
    h1: 'How many units are in a double?',
    primary: { ml: 50, abv: 40, label: '50 ml double at 40%' },
    sizes: [
      { label: '50 ml (UK double, 2 × 25 ml)', ml: 50 },
      { label: '60 ml (Australian double)', ml: 60 },
      { label: '59 ml (US 2 oz)', ml: 59 },
      { label: '70 ml (UK double, 2 × 35 ml)', ml: 70 },
    ],
    abvs: [37.5, 40, 43, 46],
    intro: [
      'A double is two measures, so it is two singles\' worth of alcohol, even if it comes in the same glass with the same amount of tonic. In a UK pub using 25 ml measures, <strong>a double is 50 ml: 2 units</strong>. In a pub using 35 ml measures, it is 70 ml and 2.8 units.',
      'Doubles are the easiest way to drink more than you meant to without noticing, because the drink looks and lasts the same. In many bars, especially in the US, a "double" is not a fixed amount; 2 oz (59 ml) is common, and generous pours are larger.',
      'At home, free-poured gin and tonics are often doubles or more. A jigger, or a 25 ml measure, makes the count real.',
    ],
    sections: [
      { h2: 'Does the mixer change the units?', html: '<p>No. Units count only the alcohol, so a double gin with tonic, with soda or neat is the same 2 units. The mixer adds volume and often sugar, which can make a drink feel lighter than it is. Slimline mixers cut calories, not alcohol.</p>' },
    ],
    faq: [
      { q: 'How many units in a double vodka?', a: `A 50 ml double of 37.5% vodka is ${n1(m(50, 37.5).ukUnits)} units; at 40% it is ${n1(m(50, 40).ukUnits)} units.` },
      { q: 'How many units in a double gin and tonic?', a: `With a 50 ml double of 40% gin, ${n1(m(50, 40).ukUnits)} units. The tonic adds no alcohol.` },
      { q: 'Is a double two standard drinks?', a: `In UK units, a 50 ml double of 40% spirit is 2 units. In US standard drinks it is ${n1(m(50, 40).us)}; a 3 oz US double would be 2.` },
      { q: 'How many units in a double whisky?', a: `At 40%, a 50 ml double is ${n1(m(50, 40).ukUnits)} units; at 46%, ${n1(m(50, 46).ukUnits)} units.` },
    ],
    related: ['shot-of-spirits', 'bottle-of-spirits', 'cocktails'],
    sources: ['nhs', 'niaaa', 'nhmrc'],
  },
  {
    slug: 'bottle-of-spirits',
    name: 'a bottle of spirits',
    label: 'Bottle of spirits',
    title: 'How Many Units in a Bottle of Vodka, Gin or Whisky?',
    description: `A 700 ml bottle of 40% spirit is ${n1(m(700, 40).ukUnits)} UK units; a 750 ml US fifth is ${n1(m(750, 40).us)} US standard drinks. Shots per bottle and units by size and strength.`,
    h1: 'How many units are in a bottle of spirits?',
    primary: { ml: 700, abv: 40, label: '700 ml bottle at 40%' },
    sizes: [
      { label: 'Half bottle (350 / 375 ml)', ml: 350 },
      { label: '700 ml (UK/EU/AU)', ml: 700 },
      { label: '750 ml (US "fifth")', ml: 750 },
      { label: '1 litre', ml: 1000 },
      { label: '1.75 l (US "handle")', ml: 1750 },
    ],
    abvs: [37.5, 40, 43, 46],
    intro: [
      `Spirits bottles are sold in 700 ml in the UK, EU and Australia and in 750 ml in the US, where the size is still called a "fifth". At 40%, <strong>a 700 ml bottle is ${n1(m(700, 40).ukUnits)} UK units</strong>, twice the UK weekly guideline, and a 750 ml bottle is ${n1(m(750, 40).us)} US standard drinks.`,
      'A bottle is useful as a household number rather than an evening number. If a bottle of gin lasts a fortnight in your house, that is 14 units a week for whoever is drinking it; if it lasts a week, it is 28.',
      'The table also shows how many measures each bottle pours, which is how bars think about it: 28 singles from a 700 ml bottle at 25 ml, 20 at 35 ml, and about 17 US shots from a 750 ml fifth.',
    ],
    sections: [
      { h2: 'How many shots in a bottle?', html: '<p>A 700 ml bottle holds 28 × 25 ml singles or 20 × 35 ml singles. A 750 ml bottle holds 30 × 25 ml, or about 17 × 1.5 oz (44 ml) US shots. A 1.75 l handle holds about 39 US shots.</p>' },
    ],
    faq: [
      { q: 'How many units in a bottle of vodka?', a: `A 700 ml bottle of 37.5% vodka is ${n1(m(700, 37.5).ukUnits)} units; at 40% it is ${n1(m(700, 40).ukUnits)} units.` },
      { q: 'How many standard drinks in a fifth?', a: `A 750 ml fifth of 40% spirit is about ${n1(m(750, 40).us)} US standard drinks.` },
      { q: 'How many units in a bottle of whisky?', a: `At 40%, a 700 ml bottle is ${n1(m(700, 40).ukUnits)} units; at 46%, ${n1(m(700, 46).ukUnits)} units.` },
      { q: 'How long should a bottle of spirits last?', a: `There is no right answer, but the maths helps: at the UK guideline of 14 units a week, a 700 ml bottle of 40% spirit would be your whole allowance for two weeks, with nothing else.` },
    ],
    related: ['shot-of-spirits', 'double-spirits', 'bottle-of-wine'],
    sources: ['nhs', 'niaaa', 'nhmrc'],
  },
  {
    slug: 'pint-of-cider',
    name: 'a pint of cider',
    label: 'Pint of cider',
    title: 'How Many Units in a Pint of Cider? Regular and Strong',
    description: `A UK pint (568 ml) of 4.5% cider is ${n1(m(568, 4.5).ukUnits)} units; at 7.5% it is ${n1(m(568, 7.5).ukUnits)}. Pints, 500 ml bottles and US hard cider compared by strength.`,
    h1: 'How many units are in a pint of cider?',
    primary: { ml: 568, abv: 4.5, label: 'UK pint at 4.5%' },
    sizes: [
      { label: '330 ml bottle or can', ml: 330 },
      { label: '355 ml (US 12 oz)', ml: 355 },
      { label: '500 ml bottle', ml: 500 },
      { label: '568 ml (UK pint)', ml: 568 },
    ],
    abvs: [4, 4.5, 5, 6, 7.5],
    intro: [
      'Cider is often a little stronger than the beer it is served next to. Mainstream UK draught ciders are usually 4% to 5%, fruit ciders 4%, and "strong" or farmhouse ciders 6% to 8.4%. US hard ciders are commonly 5% to 7%.',
      `That spread matters: <strong>a pint of 4.5% cider is ${n1(m(568, 4.5).ukUnits)} units, and a pint of 7.5% cider is ${n1(m(568, 7.5).ukUnits)}</strong>, nearly a third of the UK weekly guideline in one glass. Sweetness hides strength, which is why cider is easy to drink faster than intended.`,
      'Cider is also commonly sold in 500 ml bottles. A 500 ml bottle at 4.5% is 2.25 units, close to a pint.',
    ],
    sections: [
      { h2: 'Cider and calories', html: `<p>The alcohol in a pint of 4.5% cider provides about ${Math.round(m(568, 4.5).kcal / 10) * 10} kcal, and the sugar in sweeter ciders can add as much again. If calories are part of why you are cutting back, the <a href="/tools/alcohol-savings-calculator/">alcohol savings calculator</a> totals them by week and year.</p>` },
    ],
    faq: [
      { q: 'How many units in a pint of cider?', a: `At 4.5% a UK pint of cider is ${n1(m(568, 4.5).ukUnits)} units; at 5%, ${n1(m(568, 5).ukUnits)}; at 7.5%, ${n1(m(568, 7.5).ukUnits)}.` },
      { q: 'How many units in a 500 ml bottle of cider?', a: `At 4.5% it is ${n1(m(500, 4.5).ukUnits)} units; at 5%, ${n1(m(500, 5).ukUnits)} units.` },
      { q: 'Is cider stronger than beer?', a: 'Often slightly. Mainstream UK ciders are 4% to 5% against 3.5% to 4.5% for many lagers and bitters, and strong ciders go up to 8.4%.' },
      { q: 'How many standard drinks in a hard cider?', a: `A 12 oz (355 ml) hard cider at 5% is ${n1(m(355, 5).us)} US standard drink; at 6.5% it is ${n1(m(355, 6.5).us)}.` },
    ],
    related: ['pint-of-beer', 'can-of-beer', 'hard-seltzer'],
    sources: ['nhs', 'niaaa', 'nhmrc'],
  },
  {
    slug: 'hard-seltzer',
    name: 'a hard seltzer',
    label: 'Hard seltzer',
    title: 'How Many Standard Drinks in a Hard Seltzer? (By Can Size)',
    description: `A 12 oz (355 ml) hard seltzer at 5% is ${n1(m(355, 5).us)} US standard drink; a 330 ml can at 4.5% is ${n1(m(330, 4.5).ukUnits)} UK units. 16 oz, 24 oz and 8% cans compared.`,
    h1: 'How many standard drinks are in a hard seltzer?',
    primary: { ml: 355, abv: 5, label: '12 oz can at 5%' },
    sizes: [
      { label: '330 ml (UK/EU)', ml: 330 },
      { label: '355 ml (US 12 oz)', ml: 355 },
      { label: '473 ml (US 16 oz)', ml: 473 },
      { label: '710 ml (US 24 oz)', ml: 710 },
    ],
    abvs: [4, 4.5, 5, 8],
    intro: [
      'Hard seltzers are marketed as light, and per can they usually are: most are <strong>4% to 5% ABV in a 330 ml or 12 oz (355 ml) can</strong>, about one US standard drink or 1.5 to 1.8 UK units. That is the same alcohol as a regular beer.',
      'The catch is the bigger and stronger cans. US stores now sell 16 oz and 24 oz cans and 8% "extra" seltzers. A 24 oz can at 8% is four US standard drinks in one can, more than a whole day on the 2-2-2 rule.',
      'Because seltzers taste like flavoured water and are low in calories, they are easy to drink quickly. Count cans, and check the size and strength on the label.',
    ],
    sections: [
      { h2: 'Seltzer, beer or wine: which has less alcohol?', html: `<p>Per typical serving, they are close: a 12 oz seltzer at 5% (${n1(m(355, 5).us)}), a 12 oz beer at 5% (${n1(m(355, 5).us)}) and a 5 oz glass of 12% wine (${n1(m(150, 12).us)}) are all about one US standard drink. Seltzers are lower in calories and sugar, not in alcohol.</p>` },
    ],
    faq: [
      { q: 'Is a hard seltzer one standard drink?', a: `A 12 oz can at 5% is ${n1(m(355, 5).us)} US standard drink. A 16 oz can at 5% is ${n1(m(473, 5).us)}, and a 24 oz can at 8% is ${n1(m(710, 8).us)}.` },
      { q: 'How many units in a hard seltzer?', a: `A 330 ml can at 4.5% is ${n1(m(330, 4.5).ukUnits)} UK units; at 5% it is ${n1(m(330, 5).ukUnits)} units.` },
      { q: 'Do hard seltzers have less alcohol than beer?', a: 'Not usually. Most are 4% to 5%, the same as a regular beer. They tend to have fewer calories and less sugar.' },
    ],
    related: ['can-of-beer', 'bottle-of-beer', 'cocktails'],
    sources: ['niaaa', 'nhs', 'nhmrc'],
  },
  {
    slug: 'cocktails',
    name: 'a cocktail',
    label: 'Cocktails',
    title: 'How Many Units in a Cocktail? Margarita, G&T, Espresso Martini',
    description: 'Units and standard drinks in common cocktails, from a G&T (about 1 to 2 units) to a margarita (about 3.5) and a Long Island iced tea (3 to 4.5). Calculated from classic recipes.',
    h1: 'How many units are in a cocktail?',
    primary: { ml: 50, abv: 40, label: 'cocktail with 50 ml of 40% spirit' },
    sizes: [],
    abvs: [],
    recipes: [
      { name: 'Gin and tonic (single)', spec: '25 ml gin (40%) + tonic', parts: [{ ml: 25, abv: 40 }] },
      { name: 'Gin and tonic (double)', spec: '50 ml gin (40%) + tonic', parts: [{ ml: 50, abv: 40 }] },
      { name: 'Mojito', spec: '50 ml white rum (40%), lime, sugar, soda', parts: [{ ml: 50, abv: 40 }] },
      { name: 'Aperol spritz', spec: '90 ml prosecco (11%) + 60 ml Aperol (11%) + soda', parts: [{ ml: 90, abv: 11 }, { ml: 60, abv: 11 }] },
      { name: 'Espresso martini', spec: '50 ml vodka (40%) + 25 ml coffee liqueur (20%)', parts: [{ ml: 50, abv: 40 }, { ml: 25, abv: 20 }] },
      { name: 'Negroni', spec: '25 ml each of gin (40%), Campari (25%), sweet vermouth (16%)', parts: [{ ml: 25, abv: 40 }, { ml: 25, abv: 25 }, { ml: 25, abv: 16 }] },
      { name: 'Margarita', spec: '60 ml tequila (40%) + 30 ml orange liqueur (40%)', parts: [{ ml: 60, abv: 40 }, { ml: 30, abv: 40 }] },
      { name: 'Long Island iced tea', spec: '5 × 15 ml spirits (40%) + cola', parts: [{ ml: 75, abv: 40 }] },
    ],
    intro: [
      'Cocktails are the hardest drinks to count, because there is no label and every bar has its own recipe. The numbers below are <strong>calculated from common classic recipes, so treat them as approximate</strong>: a generous bartender, a double base or a stronger liqueur can push any of them higher.',
      'The pattern is clear, though. A single gin and tonic is one UK unit. Most spirit-forward cocktails (an espresso martini, a negroni, a margarita) are two to three and a half units, the same as two or three single measures, because that is what is in them. A Long Island iced tea mixes five spirits and is one of the strongest drinks on most menus.',
      'Spritzes and highballs are lighter because they are mostly mixer, which makes them a good choice for a long, slow drink.',
    ],
    sections: [
      { h2: 'Ordering lighter', html: '<p>Ask for a single rather than a double base, choose long drinks with more mixer, or alternate with a non-alcoholic cocktail. Many bars now have zero-proof versions of a margarita, a negroni or an espresso martini. See <a href="/blog/how-to-drink-less-when-going-out/">how to drink less when going out</a> for more ideas.</p>' },
    ],
    faq: [
      { q: 'How many units in a margarita?', a: `A classic margarita with 60 ml tequila and 30 ml orange liqueur, both 40%, is about ${n1(m(90, 40).ukUnits)} UK units or ${n1(m(90, 40).us)} US standard drinks.` },
      { q: 'How many units in an espresso martini?', a: `With 50 ml vodka (40%) and 25 ml coffee liqueur (20%), about ${n1(m(50, 40).ukUnits + m(25, 20).ukUnits)} UK units or ${n1(m(50, 40).us + m(25, 20).us)} US standard drinks.` },
      { q: 'How many units in a gin and tonic?', a: 'A single (25 ml of 40% gin) is 1 unit and a double is 2. The tonic adds no alcohol.' },
      { q: 'How many units in an Aperol spritz?', a: `Made 3-2-1 with 90 ml prosecco and 60 ml Aperol, about ${n1(m(90, 11).ukUnits + m(60, 11).ukUnits)} UK units, or just under one US standard drink.` },
      { q: 'Which cocktail has the most alcohol?', a: 'On most menus, a Long Island iced tea: five spirits make it about 3 to 4.5 UK units depending on the pour.' },
    ],
    related: ['double-spirits', 'shot-of-spirits', 'prosecco-and-champagne'],
    sources: ['nhs', 'niaaa', 'nhmrc'],
  },
];

export const containerBySlug = Object.fromEntries(containers.map((c) => [c.slug, c]));

/** Calculator presets shared by the tool page and every container page. */
export const PRESETS: { label: string; ml: number; abv: number }[] = [
  { label: 'UK pint of beer (568 ml, 4%)', ml: 568, abv: 4 },
  { label: 'US pint of beer (16 oz, 5%)', ml: 473, abv: 5 },
  { label: 'Can or bottle of beer (12 oz, 5%)', ml: 355, abv: 5 },
  { label: 'Can of beer (330 ml, 5%)', ml: 330, abv: 5 },
  { label: 'Can of beer (440 ml, 4.5%)', ml: 440, abv: 4.5 },
  { label: 'Small glass of wine (125 ml, 12%)', ml: 125, abv: 12 },
  { label: 'US glass of wine (5 oz, 12%)', ml: 150, abv: 12 },
  { label: 'Medium glass of wine (175 ml, 13%)', ml: 175, abv: 13 },
  { label: 'Large glass of wine (250 ml, 13%)', ml: 250, abv: 13 },
  { label: 'Bottle of wine (750 ml, 13%)', ml: 750, abv: 13 },
  { label: 'Glass of prosecco (125 ml, 11%)', ml: 125, abv: 11 },
  { label: 'UK single spirit (25 ml, 40%)', ml: 25, abv: 40 },
  { label: 'US shot (1.5 oz, 40%)', ml: 44, abv: 40 },
  { label: 'UK double spirit (50 ml, 40%)', ml: 50, abv: 40 },
  { label: 'Pint of cider (568 ml, 4.5%)', ml: 568, abv: 4.5 },
  { label: 'Hard seltzer (12 oz, 5%)', ml: 355, abv: 5 },
  { label: 'Bottle of spirits (700 ml, 40%)', ml: 700, abv: 40 },
];
