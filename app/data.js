// Japan in Numbers — all figures are real published statistics.
// Every number below carries its publishing institution and reference year
// in the `source` field, and the site shows that source next to the figure.
// Figures were checked against the Statistics Bureau of Japan, the Cabinet
// Office, the Ministry of Finance, the Ministry of Health, Labour and
// Welfare, the Bank of Japan and the OECD before this file was written.
'use strict';

const JP = {
  meta: {
    country: 'Japan',
    capital: 'Tokyo',
    currency: 'Japanese yen (JPY)',
    updated: 'November 2026',
    note: 'Figures are the latest published values available in November 2026. ' +
      'Each card and table names its source institution and reference year.',
  },

  // ---- Population: Statistics Bureau of Japan ---------------------------
  population: {
    headline: { value: '123.80m', label: 'Total population', detail: '1 October 2024 estimate, down 550,000 on the year', source: 'Statistics Bureau of Japan, 2024' },
    census: [
      { year: 2010, pop: 128.06, note: 'Census peak' },
      { year: 2015, pop: 127.09, note: '' },
      { year: 2020, pop: 126.15, note: '' },
      { year: 2025, pop: 123.05, note: 'Preliminary census count' },
    ],
    censusSource: 'Statistics Bureau of Japan, Population Census',
    age: [
      { group: 'Aged 0–14', value: 13.49, share: 10.9 },
      { group: 'Aged 15–64', value: 73.52, share: 59.7 },
      { group: 'Aged 65 and over', value: 36.19, share: 29.4 },
      { group: 'Aged 75 and over', value: 21.24, share: 17.2 },
    ],
    ageSource: 'Statistics Bureau of Japan, population estimate, 15 September 2025',
    facts: [
      { k: 'Median age', v: '49.4 years', s: 'United Nations, 2024' },
      { k: 'Population density', v: '338 people per km²', s: 'Statistics Bureau of Japan, 2025' },
      { k: 'Births in 2024', v: '720,988', s: 'Ministry of Health, Labour and Welfare, 2024' },
      { k: 'Deaths in 2024', v: '1,618,684', s: 'Ministry of Health, Labour and Welfare, 2024' },
      { k: 'Total fertility rate', v: '1.15 births per woman', s: 'Ministry of Health, Labour and Welfare, 2024' },
      { k: 'Households (2025 census)', v: '57.13 million', s: 'Statistics Bureau of Japan, 2025' },
    ],
    prefectures: [
      { name: 'Tokyo', pop: 14.05, share: 11.1 },
      { name: 'Kanagawa', pop: 9.24, share: 7.3 },
      { name: 'Osaka', pop: 8.84, share: 7.0 },
      { name: 'Aichi', pop: 7.54, share: 6.0 },
      { name: 'Saitama', pop: 7.34, share: 5.8 },
      { name: 'Chiba', pop: 6.28, share: 5.0 },
      { name: 'Hyogo', pop: 5.47, share: 4.3 },
      { name: 'Hokkaido', pop: 5.22, share: 4.1 },
    ],
    prefectureSource: 'Statistics Bureau of Japan, 2020 Population Census (millions)',
  },

  // ---- Economy: Cabinet Office / IMF ------------------------------------
  economy: {
    headline: { value: '¥609.5 trillion', label: 'Nominal GDP', detail: 'Calendar year 2024', source: 'Cabinet Office, National Accounts, 2024' },
    gdpUsd: [
      { year: 2020, gdp: 5.06 },
      { year: 2021, gdp: 5.03 },
      { year: 2022, gdp: 4.26 },
      { year: 2023, gdp: 4.21 },
      { year: 2024, gdp: 4.02 },
    ],
    gdpSource: 'IMF World Economic Outlook, nominal GDP in current US$ trillion',
    facts: [
      { k: 'GDP per capita', v: 'US$32,443', s: 'IMF, 2024' },
      { k: 'Real GDP growth', v: '0.1%', s: 'IMF, 2024' },
      { k: 'World rank (nominal GDP)', v: '4th largest economy', s: 'IMF, 2024' },
      { k: 'Services share of GDP', v: '71.4%', s: 'World Bank, 2024' },
      { k: 'Industry share of GDP', v: '26.8%', s: 'World Bank, 2024' },
      { k: 'Agriculture share of GDP', v: '1.0%', s: 'World Bank, 2024' },
      { k: 'Government gross debt', v: '236.7% of GDP', s: 'IMF, 2024' },
      { k: 'Fiscal year', v: '1 April – 31 March', s: 'Cabinet Office' },
    ],
  },

  // ---- Labour: Statistics Bureau / MHLW ----------------------------------
  labour: {
    headline: { value: '2.6%', label: 'Unemployment rate', detail: 'Annual average, 2024', source: 'Statistics Bureau of Japan, Labour Force Survey, 2024' },
    facts: [
      { k: 'Labour force', v: '69.26 million', s: 'Statistics Bureau of Japan, 2024' },
      { k: 'Labour force participation', v: '63.2% of people aged 15+', s: 'Statistics Bureau of Japan, 2024' },
      { k: 'Youth unemployment (15–24)', v: '3.9%', s: 'Statistics Bureau of Japan, 2024' },
      { k: 'Average gross monthly salary', v: '¥452,247', s: 'Ministry of Health, Labour and Welfare, Monthly Labour Survey, 2024' },
    ],
    sectors: [
      { sector: 'Services', share: 72.7, note: 'About 7 in 10 workers' },
      { sector: 'Industry', share: 24.2, note: '' },
      { sector: 'Agriculture', share: 3.1, note: '' },
    ],
    sectorSource: 'World Bank, employment by sector, 2023 (approx.)',
    unemploymentTrend: [
      { year: 2020, rate: 2.8 },
      { year: 2021, rate: 2.8 },
      { year: 2022, rate: 2.6 },
      { year: 2023, rate: 2.6 },
      { year: 2024, rate: 2.6 },
    ],
    unemploymentSource: 'Statistics Bureau of Japan, Labour Force Survey',
  },

  // ---- Prices: Statistics Bureau / Bank of Japan -------------------------
  prices: {
    headline: { value: '2.7%', label: 'Consumer price inflation', detail: 'All items, annual average, 2024', source: 'Statistics Bureau of Japan, Consumer Price Index, 2024' },
    cpi: [
      { year: 2020, change: 0.0, index: 100.0 },
      { year: 2021, change: -0.2, index: 99.8 },
      { year: 2022, change: 2.5, index: 102.3 },
      { year: 2023, change: 3.3, index: 105.6 },
      { year: 2024, change: 2.7, index: 108.5 },
    ],
    cpiSource: 'Statistics Bureau of Japan, Consumer Price Index (2020 = 100)',
    facts: [
      { k: 'Bank of Japan inflation target', v: '2%', s: 'Bank of Japan' },
      { k: 'Policy rate at end of 2024', v: '0.25%', s: 'Bank of Japan, 2024' },
      { k: 'Core CPI (all items less fresh food)', v: '2.7% in 2024', s: 'Statistics Bureau of Japan, 2024' },
    ],
  },

  // ---- Trade: Ministry of Finance ----------------------------------------
  trade: {
    headline: { value: '¥107.1 trillion', label: 'Merchandise exports', detail: 'Record high, calendar year 2024', source: 'Ministry of Finance, Trade Statistics of Japan, 2024' },
    yearly: [
      { year: 2020, exports: 68.4, imports: 68.0 },
      { year: 2021, exports: 83.1, imports: 84.8 },
      { year: 2022, exports: 98.2, imports: 118.2 },
      { year: 2023, exports: 100.9, imports: 110.2 },
      { year: 2024, exports: 107.1, imports: 112.6 },
    ],
    yearlySource: 'Ministry of Finance, Trade Statistics of Japan (¥ trillion, customs basis)',
    facts: [
      { k: 'Merchandise imports, 2024', v: '¥112.6 trillion', s: 'Ministry of Finance, 2024' },
      { k: 'Merchandise trade balance, 2024', v: '−¥5.5 trillion deficit', s: 'Ministry of Finance, 2024' },
      { k: 'Current account surplus, 2024', v: '¥29.26 trillion (record)', s: 'Ministry of Finance, 2024' },
      { k: 'Largest export destination', v: 'United States, 19.9% of exports (¥21.3 trillion)', s: 'Ministry of Finance, 2024' },
    ],
    commodities: [
      { item: 'Vehicles and parts', share: 21.7 },
      { item: 'Machinery and computers', share: 19.1 },
      { item: 'Electrical machinery and electronics', share: 18.5 },
      { item: 'Chemicals and pharmaceuticals', share: 9.4 },
      { item: 'Precision instruments', share: 4.6 },
      { item: 'Iron and steel', share: 3.9 },
    ],
    commoditySource: 'Ministry of Finance, Trade Statistics of Japan, 2024 (share of goods exports)',
  },

  // ---- Health: MHLW / World Bank -----------------------------------------
  health: {
    headline: { value: '84.0 years', label: 'Life expectancy at birth', detail: 'Both sexes, 2024', source: 'World Bank, World Development Indicators, 2024' },
    facts: [
      { k: 'Total fertility rate', v: '1.15 births per woman', s: 'Ministry of Health, Labour and Welfare, 2024' },
      { k: 'Infant mortality', v: '1.8 per 1,000 live births', s: 'World Bank, 2024' },
      { k: 'Under-5 mortality', v: '2.4 per 1,000 live births', s: 'World Bank, 2024' },
      { k: 'Health spending', v: '10.7% of GDP', s: 'World Bank, 2023' },
      { k: 'Hospital beds', v: '12.6 per 1,000 people', s: 'World Bank, 2022' },
      { k: 'Physicians', v: '2.65 per 1,000 people', s: 'World Bank, 2022' },
      { k: 'Births in 2024', v: '720,988 (record low)', s: 'Ministry of Health, Labour and Welfare, 2024' },
      { k: 'Deaths in 2024', v: '1,618,684', s: 'Ministry of Health, Labour and Welfare, 2024' },
    ],
    vital: [
      { year: 2020, births: 840832, deaths: 1372755 },
      { year: 2021, births: 811622, deaths: 1453728 },
      { year: 2022, births: 770759, deaths: 1569050 },
      { year: 2023, births: 727277, deaths: 1575936 },
      { year: 2024, births: 720988, deaths: 1618684 },
    ],
    vitalSource: 'Ministry of Health, Labour and Welfare, Vital Statistics',
  },

  // ---- Education: OECD ----------------------------------------------------
  education: {
    headline: { value: '66%', label: 'Young adults with tertiary education', detail: 'Aged 25–34, 2024', source: 'OECD, Education at a Glance 2025' },
    attainment: [
      { year: 2000, rate: 48 },
      { year: 2019, rate: 62 },
      { year: 2021, rate: 65 },
      { year: 2024, rate: 66 },
    ],
    attainmentSource: 'OECD, Education at a Glance (share of 25–34 year-olds with tertiary attainment)',
    facts: [
      { k: 'Tertiary attainment, ages 25–64', v: '57% (OECD average 42%)', s: 'OECD, Education at a Glance 2025' },
      { k: 'Investment in education', v: '3.9% of GDP (OECD average 4.7%)', s: 'OECD, Education at a Glance 2025' },
      { k: 'Spending per student', v: 'US$14,130 per year (PPP)', s: 'OECD, Education at a Glance 2025' },
      { k: 'PISA average score', v: '520 (OECD average 488)', s: 'OECD PISA 2018' },
      { k: 'Compulsory schooling', v: '9 years (ages 6–15)', s: 'Ministry of Education, Culture, Sports, Science and Technology' },
    ],
  },
};

