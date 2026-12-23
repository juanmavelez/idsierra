# People search for "reparación de ordenadores" and for the fault, not for "informático a domicilio"

When people in Spain want a computer fixed, they mostly search for the repair (*reparación de ordenadores*, *arreglar ordenador*, *reparación PC*) or describe the fault (*ordenador no enciende*, *ordenador lento*, *instalar Windows 11*). The site's lead phrase, *informático a domicilio*, has about an eighth of the interest of *reparación de ordenadores*, and Google autocompletes it for none of the 18 towns tested, while *reparación ordenadores* plus the town completes for 15 of them. The cheapest gains are therefore wording: four town pages whose titles lead with a phrasing nobody types next to the town, two guides whose titles miss the words people use for the fault, and three demand-led guides the site does not have (Windows 11, printer set-up, viruses). This refines the demand section of [`../seo-growth-options/report.md`](../seo-growth-options/report.md) and agrees with it where they overlap: there *informático a domicilio* scored 12% of *reparación de ordenadores* on a five-year scale, here 13% on twelve months.

Data read on 2026-12-23. The figures are relative interest, not monthly searches (see "How to read the numbers").

## How to read the numbers

- **Index** is Google Trends for Spain over the 12 months to 2026-12-23: the weekly mean of each term, in groups of five, each group including the anchor *reparación de ordenadores* (accented and unaccented spellings combined), then rescaled so that the anchor = 100. One scale covers all 47 terms. A term matches every query that contains all its words, in any order.
- **Coarse values** are marked ~: they come from the two groups where the anchor's own mean was below 10, so rounding moves them by tens of points. Their order of magnitude holds; their exact value does not.
- **Autocomplete** is Google's public suggest endpoint (`hl=es`, `gl=es`), read from a connection outside the Sierra. A completion proves that a phrase is typed often enough to be suggested; no completion is weak evidence of low demand, not proof.
- **No monthly volumes.** Ahrefs' free tool now returns only buckets (<100, >100, >1000 a month) and was dropped. The Comunidad de Madrid view in Trends is too sparse for these terms (mostly zero weeks), so Spain is the only usable scale. A Keyword Planner export for the Comunidad de Madrid would still be the step that turns this index into searches per month.
- **"On site"** counts the phrase in the copy (`src/data/siteData.ts`, `src/data/locationsData.ts`, `src/utils/seo.ts`, `src/components/`) on `origin/main` at `53af405`.

## 1. Asking for someone to fix it

| What people type | Index | Reading | On site |
|---|---|---|---|
| reparación de ordenadores | **100** | Head term; carries "a domicilio", "cerca de mí" and town names in autocomplete | 24 |
| mantenimiento informático | 62 | Business intent; [the earlier report](../seo-growth-options/report.md) found it rising | 21 |
| arreglar ordenador | 48 | The everyday verb; completes with "a domicilio" and "cerca" | 8 ("arreglar") |
| reparación PC | 41 | "PC" wording; completes with "a domicilio", "cerca de mí", "gamer" | 13 ("PC") |
| soporte informático | 40 | Business intent | 14 |
| reparar PC | 32 | Mixed: half the completions are do-it-yourself ("desde cmd") | |
| reparar Mac / MacBook | 30 | Larger than *informático a domicilio*; completes with "macbook air", "macbook pro" | A few passing mentions ("reparamos PC y Mac") |
| arreglar PC | 25 | Completes with "a domicilio", "cerca de mí" | |
| arreglar portátil | 23 | | |
| reparar portátil | 22 | Completes with brands (HP, Lenovo, Asus, Dell) and cities | 2 |
| reparar ordenador | 20 | | 3 |
| informático a domicilio | 13 | Rising, but no town-level completion anywhere | 14 |
| servicio técnico ordenadores | 10 | Completes with "a domicilio" and "cerca de mí" | 0 ("servicio técnico") |
| reparación de portátiles | 6 | People say "reparar portátil" instead | |
| servicio técnico informático | 4 | | 0 |
| reparar portátil HP / Lenovo / Asus | ≈0 | Too small for Trends, though autocomplete offers them | |
| ... cerca de mí | ≈0 | Google answers "near me" with the map results, from the Business Profile | |

Two large terms are not repair demand. *Técnico informático* (145) is mostly job searches: autocomplete offers "oposiciones", "trabajo", "junior". *Tienda de informática* (257) is shopping. Neither is worth targeting unless the business has a shop customers can walk into.

## 2. Describing the fault

These are national how-to searches. Most readers fix the problem themselves, and AI Overviews take a share of the clicks (see [the earlier report](../seo-growth-options/report.md#people-type-repair-price-and-problem-words)). A guide wins customers when it answers first and then offers a home visit in the Sierra or remote help elsewhere.

| What people type | Index | Site page today | Fit |
|---|---|---|---|
| instalar Windows 11 | ~630 | None; "Windows 11" appears 0 times | Strong: Windows 10's extended consumer security updates end on 2027-10-12 |
| configurar impresora | ~170 | None (printers are mentioned in service copy) | Strong for older home customers; "configurar impresora hp wifi" autocompletes |
| ordenador no enciende | 132 | Guide `solucionar-ordenador-no-enciende-windows`, titled "Windows no arranca o pantalla negra" | Title misses "no enciende" |
| limpiar ordenador | 105 | Thermal guide covers the hardware side | Mixed with software clean-up |
| ordenador lento | 99 | SSD guide, titled "Cómo saber si tu portátil lento necesita un SSD NVMe" | People type "mi ordenador va muy lento, qué puedo hacer"; the title only fits laptops |
| portátil no enciende | 91 | Same "no enciende" guide | As above |
| quitar virus / virus ordenador | 85 / 65 | Phishing guide for businesses only | Gap for home users |
| formatear ordenador | 67 | Only mentioned in data recovery | "precio formatear ordenador" autocompletes; no formatting service is listed |
| portátil no carga | ~47 | None | Medium: usually a charger, port or battery fault, which suits a home visit |
| pantalla negra ordenador | 13 | "No enciende" guide | Covered |
| formatear portátil | 12 | None | Goes with formatear ordenador |
| teclado portátil no funciona, cambiar pantalla portátil, cambiar batería portátil | 4-7 | None | Small; a FAQ line, not a page |
| portátil se calienta, se apaga solo, hace ruido | 1-3 | Thermal guide | Small; the existing guide is enough |
| cambiar disco duro por SSD | ~0 | SSD guide | The SSD guide should lead with "lento", not "SSD" |

*Pantalla azul* (318), *recuperar datos* (227) and *wifi no funciona* (157) are large but mixed with phones, televisions and routers (an inference from the wording, as Trends shows no related queries for them). They are worth a phrase in existing pages, not a page of their own.

## 3. Towns: which wordings Google completes

Each wording was typed followed by the town; a town is listed when Google offered that wording plus the town as a suggestion. 18 towns were tested with every wording and 10 smaller places (Soto del Real, Guadalix, Buitrago, Miraflores, Manzanares el Real, Cercedilla, Becerril, El Boalo, and the short forms Villalba and San Lorenzo) with the first four. Buitrago, Becerril and El Boalo completed with none.

| Wording + town | Completes for | Count |
|---|---|---|
| reparación ordenadores | Galapagar, Collado Villalba, Torrelodones, Las Rozas, Majadahonda, San Lorenzo de El Escorial, Guadarrama, Moralzarzal, Alpedrete, Colmenar Viejo, Tres Cantos, Villanueva de la Cañada, Valdemorillo, Pozuelo, Boadilla, Soto del Real, San Agustín de Guadalix | 15 of 18, plus Soto del Real and San Agustín de Guadalix |
| tienda informática | All the above plus El Escorial, Colmenarejo, Cercedilla, Manzanares el Real, Miraflores | 17 of 18 |
| informático | Galapagar, Las Rozas, Majadahonda, Valdemorillo, Pozuelo, Boadilla, Soto del Real | 6 of 18, plus Soto del Real |
| arreglar ordenador | Las Rozas, Majadahonda, Colmenar Viejo, Tres Cantos, Pozuelo, Boadilla | 6 of 18 |
| reparación PC | Las Rozas, Majadahonda | 2 of 18 |
| informático a domicilio, reparar portátil, servicio técnico ordenadores, formatear ordenador | none | 0 of 18 |

"El Escorial" alone does not complete with *reparación ordenadores*; "San Lorenzo de El Escorial" does. "Guadalix" completes as *San Agustín de Guadalix*, a different municipality from the Guadalix de la Sierra the site names.

## 4. What to change, in order

1. **Retitle five town pages to lead with "Reparación de ordenadores en ..."** (titles ≤ 60 characters, slugs unchanged):

   | Page | Title today | Proposed |
   |---|---|---|
   | `torrelodones` | Informático a domicilio en Torrelodones \| ID Sierra | Reparación de ordenadores en Torrelodones \| ID Sierra (53) |
   | `las-rozas-majadahonda` | Soporte informático en Las Rozas y Majadahonda \| ID Sierra | Reparación de ordenadores en Las Rozas y Majadahonda (52) |
   | `el-escorial-san-lorenzo` | Reparar ordenador en El Escorial y San Lorenzo \| ID Sierra | Reparación de ordenadores en El Escorial y San Lorenzo (54) |
   | `colmenar-viejo-tres-cantos` | Informático en Colmenar Viejo y Tres Cantos \| ID Sierra | Reparación de ordenadores en Colmenar Viejo y Tres Cantos (57) |
   | `soto-del-real-guadalix` | Soporte informático en Soto del Real y Guadalix \| ID Sierra | Reparación de ordenadores en Soto del Real y Guadalix (53) |

   The H1s keep the home-visit and maintenance wording, so the page's message does not change. Google matches related word forms, so a title change is a small gain, and Search Console should confirm it within a few weeks. Moralzarzal-Alpedrete-Guadarrama stays as it is: the proposed form would run to 61 characters, and *reparar ordenador* is close enough. Madrid stays: its page is led by business support, and *reparación ordenadores madrid* is a citywide fight. Buitrago stays: no wording completed there.

2. **Retitle two guides to use the words for the fault** (slugs unchanged):
   - `solucionar-ordenador-no-enciende-windows`: "Mi ordenador no enciende o se queda en negro: qué revisar" (57).
   - `cuando-cambiar-disco-duro-por-ssd-nvme`: "Ordenador o portátil lento: cuándo basta con un SSD" (51).

3. **Write a Windows 11 guide and add a Windows 11 section to the repair page.** Of all the terms, *instalar Windows 11* has the highest interest the business can serve, and the site never names Windows 11. This repeats step 9 of the earlier report, now with numbers behind it.

4. **Write a printer set-up guide** ("Configurar una impresora Wi-Fi en casa"), ending in a home-visit offer. It suits the site's older, home-based customers.

5. **Write a home-user virus guide** ("Quitar un virus del ordenador: qué hacer primero"), next to the business phishing guide.

6. **Give Mac repair its own section and FAQ on the repair page.** The copy already says "reparamos PC y Mac", but only in passing, and *reparar Mac / MacBook* (30) has more than twice the interest of *informático a domicilio*.

7. **Use the everyday words in body copy and FAQs**, the way people type them: *arreglar el ordenador*, *reparación de PC*, *servicio técnico de ordenadores a domicilio*, *portátil que no carga*. "Servicio técnico" appears 0 times today.

8. **Decisions only the owner can make:**
   - **Formatting.** If formatting is offered, a price line or a FAQ meets *precio formatear ordenador*.
   - **The word *tienda*.** *Tienda de informática + town* completes almost everywhere. Use the word only if customers can walk in, because the workshop is "con cita previa".
   - **San Agustín de Guadalix.** Is it visited?

## 5. Not worth chasing

- *Técnico informático* and *informático* on their own: these are mostly job and course searches.
- Brand pages ("reparar portátil HP en ..."): too small for Trends, and the earlier report already advises against brand-by-town pages.
- "Cerca de mí" in titles: Google answers it from location and the Business Profile, not from the words on the page.
- A page each for *pantalla azul*, *recuperar datos* or *wifi no funciona*: the demand is mixed with phones and routers.

## Method and sources

Trends groups (Spain, 12 months, `+` joins spellings; the first term in each group is the anchor):

1. [arreglar ordenador, reparar ordenador, reparar portátil, reparación de portátiles](https://trends.google.com/trends/explore?date=today%2012-m&geo=ES&q=reparacion%20de%20ordenadores%20%2B%20reparaci%C3%B3n%20de%20ordenadores,arreglar%20ordenador,reparar%20ordenador,reparar%20portatil%20%2B%20reparar%20port%C3%A1til,reparacion%20de%20portatiles%20%2B%20reparaci%C3%B3n%20de%20port%C3%A1tiles)
2. [informático a domicilio, técnico informático, servicio técnico ordenadores, tienda de informática](https://trends.google.com/trends/explore?date=today%2012-m&geo=ES&q=reparacion%20de%20ordenadores%20%2B%20reparaci%C3%B3n%20de%20ordenadores,informatico%20a%20domicilio%20%2B%20inform%C3%A1tico%20a%20domicilio,tecnico%20informatico%20%2B%20t%C3%A9cnico%20inform%C3%A1tico,servicio%20tecnico%20ordenadores%20%2B%20servicio%20t%C3%A9cnico%20ordenadores,tienda%20de%20informatica%20%2B%20tienda%20de%20inform%C3%A1tica)
3. [arreglar portátil, reparar pc, arreglar pc, reparación pc](https://trends.google.com/trends/explore?date=today%2012-m&geo=ES&q=reparacion%20de%20ordenadores%20%2B%20reparaci%C3%B3n%20de%20ordenadores,arreglar%20portatil%20%2B%20arreglar%20port%C3%A1til,reparar%20pc,arreglar%20pc,reparacion%20pc%20%2B%20reparaci%C3%B3n%20pc)
4. [ordenador lento, ordenador no enciende, portátil no enciende, pantalla azul](https://trends.google.com/trends/explore?date=today%2012-m&geo=ES&q=reparacion%20de%20ordenadores%20%2B%20reparaci%C3%B3n%20de%20ordenadores,ordenador%20lento,ordenador%20no%20enciende,portatil%20no%20enciende%20%2B%20port%C3%A1til%20no%20enciende,pantalla%20azul)
5. [formatear ordenador, quitar virus, recuperar datos, cambiar pantalla portátil](https://trends.google.com/trends/explore?date=today%2012-m&geo=ES&q=reparacion%20de%20ordenadores%20%2B%20reparaci%C3%B3n%20de%20ordenadores,formatear%20ordenador,quitar%20virus,recuperar%20datos,cambiar%20pantalla%20portatil%20%2B%20cambiar%20pantalla%20port%C3%A1til)
6. [portátil no carga, configurar impresora, cambiar batería portátil, instalar windows 11](https://trends.google.com/trends/explore?date=today%2012-m&geo=ES&q=reparacion%20de%20ordenadores%20%2B%20reparaci%C3%B3n%20de%20ordenadores,portatil%20no%20carga%20%2B%20port%C3%A1til%20no%20carga,configurar%20impresora,cambiar%20bateria%20portatil%20%2B%20cambiar%20bater%C3%ADa%20port%C3%A1til,instalar%20windows%2011) (anchor mean 9.4: coarse)
7. [mantenimiento informático, soporte informático, servicio técnico informático, informático cerca de mí](https://trends.google.com/trends/explore?date=today%2012-m&geo=ES&q=reparacion%20de%20ordenadores%20%2B%20reparaci%C3%B3n%20de%20ordenadores,mantenimiento%20informatico%20%2B%20mantenimiento%20inform%C3%A1tico,soporte%20informatico%20%2B%20soporte%20inform%C3%A1tico,servicio%20tecnico%20informatico%20%2B%20servicio%20t%C3%A9cnico%20inform%C3%A1tico,informatico%20cerca%20de%20mi%20%2B%20inform%C3%A1tico%20cerca%20de%20m%C3%AD)
8. [reparación ordenadores cerca de mí, reparar ordenador cerca de mi, servicio técnico portátiles, formatear portátil](https://trends.google.com/trends/explore?date=today%2012-m&geo=ES&q=reparacion%20de%20ordenadores%20%2B%20reparaci%C3%B3n%20de%20ordenadores,reparacion%20ordenadores%20cerca%20de%20mi%20%2B%20reparaci%C3%B3n%20ordenadores%20cerca%20de%20m%C3%AD,reparar%20ordenador%20cerca%20de%20mi,servicio%20tecnico%20portatiles%20%2B%20servicio%20t%C3%A9cnico%20port%C3%A1tiles,formatear%20portatil%20%2B%20formatear%20port%C3%A1til)
9. [portátil se calienta, ordenador se apaga solo, pantalla negra ordenador, teclado portátil no funciona](https://trends.google.com/trends/explore?date=today%2012-m&geo=ES&q=reparacion%20de%20ordenadores%20%2B%20reparaci%C3%B3n%20de%20ordenadores,portatil%20se%20calienta%20%2B%20port%C3%A1til%20se%20calienta,ordenador%20se%20apaga%20solo,pantalla%20negra%20ordenador,teclado%20portatil%20no%20funciona%20%2B%20teclado%20port%C3%A1til%20no%20funciona)
10. [reparar portátil hp, lenovo, asus, reparar mac](https://trends.google.com/trends/explore?date=today%2012-m&geo=ES&q=reparacion%20de%20ordenadores%20%2B%20reparaci%C3%B3n%20de%20ordenadores,reparar%20portatil%20hp%20%2B%20reparar%20port%C3%A1til%20hp,reparar%20portatil%20lenovo%20%2B%20reparar%20port%C3%A1til%20lenovo,reparar%20portatil%20asus%20%2B%20reparar%20port%C3%A1til%20asus,reparar%20mac%20%2B%20reparar%20macbook)
11. [limpiar ordenador, virus ordenador, ordenador hace ruido, wifi no funciona](https://trends.google.com/trends/explore?date=today%2012-m&geo=ES&q=reparacion%20de%20ordenadores%20%2B%20reparaci%C3%B3n%20de%20ordenadores,limpiar%20ordenador,virus%20ordenador,ordenador%20hace%20ruido,wifi%20no%20funciona)
12. [informático, ordenadores reacondicionados, montar pc, cambiar disco duro por ssd](https://trends.google.com/trends/explore?date=today%2012-m&geo=ES&q=reparacion%20de%20ordenadores%20%2B%20reparaci%C3%B3n%20de%20ordenadores,informatico%20%2B%20inform%C3%A1tico,ordenadores%20reacondicionados,montar%20pc,cambiar%20disco%20duro%20por%20ssd) (anchor mean 4.8: coarse)

Trends' related-queries lists came back empty for every service term (below Google's threshold). They were available only for *ordenador lento* ("ordenador va lento", "mi ordenador va muy lento", "ordenador lento qué hacer"), *formatear ordenador* ("cómo formatear un ordenador", "formatear ordenador windows 10") and *ordenador no enciende* ("mi ordenador no enciende", "no me enciende el ordenador", "mi ordenador enciende pero no arranca").

Autocomplete: `https://suggestqueries.google.com/complete/search?client=firefox&hl=es&gl=es&q=<phrase>`, for 9 wordings × 18 towns, 4 wordings × 10 smaller places, and 15 national seeds ("mi ordenador no", "mi portátil no", "reparación pc", "servicio técnico ordenadores", ...).