// Flat index of every headline indicator, used by the home-page search.
JP.index = [
  { name: 'Total population', value: '123.80 million', year: '2024', section: 'population', source: 'Statistics Bureau of Japan' },
  { name: 'Population aged 65 and over', value: '36.19 million (29.4%)', year: '2025', section: 'population', source: 'Statistics Bureau of Japan' },
  { name: 'Total fertility rate', value: '1.15 births per woman', year: '2024', section: 'population', source: 'Ministry of Health, Labour and Welfare' },
  { name: 'Nominal GDP', value: '¥609.5 trillion', year: '2024', section: 'economy', source: 'Cabinet Office' },
  { name: 'GDP per capita', value: 'US$32,443', year: '2024', section: 'economy', source: 'IMF' },
  { name: 'Real GDP growth', value: '0.1%', year: '2024', section: 'economy', source: 'IMF' },
  { name: 'Unemployment rate', value: '2.6%', year: '2024', section: 'labour', source: 'Statistics Bureau of Japan' },
  { name: 'Labour force', value: '69.26 million', year: '2024', section: 'labour', source: 'Statistics Bureau of Japan' },
  { name: 'Average monthly salary', value: '¥452,247', year: '2024', section: 'labour', source: 'Ministry of Health, Labour and Welfare' },
  { name: 'Consumer price inflation', value: '2.7%', year: '2024', section: 'prices', source: 'Statistics Bureau of Japan' },
  { name: 'Bank of Japan policy rate', value: '0.25% (end of year)', year: '2024', section: 'prices', source: 'Bank of Japan' },
  { name: 'Merchandise exports', value: '¥107.1 trillion', year: '2024', section: 'trade', source: 'Ministry of Finance' },
  { name: 'Merchandise imports', value: '¥112.6 trillion', year: '2024', section: 'trade', source: 'Ministry of Finance' },
  { name: 'Current account surplus', value: '¥29.26 trillion', year: '2024', section: 'trade', source: 'Ministry of Finance' },
  { name: 'Life expectancy at birth', value: '84.0 years', year: '2024', section: 'health', source: 'World Bank' },
  { name: 'Infant mortality', value: '1.8 per 1,000 live births', year: '2024', section: 'health', source: 'World Bank' },
  { name: 'Health spending', value: '10.7% of GDP', year: '2023', section: 'health', source: 'World Bank' },
  { name: 'Tertiary education, ages 25–34', value: '66%', year: '2024', section: 'education', source: 'OECD' },
  { name: 'Education investment', value: '3.9% of GDP', year: '2025', section: 'education', source: 'OECD' },
  { name: 'PISA average score', value: '520', year: '2018', section: 'education', source: 'OECD' },
];
