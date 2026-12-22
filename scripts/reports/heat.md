# Mapas de calor: preguntas y datos

Generado por `scripts/build-heat.ts` a partir de `scripts/sources/heat.questions.json`.
Puntaje: 1000 × intensidad de la zona × exp(−distancia / 500 km). Por país, intensidad = √(valor / máximo), o √((valor − piso) / (máximo − piso)) si la pregunta tiene piso.

## 🐾 ¿Dónde viven más elefantes salvajes?

- Tipo: por zonas · densidad relativa de población
- Fuente: UICN, African Elephant Status Report (2016) y estimaciones de elefante asiático (UICN/WWF)

| # | Zona | Radio | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Okavango y Chobe (Botsuana) | 320 km | 1000 |
| 2 | Hwange (Zimbabue) | 200 km | 800 |
| 3 | Selous-Ruaha (Tanzania) | 350 km | 750 |
| 4 | Valle del Zambeze | 220 km | 600 |
| 5 | Ghats Occidentales (India) | 200 km | 600 |
| 6 | Kruger (Sudáfrica) | 180 km | 550 |
| 7 | Serengeti-Tarangire (Tanzania) | 200 km | 500 |
| 8 | Tsavo (Kenia) | 170 km | 500 |
| 9 | Luangwa (Zambia) | 200 km | 450 |
| 10 | Bosques de Gabón | 350 km | 450 |
| 11 | Assam (India) | 200 km | 450 |
| 12 | Caprivi y Etosha (Namibia) | 300 km | 400 |
| 13 | Sri Lanka | 120 km | 400 |
| 14 | Cuando-Cubango (Angola) | 220 km | 350 |
| 15 | Bosques del Congo | 260 km | 350 |
| 16 | Niassa (Mozambique) | 160 km | 300 |
| 17 | Sur de Camerún | 200 km | 300 |
| 18 | Tailandia y Myanmar | 220 km | 250 |
| 19 | Sumatra | 150 km | 150 |
| 20 | Borneo | 120 km | 150 |

## 🐾 ¿Dónde viven más tigres salvajes?

- Tipo: por zonas · densidad relativa de población
- Fuente: Global Tiger Forum / WWF, estimación mundial 2022 (~5.500 tigres); censo de India 2022

| # | Zona | Radio | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | India central | 320 km | 1000 |
| 2 | Ghats Occidentales (India) | 180 km | 800 |
| 3 | Terai y Corbett (India) | 200 km | 700 |
| 4 | Lejano Oriente ruso | 420 km | 650 |
| 5 | Sundarbans (India y Bangladés) | 130 km | 500 |
| 6 | Kaziranga (India) | 120 km | 450 |
| 7 | Llanuras del Terai (Nepal) | 160 km | 450 |
| 8 | Sumatra | 400 km | 400 |
| 9 | Bosques del oeste de Tailandia | 160 km | 250 |
| 10 | Bután | 100 km | 250 |
| 11 | Malasia peninsular | 150 km | 200 |
| 12 | Noreste de China | 130 km | 150 |

## 🐾 ¿Dónde viven más pingüinos?

- Tipo: por zonas · densidad relativa de parejas reproductoras
- Fuente: BirdLife International y censos de colonias (SCAR); estimación por regiones

| # | Zona | Radio | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Georgias del Sur | 220 km | 1000 |
| 2 | Península Antártica | 600 km | 900 |
| 3 | Sándwich del Sur | 200 km | 800 |
| 4 | Mar de Ross | 600 km | 800 |
| 5 | Kerguelen y Heard | 320 km | 750 |
| 6 | Crozet | 250 km | 700 |
| 7 | Macquarie | 130 km | 700 |
| 8 | Malvinas | 200 km | 600 |
| 9 | Antártida oriental | 700 km | 550 |
| 10 | Antártida oriental (Adelia) | 700 km | 550 |
| 11 | Patagonia (Punta Tombo) | 300 km | 500 |
| 12 | Islas Príncipe Eduardo | 150 km | 450 |
| 13 | Tierra del Fuego | 300 km | 400 |
| 14 | Sur de Nueva Zelanda | 320 km | 300 |
| 15 | Costa de Perú y Chile | 700 km | 200 |
| 16 | Sur de Australia | 350 km | 200 |
| 17 | Costa de Sudáfrica y Namibia | 350 km | 150 |
| 18 | Galápagos | 150 km | 50 |

## 🐾 ¿Dónde viven más osos polares?

- Tipo: por zonas · densidad relativa de población
- Fuente: Grupo de Especialistas en Osos Polares de la UICN (~26.000 osos, 19 subpoblaciones)

| # | Zona | Radio | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Archipiélago ártico canadiense | 900 km | 1000 |
| 2 | Bahía de Hudson | 600 km | 800 |
| 3 | Bahía de Baffin | 500 km | 600 |
| 4 | Chukotka y Wrangel | 500 km | 550 |
| 5 | Mar de Beaufort (Alaska) | 550 km | 500 |
| 6 | Svalbard y mar de Barents | 550 km | 450 |
| 7 | Mares de Kara y Láptev | 900 km | 400 |
| 8 | Este de Groenlandia | 600 km | 350 |

## 🐾 ¿Dónde se encuentran más tiburones?

- Tipo: por zonas · diversidad y abundancia relativa de tiburones
- Fuente: Lucifora, García y Worm (2011), hotspots de diversidad de tiburones; Global FinPrint (MacNeil et al., Nature 2020)

| # | Zona | Radio | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Taiwán y sur de Japón | 450 km | 1000 |
| 2 | Gran Barrera y Australia oriental | 600 km | 900 |
| 3 | Sureste de Australia | 400 km | 850 |
| 4 | Australia occidental | 450 km | 750 |
| 5 | Sudáfrica y Mozambique | 500 km | 750 |
| 6 | Indonesia (mar de Banda y Célebes) | 650 km | 750 |
| 7 | Galápagos y Coco | 450 km | 550 |
| 8 | Bahamas y Florida | 400 km | 500 |
| 9 | Nueva Caledonia y Fiyi | 500 km | 500 |
| 10 | Canal de Mozambique y Madagascar | 400 km | 500 |
| 11 | Mar Rojo | 400 km | 450 |
| 12 | Golfo de California | 300 km | 450 |

## 🐾 ¿Dónde se encuentran más orcas salvajes?

- Tipo: por zonas · densidad relativa de población
- Fuente: Forney y Wade (2006), abundancia mundial de orcas (~50.000, más de la mitad en aguas antárticas); NOAA

| # | Zona | Radio | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Península Antártica y mar de Weddell | 800 km | 1000 |
| 2 | Mar de Ross | 700 km | 850 |
| 3 | Antártida oriental | 800 km | 600 |
| 4 | Norte de Noruega | 350 km | 600 |
| 5 | Golfo de Alaska y Aleutianas | 650 km | 550 |
| 6 | Kamchatka y Comandante | 400 km | 450 |
| 7 | Columbia Británica y mar de Salish | 300 km | 400 |
| 8 | Islandia | 300 km | 350 |
| 9 | Islas Crozet | 300 km | 300 |
| 10 | Nueva Zelanda | 350 km | 150 |
| 11 | Península Valdés | 200 km | 150 |

## 🐾 ¿Dónde viven más osos salvajes?

- Tipo: por país · miles de osos (todas las especies)
- Fuente: UICN, grupo de especialistas en osos; censos nacionales (oso negro americano ~900.000, oso pardo ~200.000); aproximado

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Canadá | 500 | 1000 |
| 2 | Estados Unidos | 450 | 949 |
| 3 | Rusia | 140 | 529 |
| 4 | Japón | 55 | 332 |
| 5 | China | 25 | 224 |
| 6 | India | 15 | 173 |
| 7 | Rumania | 7 | 118 |
| 8 | Perú | 5 | 100 |
| 9 | Turquía | 4 | 89 |
| 10 | México | 3 | 77 |
| 11 | Groenlandia | 3 | 77 |
| 12 | Suecia | 3 | 77 |
| 13 | Indonesia | 3 | 77 |
| 14 | Finlandia | 2,3 | 68 |
| 15 | Bolivia | 2 | 63 |
| 16 | Ecuador | 2 | 63 |
| 17 | Colombia | 2 | 63 |
| 18 | Malasia | 2 | 63 |
| 19 | Irán | 1,5 | 55 |
| 20 | Eslovaquia | 1,2 | 49 |
| 21 | Croacia | 1 | 45 |
| 22 | Eslovenia | 1 | 45 |
| 23 | Georgia | 1 | 45 |
| 24 | Venezuela | 1 | 45 |
| 25 | Mongolia | 1 | 45 |
| 26 | Estonia | 0,7 | 37 |
| 27 | Bulgaria | 0,6 | 35 |
| 28 | Ucrania | 0,4 | 28 |
| 29 | España | 0,4 | 28 |
| 30 | Grecia | 0,4 | 28 |
| 31 | Noruega | 0,15 | 17 |
| 32 | Polonia | 0,15 | 17 |
| 33 | Italia | 0,1 | 14 |

## 🐾 ¿Dónde se encuentran más grandes simios salvajes?

- Tipo: por zonas · densidad relativa de población (gorilas, chimpancés, bonobos y orangutanes)
- Fuente: WCS (2018: 362.000 gorilas del oeste, 60 % en Congo y 27 % en Gabón); Instituto Max Planck (chimpancés del este, 200.000-250.000); UICN (orangutanes y bonobos)

| # | Zona | Radio | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Norte del Congo, sureste de Camerún y Centroafricana | 500 km | 1000 |
| 2 | Gabón | 320 km | 800 |
| 3 | Este de la R. D. del Congo, Uganda y Ruanda | 450 km | 700 |
| 4 | Borneo (orangutanes) | 450 km | 550 |
| 5 | Cuenca central del Congo (bonobos) | 450 km | 450 |
| 6 | Guinea, Sierra Leona y Liberia | 400 km | 350 |
| 7 | Norte de Sumatra (orangutanes) | 200 km | 300 |
| 8 | Oeste de Tanzania | 200 km | 200 |

## 🐾 ¿Dónde viven más pumas salvajes?

- Tipo: por zonas · densidad relativa (estimada)
- Fuente: Panthera (Torres del Paine, ~5 pumas cada 100 km², la mayor densidad conocida); UICN Lista Roja (Puma concolor, 2015); estudios del oeste de EE. UU.

| # | Zona | Radio | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Torres del Paine y Patagonia austral | 350 km | 1000 |
| 2 | Montañas Rocosas y oeste de EE. UU. | 900 km | 850 |
| 3 | Columbia Británica | 350 km | 800 |
| 4 | Patagonia argentino-chilena | 550 km | 600 |
| 5 | Sierra Madre Occidental | 500 km | 500 |
| 6 | Gran Chaco | 450 km | 400 |
| 7 | Andes centrales | 500 km | 300 |
| 8 | Pantanal | 400 km | 300 |
| 9 | Amazonía | 900 km | 250 |

## 🐾 ¿Dónde viven más camellos salvajes?

- Tipo: por zonas · densidad relativa de población
- Fuente: CSIRO y gobierno del Territorio del Norte (entre 300.000 y 1 millón de dromedarios cimarrones en Australia); UICN (camello bactriano salvaje, unos 1.000 en el Gobi)

| # | Zona | Radio | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Desiertos del centro de Australia | 900 km | 1000 |
| 2 | Desiertos de Australia occidental | 550 km | 800 |
| 3 | Desierto de Gobi (camello bactriano salvaje) | 400 km | 70 |

## 🐾 ¿Dónde viven más caballos salvajes?

- Tipo: por país · miles de caballos cimarrones
- Fuente: Parks Australia y relevamientos de los Alpes australianos; Bureau of Land Management (EE. UU.); aproximado

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Australia | 400 | 1000 |
| 2 | Estados Unidos | 85 | 461 |
| 3 | Canadá | 1,5 | 61 |
| 4 | Mongolia | 1 | 50 |
| 5 | Namibia | 0,2 | 22 |
| 6 | Nueva Zelanda | 0,2 | 22 |

## 🍽️ ¿Dónde se produce más café?

- Tipo: por país · miles de toneladas de café verde
- Fuente: FAO, FAOSTAT (2022)

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Brasil | 3.172 | 1000 |
| 2 | Vietnam | 1.953 | 785 |
| 3 | Indonesia | 794 | 500 |
| 4 | Colombia | 665 | 458 |
| 5 | Etiopía | 497 | 396 |
| 6 | Perú | 368 | 341 |
| 7 | Honduras | 365 | 339 |
| 8 | India | 352 | 333 |
| 9 | Uganda | 330 | 323 |
| 10 | Guatemala | 245 | 278 |
| 11 | México | 242 | 276 |
| 12 | Laos | 170 | 232 |
| 13 | Nicaragua | 166 | 229 |
| 14 | China | 110 | 186 |
| 15 | Costa de Marfil | 100 | 178 |
| 16 | Costa Rica | 72 | 151 |
| 17 | Tanzania | 70 | 149 |
| 18 | Filipinas | 60 | 138 |
| 19 | Kenia | 40 | 112 |
| 20 | Papúa Nueva Guinea | 40 | 112 |
| 21 | Venezuela | 40 | 112 |
| 22 | Madagascar | 40 | 112 |
| 23 | El Salvador | 30 | 97 |
| 24 | Ecuador | 30 | 97 |
| 25 | Camerún | 30 | 97 |
| 26 | Bolivia | 25 | 89 |
| 27 | Ruanda | 20 | 79 |
| 28 | Tailandia | 20 | 79 |
| 29 | Yemen | 20 | 79 |
| 30 | Burundi | 15 | 69 |

## 🍽️ ¿Dónde se produce más cacao?

- Tipo: por país · miles de toneladas
- Fuente: FAO, FAOSTAT (2022)

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Costa de Marfil | 2.230 | 1000 |
| 2 | Ghana | 1.109 | 705 |
| 3 | Indonesia | 650 | 540 |
| 4 | Ecuador | 337 | 389 |
| 5 | Camerún | 300 | 367 |
| 6 | Nigeria | 280 | 354 |
| 7 | Brasil | 273 | 350 |
| 8 | Perú | 160 | 268 |
| 9 | República Dominicana | 80 | 189 |
| 10 | Colombia | 65 | 171 |
| 11 | Papúa Nueva Guinea | 40 | 134 |
| 12 | Uganda | 35 | 125 |
| 13 | México | 28 | 112 |
| 14 | Sierra Leona | 20 | 95 |
| 15 | Togo | 20 | 95 |
| 16 | Venezuela | 20 | 95 |
| 17 | R. D. del Congo | 20 | 95 |
| 18 | Liberia | 15 | 82 |
| 19 | Guinea | 15 | 82 |
| 20 | Guatemala | 10 | 67 |
| 21 | Filipinas | 10 | 67 |
| 22 | Bolivia | 5 | 47 |
| 23 | Honduras | 5 | 47 |
| 24 | Vietnam | 3 | 37 |
| 25 | Malasia | 2 | 30 |

## 🍽️ ¿Dónde se produce más vino?

- Tipo: por país · millones de hectolitros
- Fuente: OIV, State of the World Vine and Wine Sector (2023)

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Francia | 48 | 1000 |
| 2 | Italia | 38,3 | 893 |
| 3 | España | 28,3 | 768 |
| 4 | Estados Unidos | 24,3 | 712 |
| 5 | Chile | 11 | 479 |
| 6 | Australia | 9,6 | 447 |
| 7 | Sudáfrica | 9,3 | 440 |
| 8 | Argentina | 8,8 | 428 |
| 9 | Alemania | 8,6 | 423 |
| 10 | Portugal | 7,5 | 395 |
| 11 | Rusia | 4,9 | 320 |
| 12 | Rumania | 4,4 | 303 |
| 13 | Nueva Zelanda | 3,6 | 274 |
| 14 | Brasil | 3,2 | 258 |
| 15 | China | 2,6 | 233 |
| 16 | Hungría | 2,6 | 233 |
| 17 | Austria | 2,3 | 219 |
| 18 | Georgia | 2,1 | 209 |
| 19 | Grecia | 1,6 | 183 |
| 20 | Moldavia | 1,1 | 151 |
| 21 | Suiza | 1 | 144 |
| 22 | Bulgaria | 0,8 | 129 |
| 23 | Uruguay | 0,6 | 112 |
| 24 | Croacia | 0,6 | 112 |
| 25 | Serbia | 0,6 | 112 |
| 26 | Ucrania | 0,6 | 112 |
| 27 | República Checa | 0,5 | 102 |
| 28 | México | 0,4 | 91 |
| 29 | Japón | 0,3 | 79 |
| 30 | Perú | 0,3 | 79 |

## 🍽️ ¿Dónde se come más carne vacuna por persona?

- Tipo: por país · kg por persona por año · por persona
- Fuente: OCDE-FAO Agricultural Outlook y FAOSTAT (2022), valores aproximados

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Argentina | 47 | 1000 |
| 2 | Uruguay | 44 | 968 |
| 3 | Estados Unidos | 26 | 744 |
| 4 | Brasil | 25 | 729 |
| 5 | Paraguay | 22 | 684 |
| 6 | Mongolia | 20 | 652 |
| 7 | Australia | 19 | 636 |
| 8 | Chile | 18 | 619 |
| 9 | Kazajistán | 18 | 619 |
| 10 | Canadá | 17 | 601 |
| 11 | Israel | 17 | 601 |
| 12 | Sudáfrica | 15 | 565 |
| 13 | Nueva Zelanda | 14 | 546 |
| 14 | México | 14 | 546 |
| 15 | Francia | 13 | 526 |
| 16 | Colombia | 13 | 526 |
| 17 | Rusia | 13 | 526 |
| 18 | Corea del Sur | 12 | 505 |
| 19 | Irlanda | 12 | 505 |
| 20 | Bolivia | 12 | 505 |
| 21 | Italia | 11 | 484 |
| 22 | Alemania | 10 | 461 |
| 23 | Reino Unido | 10 | 461 |
| 24 | Venezuela | 10 | 461 |
| 25 | España | 8 | 413 |
| 26 | Turquía | 8 | 413 |
| 27 | Japón | 7 | 386 |
| 28 | Perú | 6 | 357 |
| 29 | China | 6 | 357 |
| 30 | Egipto | 5 | 326 |

## 🍽️ ¿Dónde se toma más té por persona?

- Tipo: por país · kg por persona por año · por persona
- Fuente: Estimaciones del International Tea Committee y FAO (valores aproximados)

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Turquía | 3,2 | 1000 |
| 2 | Irlanda | 2,2 | 829 |
| 3 | Reino Unido | 1,9 | 771 |
| 4 | China | 1,6 | 707 |
| 5 | Mauritania | 1,6 | 707 |
| 6 | Irán | 1,5 | 685 |
| 7 | Libia | 1,5 | 685 |
| 8 | Rusia | 1,4 | 661 |
| 9 | Sri Lanka | 1,3 | 637 |
| 10 | Marruecos | 1,2 | 612 |
| 11 | Nueva Zelanda | 1,2 | 612 |
| 12 | Afganistán | 1,2 | 612 |
| 13 | Pakistán | 1 | 559 |
| 14 | Egipto | 1 | 559 |
| 15 | Polonia | 1 | 559 |
| 16 | Japón | 1 | 559 |
| 17 | Catar | 1 | 559 |
| 18 | Irak | 1 | 559 |
| 19 | Kazajistán | 1 | 559 |
| 20 | Uzbekistán | 1 | 559 |
| 21 | Arabia Saudita | 0,9 | 530 |
| 22 | Kuwait | 0,9 | 530 |
| 23 | Argelia | 0,9 | 530 |
| 24 | Siria | 0,9 | 530 |
| 25 | Sudáfrica | 0,8 | 500 |
| 26 | Países Bajos | 0,8 | 500 |
| 27 | Australia | 0,8 | 500 |
| 28 | India | 0,8 | 500 |
| 29 | Emiratos Árabes Unidos | 0,8 | 500 |
| 30 | Túnez | 0,8 | 500 |
| 31 | Alemania | 0,7 | 468 |
| 32 | Kenia | 0,6 | 433 |
| 33 | Argentina | 0,6 | 433 |
| 34 | Chile | 0,6 | 433 |
| 35 | Vietnam | 0,6 | 433 |
| 36 | Canadá | 0,5 | 395 |
| 37 | Uruguay | 0,5 | 395 |
| 38 | Malasia | 0,5 | 395 |
| 39 | Bangladés | 0,5 | 395 |
| 40 | Estados Unidos | 0,4 | 354 |
| 41 | Indonesia | 0,3 | 306 |
| 42 | Francia | 0,2 | 250 |
| 43 | Brasil | 0,1 | 177 |
| 44 | Italia | 0,1 | 177 |
| 45 | España | 0,1 | 177 |

## 🍽️ ¿De dónde se exportan más bananas?

- Tipo: por país · miles de toneladas exportadas
- Fuente: FAO, Banana Market Review (2022)

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Ecuador | 6.200 | 1000 |
| 2 | Guatemala | 2.500 | 635 |
| 3 | Costa Rica | 2.400 | 622 |
| 4 | Filipinas | 2.300 | 609 |
| 5 | Colombia | 2.000 | 568 |
| 6 | México | 600 | 311 |
| 7 | Honduras | 550 | 298 |
| 8 | Panamá | 400 | 254 |
| 9 | República Dominicana | 400 | 254 |
| 10 | Costa de Marfil | 400 | 254 |
| 11 | Vietnam | 400 | 254 |
| 12 | Camboya | 300 | 220 |
| 13 | Camerún | 250 | 201 |
| 14 | Perú | 200 | 180 |
| 15 | India | 200 | 180 |
| 16 | Birmania | 150 | 156 |
| 17 | Belice | 100 | 127 |
| 18 | Nicaragua | 100 | 127 |
| 19 | Laos | 100 | 127 |
| 20 | Brasil | 80 | 114 |
| 21 | Mozambique | 80 | 114 |
| 22 | Ghana | 70 | 106 |
| 23 | Surinam | 60 | 98 |

## 🍽️ ¿Dónde se produce más cerveza?

- Tipo: por país · millones de hectolitros (2022)
- Fuente: Kirin Holdings, Global Beer Production by Country (2022); aproximado

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | China | 360 | 1000 |
| 2 | Estados Unidos | 194 | 734 |
| 3 | Brasil | 150 | 645 |
| 4 | México | 145 | 635 |
| 5 | Alemania | 88 | 494 |
| 6 | Rusia | 76 | 459 |
| 7 | Japón | 48 | 365 |
| 8 | Vietnam | 45 | 354 |
| 9 | Reino Unido | 41 | 337 |
| 10 | España | 41 | 337 |
| 11 | Polonia | 38 | 325 |
| 12 | Sudáfrica | 30 | 289 |
| 13 | Colombia | 25 | 264 |
| 14 | India | 25 | 264 |
| 15 | Países Bajos | 24 | 258 |
| 16 | Nigeria | 23 | 253 |
| 17 | Bélgica | 22 | 247 |
| 18 | Tailandia | 22 | 247 |
| 19 | República Checa | 21 | 242 |
| 20 | Argentina | 21 | 242 |
| 21 | Canadá | 21 | 242 |
| 22 | Francia | 21 | 242 |
| 23 | Filipinas | 18 | 224 |
| 24 | Corea del Sur | 18 | 224 |
| 25 | Italia | 18 | 224 |
| 26 | Ucrania | 17 | 217 |
| 27 | Rumania | 17 | 217 |
| 28 | Australia | 16 | 211 |
| 29 | Perú | 15 | 204 |
| 30 | Venezuela | 12 | 183 |
| 31 | Turquía | 9 | 158 |

## 🍽️ ¿Dónde se toma más cerveza por persona?

- Tipo: por país · litros por persona por año · por persona
- Fuente: Kirin Holdings, Global Beer Consumption by Country (2022); aproximado

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | República Checa | 184 | 1000 |
| 2 | Austria | 107 | 763 |
| 3 | Polonia | 99 | 734 |
| 4 | Rumania | 97 | 726 |
| 5 | Alemania | 92 | 707 |
| 6 | Lituania | 89 | 695 |
| 7 | España | 88 | 692 |
| 8 | Croacia | 85 | 680 |
| 9 | Namibia | 85 | 680 |
| 10 | Irlanda | 80 | 659 |
| 11 | Letonia | 80 | 659 |
| 12 | Eslovaquia | 80 | 659 |
| 13 | Estonia | 78 | 651 |
| 14 | Hungría | 77 | 647 |
| 15 | Eslovenia | 76 | 643 |
| 16 | Bulgaria | 75 | 638 |
| 17 | Panamá | 75 | 638 |
| 18 | Gabón | 75 | 638 |
| 19 | Finlandia | 72 | 626 |
| 20 | Estados Unidos | 72 | 626 |
| 21 | Australia | 71 | 621 |
| 22 | Países Bajos | 70 | 617 |
| 23 | Reino Unido | 68 | 608 |
| 24 | México | 68 | 608 |
| 25 | Bélgica | 67 | 603 |
| 26 | Brasil | 63 | 585 |
| 27 | Nueva Zelanda | 60 | 571 |
| 28 | Canadá | 60 | 571 |
| 29 | Sudáfrica | 60 | 571 |
| 30 | Venezuela | 60 | 571 |
| 31 | Dinamarca | 60 | 571 |
| 32 | Portugal | 58 | 561 |
| 33 | Rusia | 52 | 532 |
| 34 | Perú | 50 | 521 |
| 35 | Suecia | 50 | 521 |
| 36 | Colombia | 48 | 511 |
| 37 | Argentina | 45 | 495 |
| 38 | Chile | 45 | 495 |
| 39 | Vietnam | 45 | 495 |
| 40 | Corea del Sur | 35 | 436 |
| 41 | Japón | 35 | 436 |
| 42 | Italia | 35 | 436 |
| 43 | Francia | 33 | 423 |
| 44 | China | 25 | 369 |
| 45 | Turquía | 11 | 245 |
| 46 | India | 2 | 104 |

## 🍽️ ¿Dónde se toma más café por persona?

- Tipo: por país · kg de café por persona por año · por persona
- Fuente: Organización Internacional del Café (OIC) y Statista; aproximado

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Finlandia | 12 | 1000 |
| 2 | Noruega | 9,9 | 908 |
| 3 | Islandia | 9 | 866 |
| 4 | Dinamarca | 8,7 | 851 |
| 5 | Países Bajos | 8,4 | 837 |
| 6 | Suecia | 8,2 | 827 |
| 7 | Suiza | 7,9 | 811 |
| 8 | Bélgica | 6,8 | 753 |
| 9 | Luxemburgo | 6,5 | 736 |
| 10 | Canadá | 6,5 | 736 |
| 11 | Bosnia y Herzegovina | 6,2 | 719 |
| 12 | Austria | 6,1 | 713 |
| 13 | Brasil | 6 | 707 |
| 14 | Italia | 5,9 | 701 |
| 15 | Eslovenia | 5,8 | 695 |
| 16 | Alemania | 5,5 | 677 |
| 17 | Grecia | 5,4 | 671 |
| 18 | Francia | 5,4 | 671 |
| 19 | Croacia | 5,1 | 652 |
| 20 | Líbano | 4,8 | 632 |
| 21 | Estonia | 4,5 | 612 |
| 22 | España | 4,5 | 612 |
| 23 | Portugal | 4,3 | 599 |
| 24 | Estados Unidos | 4,2 | 592 |
| 25 | Japón | 3,6 | 548 |
| 26 | Polonia | 3 | 500 |
| 27 | Australia | 3 | 500 |
| 28 | Reino Unido | 2,8 | 483 |
| 29 | Etiopía | 2,4 | 447 |
| 30 | Corea del Sur | 2,3 | 438 |
| 31 | Colombia | 2 | 408 |
| 32 | Rusia | 1,8 | 387 |
| 33 | México | 1,5 | 354 |
| 34 | Argentina | 1 | 289 |
| 35 | Chile | 1 | 289 |
| 36 | Uruguay | 0,5 | 204 |
| 37 | China | 0,1 | 91 |
| 38 | India | 0,1 | 91 |

## 🍽️ ¿Dónde se produce más vodka?

- Tipo: por país · millones de litros por año (estimación)
- Fuente: Rosstat 2024 (Rusia), GUS 2023 (Polonia, convertido a 40 %), ventas de Absolut (Suecia); el resto, estimaciones

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Rusia | 780 | 1000 |
| 2 | Estados Unidos | 250 | 566 |
| 3 | Polonia | 220 | 531 |
| 4 | Ucrania | 120 | 392 |
| 5 | Suecia | 100 | 358 |
| 6 | Bielorrusia | 90 | 340 |
| 7 | Kazajistán | 60 | 277 |
| 8 | Reino Unido | 60 | 277 |
| 9 | Alemania | 40 | 226 |
| 10 | Finlandia | 30 | 196 |
| 11 | Francia | 30 | 196 |
| 12 | Letonia | 25 | 179 |
| 13 | Lituania | 15 | 139 |
| 14 | Países Bajos | 15 | 139 |
| 15 | Canadá | 15 | 139 |
| 16 | Mongolia | 10 | 113 |
| 17 | Estonia | 10 | 113 |

## 🍽️ ¿Dónde se toma más vodka por persona?

- Tipo: por país · litros de vodka por persona por año (estimación) · por persona
- Fuente: Euromonitor (tragos por mes, convertidos a litros: Rusia, Polonia, Ucrania, Bulgaria, Eslovaquia, Finlandia); el resto, estimaciones

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Rusia | 6,2 | 1000 |
| 2 | Bielorrusia | 5,5 | 942 |
| 3 | Polonia | 4,9 | 889 |
| 4 | Ucrania | 3,6 | 762 |
| 5 | Kazajistán | 3 | 696 |
| 6 | Letonia | 3 | 696 |
| 7 | Lituania | 3 | 696 |
| 8 | Estonia | 2,5 | 635 |
| 9 | Mongolia | 2,5 | 635 |
| 10 | Estados Unidos | 2 | 568 |
| 11 | Bulgaria | 1,9 | 554 |
| 12 | Moldavia | 1,5 | 492 |
| 13 | Kirguistán | 1,5 | 492 |
| 14 | Eslovaquia | 1,5 | 492 |
| 15 | Canadá | 1,2 | 440 |
| 16 | Finlandia | 1,15 | 431 |
| 17 | Reino Unido | 1 | 402 |
| 18 | República Checa | 1 | 402 |
| 19 | Armenia | 1 | 402 |
| 20 | Suecia | 0,8 | 359 |
| 21 | Irlanda | 0,8 | 359 |
| 22 | Noruega | 0,8 | 359 |
| 23 | Georgia | 0,8 | 359 |
| 24 | Alemania | 0,6 | 311 |
| 25 | Australia | 0,6 | 311 |
| 26 | Nueva Zelanda | 0,6 | 311 |
| 27 | Francia | 0,5 | 284 |
| 28 | Israel | 0,5 | 284 |

## 🍽️ ¿Dónde se toman más bebidas alcohólicas por persona?

- Tipo: por país · litros de alcohol puro por persona mayor de 15 años · por persona
- Fuente: OMS, Global status report on alcohol and health (datos 2019); aproximado

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Rumania | 17 | 1000 |
| 2 | Georgia | 14,5 | 924 |
| 3 | República Checa | 14,4 | 920 |
| 4 | Letonia | 13,2 | 881 |
| 5 | Moldavia | 12,9 | 871 |
| 6 | Lituania | 12,8 | 868 |
| 7 | España | 12,7 | 864 |
| 8 | Luxemburgo | 12,6 | 861 |
| 9 | Alemania | 12,2 | 847 |
| 10 | Uganda | 12,2 | 847 |
| 11 | Francia | 12,2 | 847 |
| 12 | Bulgaria | 12,2 | 847 |
| 13 | Portugal | 12,1 | 844 |
| 14 | Irlanda | 12 | 840 |
| 15 | Austria | 11,9 | 837 |
| 16 | Eslovaquia | 11,6 | 826 |
| 17 | Polonia | 11,6 | 826 |
| 18 | Hungría | 11,5 | 822 |
| 19 | Bélgica | 11,1 | 808 |
| 20 | Croacia | 11 | 804 |
| 21 | Estonia | 11 | 804 |
| 22 | Eslovenia | 11 | 804 |
| 23 | Reino Unido | 11 | 804 |
| 24 | Rusia | 10,5 | 786 |
| 25 | Suiza | 10,5 | 786 |
| 26 | Australia | 10,4 | 782 |
| 27 | Dinamarca | 10 | 767 |
| 28 | Finlandia | 10 | 767 |
| 29 | Nueva Zelanda | 10 | 767 |
| 30 | Estados Unidos | 9,8 | 759 |
| 31 | Sudáfrica | 9,5 | 748 |
| 32 | Países Bajos | 9,4 | 744 |
| 33 | Nigeria | 9,4 | 744 |
| 34 | Chile | 9,3 | 740 |
| 35 | Uruguay | 9 | 728 |
| 36 | Canadá | 8,9 | 724 |
| 37 | Corea del Sur | 8,7 | 715 |
| 38 | Vietnam | 8,6 | 711 |
| 39 | Argentina | 8 | 686 |
| 40 | Japón | 7,9 | 682 |
| 41 | Brasil | 7,7 | 673 |
| 42 | Italia | 7,7 | 673 |
| 43 | Tailandia | 7,1 | 646 |
| 44 | Perú | 6,3 | 609 |
| 45 | China | 6 | 594 |
| 46 | Colombia | 5,6 | 574 |
| 47 | México | 5,5 | 569 |
| 48 | India | 4,9 | 537 |
| 49 | Turquía | 1,4 | 287 |
| 50 | Irán | 1 | 243 |
| 51 | Pakistán | 0,3 | 133 |
| 52 | Arabia Saudita | 0,2 | 108 |
| 53 | Egipto | 0,2 | 108 |
| 54 | Indonesia | 0,1 | 77 |

## 🍽️ ¿De dónde se exportan más kiwis?

- Tipo: por país · miles de toneladas exportadas por año
- Fuente: FAOSTAT e ITC Trade Map (≈2022); aproximado

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Nueva Zelanda | 600 | 1000 |
| 2 | Italia | 330 | 742 |
| 3 | Grecia | 260 | 658 |
| 4 | Chile | 160 | 516 |
| 5 | Bélgica | 140 | 483 |
| 6 | Irán | 120 | 447 |
| 7 | Países Bajos | 110 | 428 |
| 8 | Francia | 60 | 316 |
| 9 | España | 40 | 258 |
| 10 | Portugal | 25 | 204 |
| 11 | Estados Unidos | 20 | 183 |
| 12 | Turquía | 15 | 158 |

## 🍽️ ¿De dónde se exportan más sandías?

- Tipo: por país · miles de toneladas exportadas por año
- Fuente: ITC Trade Map y FAOSTAT (≈2022); aproximado

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | España | 900 | 1000 |
| 2 | México | 850 | 972 |
| 3 | Irán | 400 | 667 |
| 4 | Vietnam | 300 | 577 |
| 5 | Grecia | 250 | 527 |
| 6 | Brasil | 230 | 506 |
| 7 | Marruecos | 200 | 471 |
| 8 | Países Bajos | 200 | 471 |
| 9 | Guatemala | 160 | 422 |
| 10 | Italia | 150 | 408 |
| 11 | Estados Unidos | 150 | 408 |
| 12 | Malasia | 120 | 365 |
| 13 | Turquía | 80 | 298 |
| 14 | Panamá | 80 | 298 |
| 15 | Honduras | 60 | 258 |
| 16 | Kazajistán | 60 | 258 |
| 17 | Uzbekistán | 50 | 236 |
| 18 | Costa Rica | 40 | 211 |

## 🍽️ ¿De dónde se exportan más frutillas (fresas)?

- Tipo: por país · miles de toneladas de fruta fresca exportadas por año
- Fuente: ITC Trade Map (fresas frescas, ≈2022); aproximado

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | España | 300 | 1000 |
| 2 | México | 200 | 816 |
| 3 | Estados Unidos | 120 | 632 |
| 4 | Grecia | 70 | 483 |
| 5 | Países Bajos | 60 | 447 |
| 6 | Egipto | 50 | 408 |
| 7 | Marruecos | 40 | 365 |
| 8 | Bélgica | 40 | 365 |
| 9 | Turquía | 20 | 258 |
| 10 | Italia | 15 | 224 |
| 11 | Alemania | 15 | 224 |
| 12 | Francia | 15 | 224 |
| 13 | China | 15 | 224 |
| 14 | Polonia | 10 | 183 |
| 15 | Portugal | 10 | 183 |

## 🍽️ ¿Dónde se come más arroz por persona?

- Tipo: por país · kg por persona por año · por persona
- Fuente: FAOSTAT, disponibilidad alimentaria (arroz elaborado); aproximado

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Laos | 185 | 1000 |
| 2 | Bangladés | 180 | 986 |
| 3 | Camboya | 175 | 973 |
| 4 | Birmania | 170 | 959 |
| 5 | Vietnam | 150 | 900 |
| 6 | Indonesia | 140 | 870 |
| 7 | Filipinas | 130 | 838 |
| 8 | Tailandia | 115 | 788 |
| 9 | Sierra Leona | 110 | 771 |
| 10 | Sri Lanka | 110 | 771 |
| 11 | Madagascar | 110 | 771 |
| 12 | Nepal | 100 | 735 |
| 13 | Guinea | 100 | 735 |
| 14 | Liberia | 100 | 735 |
| 15 | Malasia | 80 | 658 |
| 16 | China | 80 | 658 |
| 17 | India | 70 | 615 |
| 18 | Senegal | 70 | 615 |
| 19 | Corea del Sur | 60 | 569 |
| 20 | Costa de Marfil | 60 | 569 |
| 21 | Cuba | 60 | 569 |
| 22 | Panamá | 60 | 569 |
| 23 | Japón | 50 | 520 |
| 24 | Malí | 50 | 520 |
| 25 | Perú | 50 | 520 |
| 26 | Costa Rica | 50 | 520 |
| 27 | Ecuador | 45 | 493 |
| 28 | Egipto | 40 | 465 |
| 29 | Colombia | 40 | 465 |
| 30 | Brasil | 35 | 435 |
| 31 | Irán | 35 | 435 |
| 32 | Estados Unidos | 10 | 232 |
| 33 | España | 10 | 232 |
| 34 | Italia | 9 | 221 |
| 35 | Argentina | 8 | 208 |

## 🍽️ ¿Dónde se come más pasta por persona?

- Tipo: por país · kg por persona por año · por persona
- Fuente: International Pasta Organisation, World Pasta Industry Survey (≈2021); aproximado

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Italia | 23,1 | 1000 |
| 2 | Túnez | 17 | 858 |
| 3 | Grecia | 12,2 | 727 |
| 4 | Venezuela | 12 | 721 |
| 5 | Perú | 9,5 | 641 |
| 6 | Suiza | 9 | 624 |
| 7 | Estados Unidos | 9 | 624 |
| 8 | Chile | 9 | 624 |
| 9 | Suecia | 9 | 624 |
| 10 | Argentina | 9 | 624 |
| 11 | Irán | 8,5 | 607 |
| 12 | Francia | 8,3 | 599 |
| 13 | Uruguay | 8 | 588 |
| 14 | Alemania | 8 | 588 |
| 15 | Rusia | 7 | 550 |
| 16 | Austria | 7 | 550 |
| 17 | Croacia | 7 | 550 |
| 18 | Estonia | 7 | 550 |
| 19 | Canadá | 6,5 | 530 |
| 20 | Turquía | 6,5 | 530 |
| 21 | Brasil | 6 | 510 |
| 22 | Hungría | 6 | 510 |
| 23 | Eslovenia | 6 | 510 |
| 24 | Ecuador | 6 | 510 |
| 25 | Portugal | 6 | 510 |
| 26 | España | 5 | 465 |
| 27 | Países Bajos | 5 | 465 |
| 28 | Bolivia | 5 | 465 |
| 29 | México | 4 | 416 |
| 30 | Australia | 4 | 416 |
| 31 | Reino Unido | 3,5 | 389 |
| 32 | Japón | 1,7 | 271 |

## 🍽️ ¿Dónde se come más pollo por persona?

- Tipo: por país · kg de carne de ave por persona por año · por persona
- Fuente: OCDE-FAO Agricultural Outlook (≈2022); aproximado

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Israel | 62 | 1000 |
| 2 | Estados Unidos | 51 | 907 |
| 3 | Malasia | 50 | 898 |
| 4 | Kuwait | 50 | 898 |
| 5 | Jamaica | 50 | 898 |
| 6 | Perú | 48 | 880 |
| 7 | Australia | 47 | 871 |
| 8 | Brasil | 45 | 852 |
| 9 | Argentina | 45 | 852 |
| 10 | Arabia Saudita | 45 | 852 |
| 11 | Emiratos Árabes Unidos | 45 | 852 |
| 12 | Nueva Zelanda | 40 | 803 |
| 13 | Panamá | 40 | 803 |
| 14 | Chile | 38 | 783 |
| 15 | Canadá | 37 | 773 |
| 16 | Sudáfrica | 36 | 762 |
| 17 | Colombia | 35 | 751 |
| 18 | México | 33 | 730 |
| 19 | Reino Unido | 30 | 696 |
| 20 | Rusia | 30 | 696 |
| 21 | España | 30 | 696 |
| 22 | Polonia | 30 | 696 |
| 23 | Ecuador | 30 | 696 |
| 24 | Irán | 25 | 635 |
| 25 | Ucrania | 25 | 635 |
| 26 | Uruguay | 25 | 635 |
| 27 | Japón | 22 | 596 |
| 28 | Turquía | 22 | 596 |
| 29 | Paraguay | 20 | 568 |
| 30 | China | 13 | 458 |
| 31 | India | 3 | 220 |

## 🍽️ ¿Dónde se producen más papas?

- Tipo: por país · millones de toneladas (2022)
- Fuente: FAOSTAT (2022); aproximado

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | China | 95 | 1000 |
| 2 | India | 56 | 768 |
| 3 | Ucrania | 20 | 459 |
| 4 | Rusia | 19 | 447 |
| 5 | Estados Unidos | 18 | 435 |
| 6 | Alemania | 11 | 340 |
| 7 | Bangladés | 10 | 324 |
| 8 | Francia | 8,7 | 303 |
| 9 | Pakistán | 8 | 290 |
| 10 | Polonia | 7 | 271 |
| 11 | Países Bajos | 6,7 | 266 |
| 12 | Perú | 6 | 251 |
| 13 | Egipto | 6 | 251 |
| 14 | Canadá | 5,7 | 245 |
| 15 | Bielorrusia | 5 | 229 |
| 16 | Reino Unido | 5 | 229 |
| 17 | Argelia | 5 | 229 |
| 18 | Irán | 5 | 229 |
| 19 | Turquía | 5 | 229 |
| 20 | Kazajistán | 4 | 205 |
| 21 | Brasil | 4 | 205 |
| 22 | Bélgica | 4 | 205 |
| 23 | Colombia | 3 | 178 |
| 24 | Argentina | 2,5 | 162 |
| 25 | México | 2 | 145 |
| 26 | Irlanda | 0,4 | 65 |

## 🍽️ ¿Dónde se come más chocolate por persona?

- Tipo: por país · kg por persona por año · por persona
- Fuente: ICCO y Statista (consumo de chocolate por país); aproximado

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Suiza | 11 | 1000 |
| 2 | Alemania | 9,5 | 929 |
| 3 | Austria | 8 | 853 |
| 4 | Irlanda | 8 | 853 |
| 5 | Noruega | 8 | 853 |
| 6 | Reino Unido | 7,5 | 826 |
| 7 | Suecia | 7 | 798 |
| 8 | Dinamarca | 7 | 798 |
| 9 | Bélgica | 6 | 739 |
| 10 | Finlandia | 6 | 739 |
| 11 | Estonia | 6 | 739 |
| 12 | República Checa | 6 | 739 |
| 13 | Francia | 6 | 739 |
| 14 | Países Bajos | 5 | 674 |
| 15 | Australia | 5 | 674 |
| 16 | Polonia | 5 | 674 |
| 17 | Estados Unidos | 4,4 | 632 |
| 18 | Rusia | 4 | 603 |
| 19 | Canadá | 4 | 603 |
| 20 | Italia | 3 | 522 |
| 21 | España | 3 | 522 |
| 22 | Brasil | 2,5 | 477 |
| 23 | Japón | 2 | 426 |
| 24 | Argentina | 1,5 | 369 |
| 25 | México | 0,8 | 270 |
| 26 | Costa de Marfil | 0,5 | 213 |
| 27 | Ghana | 0,5 | 213 |
| 28 | China | 0,2 | 135 |

## 🍽️ ¿Dónde se come más carne de cerdo por persona?

- Tipo: por país · kg por persona por año (2023) · por persona
- Fuente: World Population Review (2023); Destatis (China, Alemania, Francia y EE. UU., 2023); aproximado

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Croacia | 61 | 1000 |
| 2 | Montenegro | 59 | 983 |
| 3 | Dinamarca | 57,9 | 974 |
| 4 | Macao | 57,7 | 973 |
| 5 | España | 53 | 932 |
| 6 | Polonia | 52 | 923 |
| 7 | Hong Kong | 46 | 868 |
| 8 | China | 42,1 | 831 |
| 9 | Austria | 40,9 | 819 |
| 10 | Corea del Sur | 39,7 | 807 |
| 11 | Taiwán | 39 | 800 |
| 12 | Alemania | 38,7 | 797 |
| 13 | Vietnam | 34,4 | 751 |
| 14 | Francia | 31,2 | 715 |
| 15 | Estados Unidos | 29,1 | 691 |

## 🏅 ¿Dónde se juega más al tenis por habitante?

- Tipo: por país · % de la población que lo practica · por persona
- Fuente: ITF, Global Tennis Report 2024 (Reino Unido 13,4 %, Canadá 12,8 %, EE. UU. 23,8 millones); el resto, a partir de la participación por país del informe 2021, aproximado

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Reino Unido | 13,4 | 1000 |
| 2 | Canadá | 12,8 | 977 |
| 3 | Australia | 8,4 | 792 |
| 4 | Alemania | 7,3 | 738 |
| 5 | Estados Unidos | 7,1 | 728 |
| 6 | Francia | 6,4 | 691 |
| 7 | España | 6,3 | 686 |
| 8 | Italia | 5,9 | 664 |
| 9 | Japón | 5,2 | 623 |
| 10 | Suiza | 4,9 | 605 |
| 11 | Austria | 4,8 | 599 |
| 12 | República Checa | 4,8 | 599 |
| 13 | Países Bajos | 4,4 | 573 |
| 14 | Suecia | 4,1 | 553 |
| 15 | Bélgica | 3,7 | 525 |
| 16 | Argentina | 2,3 | 414 |
| 17 | Chile | 1,8 | 367 |
| 18 | Corea del Sur | 1,7 | 356 |
| 19 | China | 1,4 | 323 |
| 20 | Polonia | 1,2 | 299 |
| 21 | Rusia | 0,9 | 259 |
| 22 | Brasil | 0,8 | 244 |
| 23 | México | 0,7 | 229 |
| 24 | Colombia | 0,7 | 229 |
| 25 | Ucrania | 0,7 | 229 |
| 26 | Sudáfrica | 0,6 | 212 |
| 27 | India | 0,56 | 204 |
| 28 | Turquía | 0,4 | 173 |

## 🏅 ¿Dónde se juega más al críquet por habitante?

- Tipo: por país · % de la población que lo practica (estimación) · por persona
- Fuente: Cricket Australia (censo 2022-23), ECB (Inglaterra); India y Pakistán, cifras difundidas por sus federaciones; el resto, estimaciones

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Pakistán | 12 | 1000 |
| 2 | India | 8 | 816 |
| 3 | Barbados | 6 | 707 |
| 4 | Bangladés | 5 | 645 |
| 5 | Sri Lanka | 5 | 645 |
| 6 | Trinidad y Tobago | 4 | 577 |
| 7 | Guyana | 4 | 577 |
| 8 | Afganistán | 3 | 500 |
| 9 | Jamaica | 3 | 500 |
| 10 | Nueva Zelanda | 2,5 | 456 |
| 11 | Australia | 2,4 | 447 |
| 12 | Nepal | 2 | 408 |
| 13 | Emiratos Árabes Unidos | 2 | 408 |
| 14 | Reino Unido | 1,8 | 387 |
| 15 | Sudáfrica | 1,5 | 354 |
| 16 | Zimbabue | 1 | 289 |
| 17 | Irlanda | 0,6 | 224 |
| 18 | Canadá | 0,3 | 158 |
| 19 | Estados Unidos | 0,06 | 71 |
| 20 | Países Bajos | 0,05 | 65 |

## 🏅 ¿Dónde se juega más al béisbol por habitante?

- Tipo: por país · % de la población que lo practica (estimación) · por persona
- Fuente: SFIA 2024 (EE. UU., 16,7 millones); el resto, estimaciones según la popularidad local y la cantidad de jugadores en las Grandes Ligas

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | República Dominicana | 8 | 1000 |
| 2 | Curazao | 6 | 866 |
| 3 | Cuba | 6 | 866 |
| 4 | Estados Unidos | 5 | 791 |
| 5 | Japón | 5 | 791 |
| 6 | Venezuela | 5 | 791 |
| 7 | Puerto Rico | 5 | 791 |
| 8 | Panamá | 4 | 707 |
| 9 | Nicaragua | 4 | 707 |
| 10 | Taiwán | 2 | 500 |
| 11 | Canadá | 1,5 | 433 |
| 12 | Corea del Sur | 1 | 354 |
| 13 | México | 1 | 354 |
| 14 | Colombia | 0,5 | 250 |
| 15 | Australia | 0,3 | 194 |
| 16 | Países Bajos | 0,15 | 137 |
| 17 | Italia | 0,06 | 87 |

## 🏅 ¿Dónde hay más centros de esquí?

- Tipo: por país · cantidad de centros de esquí
- Fuente: L. Vanat, International Report on Snow & Mountain Tourism (2023)

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | China | 715 | 1000 |
| 2 | Japón | 500 | 836 |
| 3 | Alemania | 498 | 835 |
| 4 | Estados Unidos | 481 | 820 |
| 5 | Rusia | 360 | 710 |
| 6 | Italia | 349 | 699 |
| 7 | Francia | 325 | 674 |
| 8 | Canadá | 288 | 635 |
| 9 | Austria | 253 | 595 |
| 10 | Suecia | 228 | 565 |
| 11 | Noruega | 213 | 546 |
| 12 | República Checa | 180 | 502 |
| 13 | Suiza | 180 | 502 |
| 14 | Polonia | 160 | 473 |
| 15 | Eslovaquia | 100 | 374 |
| 16 | Finlandia | 76 | 326 |
| 17 | Rumania | 50 | 264 |
| 18 | Eslovenia | 40 | 237 |
| 19 | Turquía | 40 | 237 |
| 20 | Ucrania | 40 | 237 |
| 21 | España | 30 | 205 |
| 22 | Nueva Zelanda | 30 | 205 |
| 23 | Bulgaria | 20 | 167 |
| 24 | Irán | 20 | 167 |
| 25 | Corea del Sur | 18 | 159 |
| 26 | Argentina | 18 | 159 |
| 27 | Chile | 17 | 154 |
| 28 | Australia | 13 | 135 |
| 29 | Kazajistán | 10 | 118 |
| 30 | Andorra | 3 | 65 |

## 🏅 ¿Dónde se juega más al fútbol por habitante?

- Tipo: por país · % de la población que lo practica · por persona
- Fuente: FIFA Big Count 2006 (último censo mundial): ranking oficial por % de población y totales por país divididos por la población de 2006 (Reino Unido, con el total de Inglaterra); Argentina y Uruguay, estimados

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Costa Rica | 27 | 1000 |
| 2 | Alemania | 20 | 861 |
| 3 | Islas Feroe | 17 | 793 |
| 4 | Guatemala | 16 | 770 |
| 5 | Chile | 16 | 770 |
| 6 | Paraguay | 16 | 770 |
| 7 | Aruba | 15 | 745 |
| 8 | Barbados | 13 | 694 |
| 9 | Vanuatu | 13 | 694 |
| 10 | Malí | 12 | 667 |
| 11 | Anguila | 12 | 667 |
| 12 | Austria | 12 | 667 |
| 13 | Noruega | 12 | 667 |
| 14 | Eslovaquia | 11 | 638 |
| 15 | Suecia | 11 | 638 |
| 16 | Bermudas | 11 | 638 |
| 17 | Islandia | 11 | 638 |
| 18 | Países Bajos | 11 | 638 |
| 19 | Irlanda | 10 | 609 |
| 20 | Islas Cook | 10 | 609 |
| 21 | Sudáfrica | 9,7 | 599 |
| 22 | Italia | 8,6 | 564 |
| 23 | Estados Unidos | 8,2 | 551 |
| 24 | México | 8,1 | 548 |
| 25 | Reino Unido | 8 | 544 |
| 26 | Uruguay | 8 | 544 |
| 27 | Brasil | 7,1 | 513 |
| 28 | Colombia | 6,9 | 506 |
| 29 | Argentina | 6,8 | 502 |
| 30 | Francia | 6,7 | 498 |
| 31 | España | 6,4 | 487 |
| 32 | Nigeria | 4,6 | 413 |
| 33 | Etiopía | 4,5 | 408 |
| 34 | Bangladés | 4,2 | 394 |
| 35 | Egipto | 4,2 | 394 |
| 36 | Rusia | 4,1 | 390 |
| 37 | Japón | 3,8 | 375 |
| 38 | Indonesia | 3,1 | 339 |
| 39 | China | 2 | 272 |
| 40 | India | 1,9 | 265 |
| 41 | Pakistán | 1,9 | 265 |

## 🏅 ¿Dónde se practica más surf por habitante?

- Tipo: por país · % de la población que lo practica (estimación) · por persona
- Fuente: Statista/Ausplay (Australia), ISA (Brasil), estimaciones de la industria (Japón, Francia, Portugal); el resto, estimaciones

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Portugal | 3,9 | 1000 |
| 2 | Nueva Zelanda | 3 | 877 |
| 3 | Australia | 2,8 | 847 |
| 4 | Costa Rica | 1,5 | 620 |
| 5 | Brasil | 1,5 | 620 |
| 6 | Estados Unidos | 1,1 | 531 |
| 7 | Japón | 1 | 506 |
| 8 | Perú | 1 | 506 |
| 9 | Reino Unido | 0,8 | 453 |
| 10 | Francia | 0,7 | 424 |
| 11 | Sudáfrica | 0,5 | 358 |
| 12 | España | 0,4 | 320 |
| 13 | Chile | 0,3 | 277 |
| 14 | México | 0,2 | 226 |
| 15 | Indonesia | 0,1 | 160 |
| 16 | Argentina | 0,05 | 113 |

## 🏅 ¿Dónde se juega más al rugby por habitante?

- Tipo: por país · % de la población que lo practica · por persona
- Fuente: World Rugby, jugadores por unión (tabla de Wikipedia «List of rugby union playing countries», cifras de distintos años) dividido por la población actual

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Samoa | 26 | 1000 |
| 2 | Tonga | 17,9 | 830 |
| 3 | Fiyi | 15,1 | 762 |
| 4 | Nueva Zelanda | 2,9 | 334 |
| 5 | Irlanda | 2,1 | 284 |
| 6 | Georgia | 1,7 | 256 |
| 7 | Polinesia Francesa | 1,7 | 256 |
| 8 | Suazilandia | 1,5 | 240 |
| 9 | Sudáfrica | 1,3 | 224 |
| 10 | Namibia | 1,1 | 206 |
| 11 | Francia | 1 | 196 |
| 12 | Reino Unido | 0,89 | 185 |
| 13 | Uruguay | 0,86 | 182 |
| 14 | Luxemburgo | 0,79 | 174 |
| 15 | Vanuatu | 0,73 | 168 |
| 16 | Sri Lanka | 0,7 | 164 |
| 17 | Malta | 0,64 | 157 |
| 18 | Australia | 0,61 | 153 |
| 19 | Portugal | 0,46 | 133 |
| 20 | Islas Salomón | 0,42 | 127 |
| 21 | Botsuana | 0,37 | 119 |
| 22 | Trinidad y Tobago | 0,37 | 119 |
| 23 | Paraguay | 0,37 | 119 |
| 24 | Argentina | 0,33 | 113 |
| 25 | Lituania | 0,33 | 113 |
| 26 | Bélgica | 0,29 | 106 |
| 27 | Zimbabue | 0,29 | 106 |
| 28 | Italia | 0,29 | 106 |
| 29 | Japón | 0,22 | 92 |
| 30 | Túnez | 0,22 | 92 |
| 31 | Rumania | 0,21 | 90 |
| 32 | Chile | 0,21 | 90 |
| 33 | Suiza | 0,2 | 88 |
| 34 | Países Bajos | 0,15 | 76 |
| 35 | España | 0,12 | 68 |
| 36 | Kenia | 0,12 | 68 |
| 37 | Canadá | 0,11 | 65 |
| 38 | Alemania | 0,05 | 44 |
| 39 | Estados Unidos | 0,04 | 39 |
| 40 | Brasil | 0,03 | 34 |
| 41 | Rusia | 0,03 | 34 |
| 42 | India | 0,02 | 28 |

## 🏅 ¿Dónde se juega más al vóley por habitante?

- Tipo: por país · % de la población que lo practica (estimación) · por persona
- Fuente: Encuestas nacionales (Polonia 2012, Italia, Alemania 2014, Inglaterra 2015) recopiladas por volleycountry.com; el resto, estimaciones

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Polonia | 13,8 | 1000 |
| 2 | Italia | 6,7 | 697 |
| 3 | Turquía | 6 | 659 |
| 4 | Filipinas | 6 | 659 |
| 5 | Brasil | 5 | 602 |
| 6 | Serbia | 5 | 602 |
| 7 | Cuba | 5 | 602 |
| 8 | Alemania | 3,8 | 525 |
| 9 | Japón | 3 | 466 |
| 10 | Irán | 3 | 466 |
| 11 | Estados Unidos | 2 | 381 |
| 12 | Argentina | 2 | 381 |
| 13 | China | 1,5 | 330 |
| 14 | India | 1 | 269 |
| 15 | Australia | 1 | 269 |
| 16 | Reino Unido | 0,1 | 85 |

## 🏅 ¿Dónde se juega más al básquet por habitante?

- Tipo: por país · % de la población que lo practica (estimación) · por persona
- Fuente: FIBA (más de 200 millones de jugadores en China, 2024); SFIA (EE. UU.); el resto, estimaciones

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Filipinas | 30 | 1000 |
| 2 | China | 14 | 683 |
| 3 | Estados Unidos | 8,9 | 545 |
| 4 | Lituania | 8 | 516 |
| 5 | Serbia | 6 | 447 |
| 6 | Grecia | 6 | 447 |
| 7 | Canadá | 6 | 447 |
| 8 | Australia | 5 | 408 |
| 9 | España | 5 | 408 |
| 10 | Japón | 5 | 408 |
| 11 | Italia | 4 | 365 |
| 12 | Francia | 4 | 365 |
| 13 | Turquía | 4 | 365 |
| 14 | Argentina | 4 | 365 |
| 15 | Corea del Sur | 4 | 365 |
| 16 | México | 3 | 316 |
| 17 | Brasil | 2 | 258 |
| 18 | Alemania | 2 | 258 |
| 19 | India | 0,4 | 115 |

## 🏅 ¿Dónde se juega más al golf por habitante?

- Tipo: por país · % de la población que lo practica · por persona
- Fuente: The R&A (2023, golfistas en cancha: Japón 11,4 M, Corea 8,7 M, Canadá 6,3 M, Inglaterra 4,2 M, Alemania 2,4 M, Australia 2,4 M); NGF (EE. UU.); federaciones europeas; el resto, estimaciones

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Corea del Sur | 16,8 | 1000 |
| 2 | Canadá | 15,8 | 970 |
| 3 | Japón | 9,2 | 740 |
| 4 | Australia | 9 | 732 |
| 5 | Nueva Zelanda | 9 | 732 |
| 6 | Estados Unidos | 8 | 690 |
| 7 | Reino Unido | 7 | 645 |
| 8 | Suecia | 5,1 | 551 |
| 9 | Irlanda | 3,5 | 456 |
| 10 | Alemania | 2,9 | 415 |
| 11 | Dinamarca | 2,5 | 386 |
| 12 | Países Bajos | 2,3 | 370 |
| 13 | Sudáfrica | 1 | 244 |
| 14 | Francia | 0,6 | 189 |
| 15 | Tailandia | 0,5 | 173 |
| 16 | Argentina | 0,3 | 134 |
| 17 | México | 0,1 | 77 |
| 18 | China | 0,1 | 77 |

## 🏭 ¿Dónde se fabrican más zapatos y zapatillas?

- Tipo: por país · millones de pares por año
- Fuente: APICCAPS, World Footwear Yearbook (2023)

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | China | 12.400 | 1000 |
| 2 | India | 2.600 | 458 |
| 3 | Vietnam | 1.400 | 336 |
| 4 | Indonesia | 1.000 | 284 |
| 5 | Brasil | 800 | 254 |
| 6 | Turquía | 600 | 220 |
| 7 | Bangladés | 450 | 191 |
| 8 | Pakistán | 400 | 180 |
| 9 | Camboya | 250 | 142 |
| 10 | México | 220 | 133 |
| 11 | Tailandia | 200 | 127 |
| 12 | Italia | 180 | 120 |
| 13 | Irán | 150 | 110 |
| 14 | Egipto | 100 | 90 |
| 15 | España | 90 | 85 |
| 16 | Portugal | 75 | 78 |
| 17 | Etiopía | 60 | 70 |
| 18 | Filipinas | 60 | 70 |
| 19 | Birmania | 60 | 70 |
| 20 | Estados Unidos | 25 | 45 |

## 🏭 ¿Dónde se venden más Toyota Corolla?

- Tipo: por país · miles de unidades vendidas por año (aprox.)
- Fuente: Ventas por país 2021-2023 (Toyota, best-selling-cars.com, carsalesbase.com); fuera de EE. UU., China y Japón, estimadas

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | China | 320 | 1000 |
| 2 | Estados Unidos | 232 | 851 |
| 3 | Japón | 66 | 454 |
| 4 | Brasil | 60 | 433 |
| 5 | Turquía | 40 | 354 |
| 6 | Canadá | 40 | 354 |
| 7 | Arabia Saudita | 30 | 306 |
| 8 | Taiwán | 30 | 306 |
| 9 | Australia | 25 | 280 |
| 10 | Reino Unido | 25 | 280 |
| 11 | México | 25 | 280 |
| 12 | Tailandia | 20 | 250 |
| 13 | Polonia | 20 | 250 |
| 14 | Pakistán | 20 | 250 |
| 15 | Francia | 20 | 250 |
| 16 | Emiratos Árabes Unidos | 15 | 217 |
| 17 | España | 15 | 217 |
| 18 | Alemania | 15 | 217 |
| 19 | Italia | 15 | 217 |
| 20 | Filipinas | 15 | 217 |
| 21 | Sudáfrica | 15 | 217 |
| 22 | Argentina | 15 | 217 |
| 23 | Indonesia | 10 | 177 |
| 24 | Colombia | 10 | 177 |
| 25 | Egipto | 10 | 177 |
| 26 | Perú | 8 | 158 |
| 27 | Chile | 8 | 158 |
| 28 | Israel | 8 | 158 |
| 29 | Kuwait | 5 | 125 |
| 30 | Malasia | 5 | 125 |

## 🏭 ¿De dónde se extrae más litio?

- Tipo: por zonas · producción relativa de las zonas mineras
- Fuente: USGS, Mineral Commodity Summaries (2024): Australia 86.000 t, Chile 44.000 t, China 33.000 t, Argentina 9.600 t

| # | Zona | Radio | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Greenbushes y Pilbara (Australia) | 900 km | 1000 |
| 2 | Salar de Atacama (Chile) | 150 km | 750 |
| 3 | Qinghai (China) | 300 km | 400 |
| 4 | Sichuan (China) | 250 km | 350 |
| 5 | Puna (Argentina) | 250 km | 350 |
| 6 | Jiangxi (China) | 200 km | 300 |
| 7 | Minas Gerais (Brasil) | 200 km | 250 |
| 8 | Bikita y Goromonzi (Zimbabue) | 200 km | 200 |
| 9 | Quebec (Canadá) | 250 km | 200 |

## 🏭 ¿Dónde se extrae más petróleo?

- Tipo: por país · millones de barriles por día (crudo)
- Fuente: EIA de EE. UU., International Energy Statistics (2023)

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Estados Unidos | 12,9 | 1000 |
| 2 | Rusia | 10,1 | 885 |
| 3 | Arabia Saudita | 9,6 | 863 |
| 4 | Canadá | 4,9 | 616 |
| 5 | Irak | 4,3 | 577 |
| 6 | China | 4,2 | 571 |
| 7 | Irán | 3,6 | 528 |
| 8 | Emiratos Árabes Unidos | 3,4 | 513 |
| 9 | Brasil | 3,4 | 513 |
| 10 | Kuwait | 2,6 | 449 |
| 11 | México | 1,9 | 384 |
| 12 | Kazajistán | 1,8 | 374 |
| 13 | Noruega | 1,8 | 374 |
| 14 | Nigeria | 1,4 | 329 |
| 15 | Libia | 1,2 | 305 |
| 16 | Angola | 1,1 | 292 |
| 17 | Argelia | 1 | 278 |
| 18 | Omán | 1 | 278 |
| 19 | Colombia | 0,8 | 249 |
| 20 | Venezuela | 0,8 | 249 |
| 21 | Reino Unido | 0,7 | 233 |
| 22 | Argentina | 0,65 | 224 |
| 23 | Catar | 0,6 | 216 |
| 24 | Azerbaiyán | 0,6 | 216 |
| 25 | Egipto | 0,6 | 216 |
| 26 | India | 0,6 | 216 |
| 27 | Indonesia | 0,6 | 216 |
| 28 | Ecuador | 0,5 | 197 |
| 29 | Malasia | 0,4 | 176 |
| 30 | República del Congo | 0,27 | 145 |
| 31 | Gabón | 0,2 | 125 |
| 32 | Turkmenistán | 0,2 | 125 |
| 33 | Sudán del Sur | 0,15 | 108 |
| 34 | Guinea Ecuatorial | 0,08 | 79 |
| 35 | Sudán | 0,06 | 68 |

## 🏭 ¿De dónde se extraen más diamantes naturales?

- Tipo: por país · millones de quilates (2022)
- Fuente: Proceso de Kimberley, estadísticas anuales 2022; aproximado

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Rusia | 41,9 | 1000 |
| 2 | Botsuana | 24,8 | 769 |
| 3 | Canadá | 16,2 | 622 |
| 4 | R. D. del Congo | 9,9 | 486 |
| 5 | Angola | 8,8 | 458 |
| 6 | Sudáfrica | 5 | 345 |
| 7 | Zimbabue | 4,5 | 328 |
| 8 | Namibia | 2,1 | 224 |
| 9 | Sierra Leona | 0,7 | 129 |
| 10 | Lesoto | 0,7 | 129 |
| 11 | Tanzania | 0,4 | 98 |
| 12 | Australia | 0,1 | 49 |

## 🏭 ¿De dónde se extrae más carbón?

- Tipo: por país · millones de toneladas (2023)
- Fuente: Energy Institute, Statistical Review of World Energy 2024; aproximado

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | China | 4.660 | 1000 |
| 2 | India | 1.010 | 466 |
| 3 | Indonesia | 775 | 408 |
| 4 | Estados Unidos | 525 | 336 |
| 5 | Australia | 460 | 314 |
| 6 | Rusia | 435 | 306 |
| 7 | Sudáfrica | 230 | 222 |
| 8 | Kazajistán | 115 | 157 |
| 9 | Alemania | 105 | 150 |
| 10 | Polonia | 100 | 146 |
| 11 | Turquía | 85 | 135 |
| 12 | Mongolia | 80 | 131 |
| 13 | Colombia | 55 | 109 |
| 14 | Vietnam | 45 | 98 |
| 15 | Canadá | 45 | 98 |
| 16 | República Checa | 30 | 80 |

## 🏭 ¿De dónde se extrae más gas natural?

- Tipo: por país · miles de millones de m³ (2023)
- Fuente: Energy Institute, Statistical Review of World Energy 2024; aproximado

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Estados Unidos | 1.035 | 1000 |
| 2 | Rusia | 586 | 752 |
| 3 | Irán | 252 | 493 |
| 4 | China | 234 | 475 |
| 5 | Canadá | 190 | 428 |
| 6 | Catar | 181 | 418 |
| 7 | Australia | 153 | 384 |
| 8 | Noruega | 117 | 336 |
| 9 | Arabia Saudita | 114 | 332 |
| 10 | Argelia | 101 | 312 |
| 11 | Turkmenistán | 80 | 278 |
| 12 | Malasia | 77 | 273 |
| 13 | Egipto | 57 | 235 |
| 14 | Indonesia | 57 | 235 |
| 15 | Emiratos Árabes Unidos | 57 | 235 |
| 16 | Uzbekistán | 47 | 213 |
| 17 | Nigeria | 45 | 209 |
| 18 | Argentina | 40 | 197 |
| 19 | Omán | 40 | 197 |
| 20 | Azerbaiyán | 37 | 189 |
| 21 | Pakistán | 30 | 170 |
| 22 | Kazajistán | 28 | 164 |
| 23 | México | 26 | 158 |
| 24 | Trinidad y Tobago | 26 | 158 |
| 25 | Tailandia | 25 | 155 |
| 26 | Venezuela | 25 | 155 |
| 27 | Bangladés | 22 | 146 |
| 28 | Brasil | 22 | 146 |

## 🏭 ¿Dónde hay más plantas de energía nuclear?

- Tipo: por país · reactores en operación (≈2024)
- Fuente: OIEA, Power Reactor Information System (PRIS)

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Estados Unidos | 94 | 1000 |
| 2 | Francia | 56 | 772 |
| 3 | China | 56 | 772 |
| 4 | Rusia | 36 | 619 |
| 5 | Japón | 33 | 593 |
| 6 | Corea del Sur | 26 | 526 |
| 7 | India | 22 | 484 |
| 8 | Canadá | 19 | 450 |
| 9 | Ucrania | 15 | 399 |
| 10 | Reino Unido | 9 | 309 |
| 11 | España | 7 | 273 |
| 12 | Suecia | 6 | 253 |
| 13 | República Checa | 6 | 253 |
| 14 | Pakistán | 6 | 253 |
| 15 | Finlandia | 5 | 231 |
| 16 | Eslovaquia | 5 | 231 |
| 17 | Bélgica | 5 | 231 |
| 18 | Hungría | 4 | 206 |
| 19 | Suiza | 4 | 206 |
| 20 | Emiratos Árabes Unidos | 4 | 206 |
| 21 | Argentina | 3 | 179 |
| 22 | Brasil | 2 | 146 |
| 23 | Bulgaria | 2 | 146 |
| 24 | México | 2 | 146 |
| 25 | Rumania | 2 | 146 |
| 26 | Sudáfrica | 2 | 146 |
| 27 | Bielorrusia | 2 | 146 |
| 28 | Irán | 1 | 103 |
| 29 | Armenia | 1 | 103 |
| 30 | Eslovenia | 1 | 103 |
| 31 | Países Bajos | 1 | 103 |

## 🏭 ¿Qué países tienen más armas nucleares?

- Tipo: por país · ojivas nucleares (inventario estimado, 2024)
- Fuente: SIPRI Yearbook 2024

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Rusia | 5.580 | 1000 |
| 2 | Estados Unidos | 5.044 | 951 |
| 3 | China | 500 | 299 |
| 4 | Francia | 290 | 228 |
| 5 | Reino Unido | 225 | 201 |
| 6 | India | 172 | 176 |
| 7 | Pakistán | 170 | 175 |
| 8 | Israel | 90 | 127 |
| 9 | Corea del Norte | 50 | 95 |

## 🏭 ¿Dónde se venden más Tesla?

- Tipo: por país · miles de autos vendidos (2024)
- Fuente: CPCA (China), Cox Automotive (EE. UU.), SMMT (Reino Unido), KBA (Alemania), OFV (Noruega), KAIDA (Corea), 2024; mercados chicos, aproximados

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | China | 657 | 1000 |
| 2 | Estados Unidos | 633 | 982 |
| 3 | Corea del Sur | 60 | 302 |
| 4 | Reino Unido | 50 | 276 |
| 5 | Alemania | 38 | 240 |
| 6 | Francia | 35 | 231 |
| 7 | Países Bajos | 33 | 224 |
| 8 | Canadá | 30 | 214 |
| 9 | Australia | 29 | 210 |
| 10 | Noruega | 24 | 191 |
| 11 | Bélgica | 18 | 166 |
| 12 | Suecia | 15 | 151 |
| 13 | España | 15 | 151 |
| 14 | Italia | 15 | 151 |
| 15 | Taiwán | 15 | 151 |
| 16 | Dinamarca | 15 | 151 |
| 17 | Turquía | 13 | 141 |
| 18 | Suiza | 10 | 123 |
| 19 | Israel | 10 | 123 |
| 20 | Japón | 8 | 110 |
| 21 | Austria | 8 | 110 |
| 22 | México | 8 | 110 |
| 23 | Nueva Zelanda | 5 | 87 |
| 24 | Tailandia | 5 | 87 |

## 🏭 ¿Dónde se fabrican más teléfonos celulares?

- Tipo: por país · % de la producción mundial (estimación)
- Fuente: Counterpoint Research (2024: China, India y Vietnam suman más del 90 %); oficina de estadísticas de Vietnam; aproximado

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | China | 62 | 1000 |
| 2 | India | 18 | 539 |
| 3 | Vietnam | 14 | 475 |
| 4 | Brasil | 2 | 180 |
| 5 | Indonesia | 2 | 180 |
| 6 | Corea del Sur | 1 | 127 |
| 7 | Bangladés | 1 | 127 |

## 🏭 ¿Dónde se fabrican más relojes de lujo?

- Tipo: por país · % del valor mundial de relojes de alta gama (estimación)
- Fuente: Federación de la Industria Relojera Suiza (FH), exportaciones 2024 (CHF 26.000 millones); resto de los países, estimación

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Suiza | 88 | 1000 |
| 2 | Japón | 4 | 213 |
| 3 | Alemania | 3 | 185 |
| 4 | Francia | 2 | 151 |
| 5 | China | 1 | 107 |
| 6 | Italia | 1 | 107 |
| 7 | Reino Unido | 0,5 | 75 |
| 8 | Austria | 0,3 | 58 |

## 🏭 ¿Dónde se fabrican más aviones?

- Tipo: por país · aviones entregados en 2024 (comerciales, ejecutivos y turbohélices, por país de ensamblaje final)
- Fuente: GAMA, informe anual de entregas 2024 (Textron, Gulfstream, Cirrus, Piper, Air Tractor, Bombardier, Dassault, Daher, Pilatus, Embraer); Boeing y Airbus 2024; reparto de Airbus por planta (Toulouse, Hamburgo, Tianjin, Mobile), estimado; sin contar avionetas a pistón

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Estados Unidos | 1.290 | 1000 |
| 2 | Francia | 380 | 543 |
| 3 | Alemania | 300 | 482 |
| 4 | Canadá | 205 | 399 |
| 5 | Suiza | 150 | 341 |
| 6 | Brasil | 145 | 335 |
| 7 | China | 120 | 305 |
| 8 | España | 15 | 108 |
| 9 | República Checa | 15 | 108 |
| 10 | Rusia | 10 | 88 |

## 🏭 ¿Dónde se producen más perfumes?

- Tipo: por país · miles de millones de US$ exportados (perfumes y aguas de tocador)
- Fuente: ITC Trade Map, partida 3303 (≈2022); aproximado

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Francia | 7,6 | 1000 |
| 2 | España | 1,8 | 487 |
| 3 | Estados Unidos | 1,6 | 459 |
| 4 | Emiratos Árabes Unidos | 1,4 | 429 |
| 5 | Italia | 1,2 | 397 |
| 6 | Reino Unido | 1 | 363 |
| 7 | Alemania | 1 | 363 |
| 8 | Países Bajos | 0,6 | 281 |
| 9 | Singapur | 0,5 | 256 |
| 10 | Polonia | 0,5 | 256 |
| 11 | China | 0,4 | 229 |
| 12 | Bélgica | 0,4 | 229 |
| 13 | Brasil | 0,1 | 115 |

## 🏭 ¿De dónde se extrae más oro?

- Tipo: por país · toneladas por año (2023)
- Fuente: USGS, Mineral Commodity Summaries 2024; aproximado

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | China | 370 | 1000 |
| 2 | Rusia | 310 | 915 |
| 3 | Australia | 310 | 915 |
| 4 | Canadá | 200 | 735 |
| 5 | Estados Unidos | 170 | 678 |
| 6 | Kazajistán | 130 | 593 |
| 7 | Ghana | 130 | 593 |
| 8 | México | 120 | 569 |
| 9 | Indonesia | 110 | 545 |
| 10 | Uzbekistán | 100 | 520 |
| 11 | Sudáfrica | 100 | 520 |
| 12 | Perú | 100 | 520 |
| 13 | Sudán | 70 | 435 |
| 14 | Malí | 70 | 435 |
| 15 | Brasil | 60 | 403 |
| 16 | Burkina Faso | 60 | 403 |
| 17 | Papúa Nueva Guinea | 60 | 403 |
| 18 | Tanzania | 60 | 403 |
| 19 | Colombia | 50 | 368 |
| 20 | Argentina | 50 | 368 |
| 21 | Chile | 30 | 285 |
| 22 | Kirguistán | 20 | 232 |

## 🏭 ¿Qué países guardan más oro en sus bancos centrales?

- Tipo: por país · toneladas de oro en reservas oficiales (≈2024)
- Fuente: World Gold Council, reservas oficiales de oro

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Estados Unidos | 8.133 | 1000 |
| 2 | Alemania | 3.352 | 642 |
| 3 | Italia | 2.452 | 549 |
| 4 | Francia | 2.437 | 547 |
| 5 | Rusia | 2.335 | 536 |
| 6 | China | 2.264 | 528 |
| 7 | Suiza | 1.040 | 358 |
| 8 | Japón | 846 | 323 |
| 9 | India | 840 | 321 |
| 10 | Países Bajos | 612 | 274 |
| 11 | Turquía | 585 | 268 |
| 12 | Polonia | 448 | 235 |
| 13 | Portugal | 383 | 217 |
| 14 | Uzbekistán | 380 | 216 |
| 15 | Arabia Saudita | 323 | 199 |
| 16 | Reino Unido | 310 | 195 |
| 17 | Kazajistán | 300 | 192 |
| 18 | Líbano | 287 | 188 |
| 19 | España | 282 | 186 |
| 20 | Austria | 280 | 186 |
| 21 | Tailandia | 235 | 170 |
| 22 | Bélgica | 227 | 167 |
| 23 | Singapur | 220 | 164 |
| 24 | Argelia | 174 | 146 |
| 25 | Venezuela | 161 | 141 |
| 26 | Filipinas | 160 | 140 |
| 27 | Irak | 145 | 134 |
| 28 | Brasil | 130 | 126 |
| 29 | Egipto | 127 | 125 |
| 30 | Suecia | 126 | 124 |
| 31 | Sudáfrica | 125 | 124 |
| 32 | México | 120 | 121 |
| 33 | Libia | 117 | 120 |
| 34 | Grecia | 114 | 118 |
| 35 | Catar | 110 | 116 |
| 36 | Corea del Sur | 104 | 113 |
| 37 | Rumania | 103 | 113 |
| 38 | Argentina | 61 | 87 |

## 🏭 ¿Qué países importan más ropa usada?

- Tipo: por país · millones de US$ importados por año (2023; Chile, 2022)
- Fuente: ITC Trade Map / TrendEconomy (partida 6309, 2023); OEC (Chile, 2022)

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Pakistán | 387 | 1000 |
| 2 | Emiratos Árabes Unidos | 237 | 783 |
| 3 | Chile | 225 | 762 |
| 4 | Guatemala | 211 | 738 |
| 5 | Kenia | 187 | 695 |
| 6 | Ucrania | 170 | 663 |
| 7 | Uganda | 116 | 547 |
| 8 | Ghana | 93 | 490 |

## 🏭 ¿Qué países generan más electricidad con energías renovables?

- Tipo: por país · % de la electricidad generada (2024)
- Fuente: Ember, datos de electricidad 2024

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Albania | 100 | 1000 |
| 2 | Bután | 100 | 1000 |
| 3 | Islandia | 100 | 1000 |
| 4 | Nepal | 100 | 1000 |
| 5 | Paraguay | 100 | 1000 |
| 6 | Etiopía | 100 | 1000 |
| 7 | R. D. del Congo | 100 | 1000 |
| 8 | Costa Rica | 100 | 1000 |
| 9 | Uruguay | 98,9 | 994 |
| 10 | Noruega | 98,6 | 993 |
| 11 | Namibia | 97,6 | 988 |
| 12 | Tayikistán | 94,4 | 972 |
| 13 | Dinamarca | 91,2 | 955 |
| 14 | Kenia | 90 | 949 |
| 15 | Nueva Zelanda | 88,5 | 941 |
| 16 | Zambia | 87,5 | 935 |
| 17 | Brasil | 87 | 933 |
| 18 | Kirguistán | 84,7 | 920 |
| 19 | Austria | 83,6 | 914 |
| 20 | Mozambique | 83,4 | 913 |
| 21 | Portugal | 81 | 900 |
| 22 | Alemania | 59,1 | 769 |

## 🌋 ¿Dónde caen más rayos?

- Tipo: por zonas · densidad relativa de rayos
- Fuente: NASA, sensores LIS/OTD; Albrecht et al. (2016), puntos con más rayos del planeta

| # | Zona | Radio | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Lago de Maracaibo (Venezuela) | 120 km | 1000 |
| 2 | Kivu (R. D. del Congo) | 220 km | 950 |
| 3 | Valle del Magdalena (Colombia) | 250 km | 750 |
| 4 | Daggar (Pakistán) | 200 km | 700 |
| 5 | Cuenca del Congo | 900 km | 600 |
| 6 | Camerún y Nigeria | 260 km | 600 |
| 7 | Lago Victoria | 300 km | 600 |
| 8 | Gran Chaco (Paraguay y Argentina) | 500 km | 550 |
| 9 | Sumatra y Malasia | 400 km | 500 |
| 10 | Florida | 300 km | 450 |
| 11 | Bangladés y noreste de India | 300 km | 450 |
| 12 | Centroamérica | 220 km | 450 |
| 13 | Costa de Marfil | 300 km | 350 |

## 🌋 ¿Dónde hay más volcanes activos?

- Tipo: por zonas · densidad relativa de volcanes activos
- Fuente: Smithsonian Institution, Global Volcanism Program (volcanes del Holoceno)

| # | Zona | Radio | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Java y Bali (Indonesia) | 700 km | 1000 |
| 2 | Japón | 650 km | 900 |
| 3 | Kamchatka y Kuriles | 600 km | 850 |
| 4 | Aleutianas y Alaska | 750 km | 750 |
| 5 | Sumatra (Indonesia) | 600 km | 700 |
| 6 | Andes del sur (Chile y Argentina) | 700 km | 700 |
| 7 | Centroamérica | 500 km | 700 |
| 8 | Filipinas | 600 km | 700 |
| 9 | Andes centrales | 600 km | 650 |
| 10 | Ecuador y Colombia | 400 km | 600 |
| 11 | Papúa Nueva Guinea | 500 km | 600 |
| 12 | Islandia | 250 km | 550 |
| 13 | Eje Neovolcánico (México) | 400 km | 500 |
| 14 | Afar (Etiopía) | 400 km | 500 |
| 15 | Nueva Zelanda | 300 km | 500 |
| 16 | Vanuatu | 400 km | 500 |
| 17 | Cascadas (EE. UU.) | 400 km | 450 |
| 18 | Tonga | 400 km | 450 |
| 19 | Rift de Kenia y Tanzania | 400 km | 400 |
| 20 | Hawái | 150 km | 350 |
| 21 | Antillas Menores | 300 km | 350 |
| 22 | Sur de Italia | 300 km | 300 |
| 23 | Azores | 300 km | 250 |
| 24 | Canarias | 200 km | 200 |

## 🌋 ¿Dónde hay más terremotos?

- Tipo: por zonas · densidad relativa de sismos de magnitud 5 o más
- Fuente: USGS, catálogo de sismos M≥5; densidad aproximada

| # | Zona | Radio | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Japón | 600 km | 1000 |
| 2 | Indonesia (Sumatra, Java y Molucas) | 900 km | 900 |
| 3 | Tonga, Fiyi y Kermadec | 600 km | 850 |
| 4 | Papúa Nueva Guinea y Salomón | 600 km | 850 |
| 5 | Chile y sur del Perú | 800 km | 800 |
| 6 | Filipinas | 500 km | 750 |
| 7 | Aleutianas y Alaska | 800 km | 750 |
| 8 | Kamchatka y Kuriles | 600 km | 700 |
| 9 | México y Centroamérica | 700 km | 650 |
| 10 | Taiwán | 250 km | 600 |
| 11 | Nueva Zelanda | 450 km | 500 |
| 12 | Irán, Turquía e Himalaya | 1100 km | 500 |
| 13 | Ecuador y Colombia | 450 km | 500 |
| 14 | Grecia y el Egeo | 400 km | 400 |
| 15 | California | 400 km | 400 |
| 16 | Caribe | 500 km | 300 |

## 🌋 ¿Dónde hay más tsunamis?

- Tipo: por zonas · densidad relativa de tsunamis registrados
- Fuente: NOAA NCEI, Global Historical Tsunami Database: 1.138 tsunamis confirmados entre 1900 y 2024 según el país de origen (Japón 179, EE. UU. 98, Indonesia 76, Rusia 72, Papúa Nueva Guinea 53…); intensidad = √(eventos / máximo)

| # | Zona | Radio | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Japón | 600 km | 1000 |
| 2 | Aleutianas y Alaska | 750 km | 700 |
| 3 | Indonesia | 900 km | 650 |
| 4 | Kamchatka y Kuriles | 600 km | 630 |
| 5 | Papúa Nueva Guinea y Salomón | 650 km | 600 |
| 6 | Filipinas | 500 km | 500 |
| 7 | Chile | 700 km | 490 |
| 8 | Grecia y el Egeo | 400 km | 470 |
| 9 | México y Centroamérica | 700 km | 450 |
| 10 | Vanuatu y Nueva Caledonia | 450 km | 450 |
| 11 | Nueva Zelanda | 450 km | 440 |
| 12 | Italia | 350 km | 370 |
| 13 | Hawái | 300 km | 350 |
| 14 | Noruega (fiordos) | 300 km | 340 |
| 15 | Taiwán | 250 km | 300 |
| 16 | Perú | 450 km | 290 |

## 🌋 ¿Qué países tienen más islas?

- Tipo: por país · cantidad de islas
- Fuente: Oficinas estadísticas de Suecia, Noruega, Finlandia y Canadá; recuento de Japón (2023); los criterios de conteo varían

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Suecia | 267.570 | 1000 |
| 2 | Noruega | 239.057 | 945 |
| 3 | Finlandia | 178.947 | 818 |
| 4 | Canadá | 52.455 | 443 |
| 5 | Estados Unidos | 18.617 | 264 |
| 6 | Indonesia | 17.504 | 256 |
| 7 | Japón | 14.125 | 230 |
| 8 | Australia | 8.222 | 175 |
| 9 | Filipinas | 7.641 | 169 |
| 10 | Reino Unido | 6.289 | 153 |
| 11 | Grecia | 6.000 | 150 |
| 12 | Corea del Sur | 3.300 | 111 |
| 13 | Estonia | 2.222 | 91 |
| 14 | Dinamarca | 1.419 | 73 |
| 15 | Croacia | 1.246 | 68 |
| 16 | Malasia | 878 | 57 |
| 17 | Italia | 800 | 55 |
| 18 | Bahamas | 700 | 51 |

## 🌋 ¿Dónde hay más géiseres?

- Tipo: por zonas · géiseres activos
- Fuente: Glennon y Pfaff (2003), catálogo mundial de géiseres; Servicio de Parques Nacionales de EE. UU.

| # | Zona | Radio | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Yellowstone (EE. UU.) | 150 km | 1000 |
| 2 | Valle de los Géiseres (Kamchatka) | 150 km | 400 |
| 3 | El Tatio (Chile) | 150 km | 350 |
| 4 | Taupō (Nueva Zelanda) | 150 km | 250 |
| 5 | Islandia | 150 km | 120 |

## 🌋 ¿Qué países tienen más lagos?

- Tipo: por país · lagos de más de 0,1 km²
- Fuente: HydroLAKES (Messager et al., Nature Communications 2016)

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Canadá | 879.800 | 1000 |
| 2 | Rusia | 201.200 | 478 |
| 3 | Estados Unidos | 102.500 | 341 |
| 4 | China | 23.800 | 164 |
| 5 | Suecia | 22.600 | 160 |
| 6 | Brasil | 20.900 | 154 |
| 7 | Noruega | 20.000 | 151 |
| 8 | Argentina | 13.600 | 124 |
| 9 | Kazajistán | 12.400 | 119 |

## 💻 ¿Dónde se genera más basura electrónica por persona?

- Tipo: por país · kg por persona por año (2022) · por persona
- Fuente: Global E-waste Monitor 2024 (UNITAR/UIT), datos 2022; Francia, Islandia, Dinamarca, Países Bajos y Bélgica figuran como «más de 21 kg»

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Noruega | 26,8 | 1000 |
| 2 | Reino Unido | 24,5 | 956 |
| 3 | Suiza | 23,4 | 934 |
| 4 | Australia | 22,4 | 914 |
| 5 | Francia | 22 | 906 |
| 6 | Islandia | 22 | 906 |
| 7 | Dinamarca | 22 | 906 |
| 8 | Países Bajos | 22 | 906 |
| 9 | Bélgica | 22 | 906 |
| 10 | Estados Unidos | 21,3 | 892 |
| 11 | Japón | 21,2 | 889 |
| 12 | China | 8,5 | 563 |
| 13 | India | 2,9 | 329 |

## 💻 ¿Dónde es más rápido el internet fijo?

- Tipo: por país · velocidad mediana de bajada, Mbps (marzo de 2026)
- Fuente: Ookla, Speedtest Global Index (marzo de 2026)

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Singapur | 425 | 1000 |
| 2 | Emiratos Árabes Unidos | 385 | 952 |
| 3 | Hong Kong | 352 | 910 |
| 4 | Francia | 352 | 910 |
| 5 | Islandia | 347 | 904 |
| 6 | Chile | 335 | 888 |
| 7 | Macao | 318 | 865 |
| 8 | Estados Unidos | 310 | 854 |
| 9 | Suiza | 293 | 830 |
| 10 | Dinamarca | 292 | 829 |
| 11 | Rumania | 283 | 816 |
| 12 | Vietnam | 282 | 815 |
| 13 | Israel | 281 | 813 |
| 14 | Tailandia | 280 | 812 |
| 15 | España | 278 | 809 |
| 16 | Canadá | 278 | 809 |
| 17 | Taiwán | 271 | 799 |
| 18 | Corea del Sur | 258 | 779 |
| 19 | Japón | 255 | 775 |
| 20 | Países Bajos | 238 | 748 |
| 21 | Polonia | 223 | 724 |
| 22 | Suecia | 213 | 708 |
| 23 | China | 207 | 698 |
| 24 | Noruega | 177 | 645 |
| 25 | Reino Unido | 172 | 636 |
| 26 | Australia | 154 | 602 |
| 27 | Bélgica | 141 | 576 |
| 28 | Italia | 117 | 525 |
| 29 | Austria | 114 | 518 |
| 30 | Alemania | 104 | 495 |

## 💻 ¿Dónde pasa más tiempo en TikTok cada usuario?

- Tipo: por país · horas por mes por usuario adulto (app de Android, noviembre de 2024) · por persona
- Fuente: DataReportal / Kepios con datos de data.ai, Digital 2025 (algunos países, vía fuentes secundarias)

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Finlandia | 54,6 | 1000 |
| 2 | Bulgaria | 46,2 | 920 |
| 3 | Croacia | 45,6 | 914 |
| 4 | Chile | 45,5 | 913 |
| 5 | México | 45,4 | 912 |
| 6 | Indonesia | 44,9 | 907 |
| 7 | Estados Unidos | 43,9 | 897 |
| 8 | Reino Unido | 42 | 877 |
| 9 | Turquía | 26,4 | 695 |
| 10 | Corea del Sur | 19,9 | 604 |

## 🎭 ¿Dónde hay más bicicletas por habitante?

- Tipo: por país · bicicletas por habitante · por persona
- Fuente: KiM (Países Bajos, 2018), ZIV (Alemania, 2023), relevamientos nacionales de Dinamarca, Suecia, Finlandia y Japón (años distintos)

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Países Bajos | 1,3 | 1000 |
| 2 | Alemania | 0,99 | 873 |
| 3 | Dinamarca | 0,81 | 789 |
| 4 | Suecia | 0,67 | 718 |
| 5 | Finlandia | 0,63 | 696 |
| 6 | Japón | 0,57 | 662 |

## 🎭 ¿Qué país produce más películas por año?

- Tipo: por país · largometrajes producidos por año
- Fuente: OMPI / Omdia (2024); Nigeria: Oficina Nacional de Estadística (2.599 películas en 2020, la mayoría directo a video o streaming)

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | India | 2.605 | 1000 |
| 2 | Nigeria | 2.599 | 999 |
| 3 | Japón | 685 | 513 |
| 4 | China | 612 | 485 |
| 5 | Estados Unidos | 544 | 457 |
| 6 | Italia | 350 | 367 |

## 🎭 ¿Dónde se publican más libros por habitante?

- Tipo: por país · títulos nuevos por millón de habitantes (2015) · por persona
- Fuente: Asociación Internacional de Editores (IPA), 2015

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Reino Unido | 2.710 | 1000 |
| 2 | Islandia | 2.628 | 985 |
| 3 | Dinamarca | 2.326 | 926 |
| 4 | Francia | 1.643 | 779 |
| 5 | España | 1.552 | 757 |
| 6 | Suiza | 1.482 | 740 |
| 7 | Países Bajos | 1.405 | 720 |
| 8 | Noruega | 1.268 | 684 |
| 9 | Alemania | 1.084 | 632 |
| 10 | Italia | 1.078 | 631 |
| 11 | Estados Unidos | 1.043 | 620 |
| 12 | China | 335 | 352 |

## 🎭 ¿Dónde hay más gente con perro?

- Tipo: por país · % de la población que vive con un perro (2016) · por persona
- Fuente: GfK, encuesta mundial de mascotas 2016 (22 países, población online); solo se publicaron los países destacados

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Argentina | 66 | 1000 |
| 2 | México | 64 | 985 |
| 3 | Brasil | 58 | 937 |
| 4 | Estados Unidos | 50 | 870 |
| 5 | Hong Kong | 14 | 461 |

## 🎭 ¿Dónde se trabajan más horas por año?

- Tipo: por país · horas trabajadas por año por trabajador (países de la OCDE y asociados) · por persona · piso 1.300
- Fuente: OCDE, horas efectivamente trabajadas por trabajador (último dato: 2025 en casi todos; Rusia 2020, Colombia y Turquía 2015)

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | México | 2.205 | 1000 |
| 2 | Colombia | 2.194 | 994 |
| 3 | Costa Rica | 2.183 | 988 |
| 4 | Croacia | 1.946 | 845 |
| 5 | Chile | 1.912 | 822 |
| 6 | Grecia | 1.874 | 796 |
| 7 | Rusia | 1.874 | 796 |
| 8 | Israel | 1.870 | 794 |
| 9 | Chipre | 1.851 | 780 |
| 10 | Malta | 1.844 | 775 |
| 11 | Rumania | 1.836 | 770 |
| 12 | Corea del Sur | 1.833 | 767 |
| 13 | República Checa | 1.824 | 761 |
| 14 | Turquía | 1.811 | 751 |
| 15 | Estados Unidos | 1.800 | 743 |
| 16 | Polonia | 1.776 | 725 |
| 17 | Portugal | 1.764 | 716 |
| 18 | Nueva Zelanda | 1.723 | 684 |
| 19 | Italia | 1.716 | 678 |
| 20 | Canadá | 1.687 | 654 |
| 21 | Lituania | 1.673 | 642 |
| 22 | Hungría | 1.671 | 640 |
| 23 | Bulgaria | 1.641 | 614 |
| 24 | Irlanda | 1.639 | 612 |
| 25 | Australia | 1.633 | 607 |
| 26 | España | 1.633 | 607 |
| 27 | Eslovaquia | 1.619 | 594 |
| 28 | Estonia | 1.610 | 585 |
| 29 | Eslovenia | 1.599 | 575 |
| 30 | Japón | 1.598 | 574 |
| 31 | Letonia | 1.588 | 564 |
| 32 | Bélgica | 1.586 | 562 |
| 33 | Reino Unido | 1.533 | 507 |
| 34 | Suiza | 1.512 | 484 |
| 35 | Francia | 1.498 | 468 |
| 36 | Finlandia | 1.492 | 461 |
| 37 | Luxemburgo | 1.459 | 419 |
| 38 | Austria | 1.442 | 396 |
| 39 | Países Bajos | 1.436 | 388 |
| 40 | Islandia | 1.421 | 366 |
| 41 | Suecia | 1.421 | 366 |
| 42 | Noruega | 1.386 | 308 |
| 43 | Dinamarca | 1.369 | 276 |
| 44 | Alemania | 1.332 | 188 |

## 🎭 ¿Dónde trabaja más gente en la economía informal?

- Tipo: por país · % del empleo total que es informal · por persona
- Fuente: OIT, indicador ODS 8.3.1 (proporción de empleo informal), vía Our World in Data; último dato de cada país desde 2015

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Níger | 98,49 | 1000 |
| 2 | Chad | 96,92 | 992 |
| 3 | Benín | 96,35 | 989 |
| 4 | R. D. del Congo | 96,3 | 989 |
| 5 | Madagascar | 96,08 | 988 |
| 6 | Mozambique | 95,51 | 985 |
| 7 | Angola | 95,28 | 984 |
| 8 | Guinea-Bisáu | 94,77 | 981 |
| 9 | Uganda | 94,48 | 979 |
| 10 | Malí | 94,42 | 979 |
| 11 | Sudán | 94,22 | 978 |
| 12 | Burkina Faso | 93,75 | 976 |
| 13 | Nigeria | 93,14 | 972 |
| 14 | Sierra Leona | 93,11 | 972 |
| 15 | Malaui | 92,65 | 970 |
| 16 | Togo | 92,34 | 968 |
| 17 | Costa de Marfil | 92,12 | 967 |
| 18 | Tanzania | 90,78 | 960 |
| 19 | Laos | 90,49 | 959 |
| 20 | Camboya | 89,39 | 953 |
| 21 | Liberia | 89,35 | 952 |
| 22 | Mauritania | 89,31 | 952 |
| 23 | Senegal | 89,21 | 952 |
| 24 | Lesoto | 89,13 | 951 |
| 25 | Comoras | 88,81 | 950 |
| 26 | Pakistán | 88,69 | 949 |
| 27 | India | 88,13 | 946 |
| 28 | Kenia | 86,49 | 937 |
| 29 | Afganistán | 86,13 | 935 |
| 30 | Zimbabue | 85 | 929 |
| 31 | Ruanda | 84,27 | 925 |
| 32 | Bangladés | 84,04 | 924 |
| 33 | Bolivia | 83,88 | 923 |
| 34 | Gambia | 83,88 | 923 |
| 35 | Zambia | 82,73 | 917 |
| 36 | Honduras | 82,61 | 916 |
| 37 | Somalia | 81,93 | 912 |
| 38 | Nepal | 81,52 | 910 |
| 39 | Indonesia | 80,98 | 907 |
| 40 | Birmania | 80,71 | 905 |
| 41 | Timor Oriental | 80,57 | 904 |
| 42 | Ghana | 78,05 | 890 |
| 43 | Etiopía | 77,65 | 888 |
| 44 | Armenia | 76,14 | 879 |
| 45 | Guatemala | 75,93 | 878 |
| 46 | Botsuana | 75,58 | 876 |
| 47 | Vanuatu | 72,36 | 857 |
| 48 | Perú | 70,46 | 846 |
| 49 | Egipto | 68,61 | 835 |
| 50 | Ecuador | 68,45 | 834 |
| 51 | Irak | 67,64 | 829 |
| 52 | Sri Lanka | 67,57 | 828 |
| 53 | Vietnam | 67,03 | 825 |
| 54 | Paraguay | 64,46 | 809 |
| 55 | El Salvador | 63,95 | 806 |
| 56 | Tayikistán | 63,63 | 804 |
| 57 | Tailandia | 63,17 | 801 |
| 58 | Barbados | 61,78 | 792 |
| 59 | Kiribati | 61,52 | 790 |
| 60 | Cabo Verde | 60,59 | 784 |
| 61 | Tonga | 59,21 | 775 |
| 62 | Panamá | 58,69 | 772 |
| 63 | Venezuela | 58,31 | 769 |
| 64 | Kirguistán | 57,55 | 764 |
| 65 | México | 56,41 | 757 |
| 66 | Colombia | 56,01 | 754 |
| 67 | Namibia | 55,64 | 752 |
| 68 | Líbano | 55,45 | 750 |
| 69 | Jordania | 55,12 | 748 |
| 70 | República Dominicana | 54,7 | 745 |
| 71 | Jamaica | 54,64 | 745 |
| 72 | Suazilandia | 53,3 | 736 |
| 73 | Moldavia | 52,22 | 728 |
| 74 | Argentina | 51,58 | 724 |
| 75 | Samoa | 51,51 | 723 |
| 76 | Georgia | 51,46 | 723 |
| 77 | Guyana | 50,97 | 719 |
| 78 | Surinam | 50,94 | 719 |
| 79 | Palestina | 48,8 | 704 |
| 80 | Granada | 48,05 | 698 |
| 81 | Nauru | 47,94 | 698 |
| 82 | Yibuti | 47,62 | 695 |
| 83 | Maldivas | 47,33 | 693 |
| 84 | Fiyi | 45,7 | 681 |
| 85 | Islas Cook | 40,18 | 639 |
| 86 | Túnez | 36,9 | 612 |
| 87 | Costa Rica | 36,11 | 606 |
| 88 | Wallis y Futuna | 35,99 | 604 |
| 89 | Brasil | 35,61 | 601 |
| 90 | Sudáfrica | 34,81 | 595 |
| 91 | Islas Marshall | 32,58 | 575 |
| 92 | Corea del Sur | 29,12 | 544 |
| 93 | Uruguay | 28,54 | 538 |
| 94 | Santa Lucía | 28,26 | 536 |
| 95 | Turquía | 27,71 | 530 |
| 96 | Mongolia | 27,15 | 525 |
| 97 | Chile | 26,37 | 517 |
| 98 | Mauricio | 23,45 | 488 |
| 99 | Brunéi | 21,39 | 466 |
| 100 | Tuvalu | 20,09 | 452 |
| 101 | Rusia | 19,33 | 443 |
| 102 | Bahamas | 18,25 | 430 |
| 103 | Serbia | 17,81 | 425 |
| 104 | Bosnia y Herzegovina | 16,57 | 410 |
| 105 | Seychelles | 14,22 | 380 |
| 106 | Antigua y Barbuda | 12,76 | 360 |
| 107 | Macedonia del Norte | 11,09 | 336 |
| 108 | Polonia | 8,62 | 296 |
| 109 | Palaos | 7,27 | 272 |
| 110 | Reino Unido | 6,51 | 257 |
| 111 | Portugal | 4,73 | 219 |
| 112 | Eslovaquia | 4,37 | 211 |
| 113 | Grecia | 3,58 | 191 |
| 114 | Italia | 3,42 | 186 |
| 115 | Lituania | 3,2 | 180 |
| 116 | Francia | 3,15 | 179 |
| 117 | Suecia | 2,83 | 170 |
| 118 | Dinamarca | 2,82 | 169 |
| 119 | Países Bajos | 2,63 | 163 |
| 120 | Alemania | 2,49 | 159 |
| 121 | Estonia | 2,4 | 156 |
| 122 | República Checa | 2,26 | 151 |
| 123 | Rumania | 2,21 | 150 |
| 124 | España | 2,2 | 149 |
| 125 | Finlandia | 2,19 | 149 |
| 126 | Letonia | 2,17 | 148 |
| 127 | Islandia | 1,97 | 141 |
| 128 | Luxemburgo | 1,93 | 140 |
| 129 | Irlanda | 1,9 | 139 |
| 130 | Chipre | 1,68 | 131 |
| 131 | Suiza | 1,48 | 123 |
| 132 | Noruega | 1,43 | 120 |
| 133 | Bélgica | 1,37 | 118 |
| 134 | Austria | 1,32 | 116 |
| 135 | Hungría | 1,31 | 115 |
| 136 | Bulgaria | 1,2 | 110 |
| 137 | Croacia | 1,17 | 109 |
| 138 | Eslovenia | 0,7 | 84 |
| 139 | Malta | 0,63 | 80 |

## 🎭 ¿Dónde hay más médicos por habitante?

- Tipo: por país · médicos cada 1.000 habitantes · por persona
- Fuente: OMS / Banco Mundial (indicador SH.MED.PHYS.ZS), vía Our World in Data; último dato de cada país desde 2015

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Cuba | 9,54 | 1000 |
| 2 | Mónaco | 8,61 | 950 |
| 3 | Seychelles | 6,6 | 832 |
| 4 | Grecia | 6,58 | 830 |
| 5 | Portugal | 5,85 | 783 |
| 6 | Georgia | 5,64 | 769 |
| 7 | Austria | 5,51 | 760 |
| 8 | Argentina | 5,11 | 732 |
| 9 | Rusia | 5,11 | 732 |
| 10 | Andorra | 5,07 | 729 |
| 11 | Noruega | 4,97 | 722 |
| 12 | Bielorrusia | 4,72 | 703 |
| 13 | Uruguay | 4,67 | 700 |
| 14 | San Marino | 4,63 | 697 |
| 15 | Alemania | 4,53 | 689 |
| 16 | Malta | 4,51 | 688 |
| 17 | Dinamarca | 4,5 | 687 |
| 18 | Suiza | 4,48 | 685 |
| 19 | Lituania | 4,47 | 685 |
| 20 | Suecia | 4,41 | 680 |
| 21 | Islandia | 4,37 | 677 |
| 22 | República Checa | 4,35 | 675 |
| 23 | Bulgaria | 4,33 | 674 |
| 24 | España | 4,29 | 671 |
| 25 | Santa Lucía | 4,23 | 666 |
| 26 | Italia | 4,19 | 663 |
| 27 | Trinidad y Tobago | 4,16 | 660 |
| 28 | Mongolia | 4,13 | 658 |
| 29 | Australia | 4,09 | 655 |
| 30 | Polonia | 4,03 | 650 |
| 31 | Moldavia | 4,02 | 649 |
| 32 | Croacia | 3,91 | 640 |
| 33 | Paraguay | 3,89 | 639 |
| 34 | Irlanda | 3,88 | 638 |
| 35 | Países Bajos | 3,88 | 638 |
| 36 | Israel | 3,8 | 631 |
| 37 | Kazajistán | 3,75 | 627 |
| 38 | Eslovaquia | 3,7 | 623 |
| 39 | Estados Unidos | 3,68 | 621 |
| 40 | Corea del Norte | 3,63 | 617 |
| 41 | Rumania | 3,62 | 616 |
| 42 | Finlandia | 3,61 | 615 |
| 43 | Nueva Zelanda | 3,61 | 615 |
| 44 | Bélgica | 3,57 | 612 |
| 45 | Chipre | 3,56 | 611 |
| 46 | Ucrania | 3,53 | 608 |
| 47 | Estonia | 3,47 | 603 |
| 48 | Hungría | 3,46 | 602 |
| 49 | Arabia Saudita | 3,41 | 598 |
| 50 | Letonia | 3,4 | 597 |
| 51 | Eslovenia | 3,37 | 594 |
| 52 | Armenia | 3,36 | 593 |
| 53 | Chile | 3,33 | 591 |
| 54 | Reino Unido | 3,3 | 588 |
| 55 | Francia | 3,28 | 586 |
| 56 | Azerbaiyán | 3,19 | 578 |
| 57 | China | 3,11 | 571 |
| 58 | Serbia | 3,1 | 570 |
| 59 | San Cristóbal y Nieves | 3,08 | 568 |
| 60 | Catar | 3,02 | 563 |
| 61 | Emiratos Árabes Unidos | 2,99 | 560 |
| 62 | Luxemburgo | 2,98 | 559 |
| 63 | Barbados | 2,96 | 557 |
| 64 | Macedonia del Norte | 2,94 | 555 |
| 65 | Antigua y Barbuda | 2,92 | 553 |
| 66 | Jordania | 2,85 | 547 |
| 67 | Singapur | 2,83 | 545 |
| 68 | Canadá | 2,82 | 544 |
| 69 | Uzbekistán | 2,81 | 543 |
| 70 | Montenegro | 2,78 | 540 |
| 71 | Costa Rica | 2,69 | 531 |
| 72 | Líbano | 2,68 | 530 |
| 73 | Japón | 2,65 | 527 |
| 74 | Corea del Sur | 2,61 | 523 |
| 75 | México | 2,59 | 521 |
| 76 | Bosnia y Herzegovina | 2,58 | 520 |
| 77 | Colombia | 2,54 | 516 |
| 78 | República Dominicana | 2,43 | 505 |
| 79 | Brasil | 2,36 | 497 |
| 80 | Malasia | 2,34 | 495 |
| 81 | Ecuador | 2,31 | 492 |
| 82 | Kuwait | 2,27 | 488 |
| 83 | Turquía | 2,24 | 485 |
| 84 | Maldivas | 2,23 | 483 |
| 85 | Palestina | 2,17 | 477 |
| 86 | Libia | 2,04 | 462 |
| 87 | Omán | 1,99 | 457 |
| 88 | Turkmenistán | 1,93 | 450 |
| 89 | Bahamas | 1,9 | 446 |
| 90 | Brunéi | 1,89 | 445 |
| 91 | Albania | 1,88 | 444 |
| 92 | Tayikistán | 1,87 | 443 |
| 93 | Irán | 1,81 | 436 |
| 94 | Palaos | 1,81 | 436 |
| 95 | Perú | 1,69 | 421 |
| 96 | Argelia | 1,66 | 417 |
| 97 | Venezuela | 1,66 | 417 |
| 98 | El Salvador | 1,62 | 412 |
| 99 | Panamá | 1,62 | 412 |
| 100 | Kirguistán | 1,57 | 406 |
| 101 | Siria | 1,52 | 399 |
| 102 | Mauricio | 1,44 | 389 |
| 103 | Guyana | 1,39 | 382 |
| 104 | Granada | 1,38 | 380 |
| 105 | Surinam | 1,35 | 376 |
| 106 | Tuvalu | 1,35 | 376 |
| 107 | Túnez | 1,31 | 371 |
| 108 | Bolivia | 1,28 | 366 |
| 109 | Guatemala | 1,28 | 366 |
| 110 | Nauru | 1,27 | 365 |
| 111 | Dominica | 1,16 | 349 |
| 112 | Pakistán | 1,16 | 349 |
| 113 | Sri Lanka | 1,14 | 346 |
| 114 | Vietnam | 1,11 | 341 |
| 115 | Belice | 1,09 | 338 |
| 116 | Irak | 1,02 | 327 |
| 117 | Nepal | 1,01 | 325 |
| 118 | Tonga | 1,01 | 325 |
| 119 | Estados Federados de Micronesia | 0,97 | 319 |
| 120 | Fiyi | 0,81 | 291 |
| 121 | Filipinas | 0,79 | 288 |
| 122 | Sudáfrica | 0,79 | 288 |
| 123 | Birmania | 0,76 | 282 |
| 124 | Timor Oriental | 0,75 | 280 |
| 125 | Baréin | 0,74 | 279 |
| 126 | Marruecos | 0,74 | 279 |
| 127 | Cabo Verde | 0,73 | 277 |
| 128 | Bangladés | 0,72 | 275 |
| 129 | India | 0,72 | 275 |
| 130 | Nicaragua | 0,68 | 267 |
| 131 | Egipto | 0,67 | 265 |
| 132 | Suazilandia | 0,56 | 242 |
| 133 | Samoa | 0,56 | 242 |
| 134 | Bután | 0,55 | 240 |
| 135 | Namibia | 0,55 | 240 |
| 136 | Tailandia | 0,54 | 238 |
| 137 | Gabón | 0,52 | 233 |
| 138 | Indonesia | 0,52 | 233 |
| 139 | Honduras | 0,49 | 227 |
| 140 | Jamaica | 0,46 | 220 |
| 141 | Santo Tomé y Príncipe | 0,46 | 220 |
| 142 | Comoras | 0,42 | 210 |
| 143 | Botsuana | 0,38 | 200 |
| 144 | Nigeria | 0,38 | 200 |
| 145 | Laos | 0,33 | 186 |
| 146 | Afganistán | 0,32 | 183 |
| 147 | Zambia | 0,32 | 183 |
| 148 | Haití | 0,29 | 174 |
| 149 | Kenia | 0,29 | 174 |
| 150 | Ghana | 0,27 | 168 |
| 151 | Mauritania | 0,26 | 165 |
| 152 | Guinea-Bisáu | 0,25 | 162 |
| 153 | Sudán | 0,25 | 162 |
| 154 | Angola | 0,24 | 159 |
| 155 | Islas Salomón | 0,24 | 159 |
| 156 | Lesoto | 0,23 | 155 |
| 157 | Benín | 0,22 | 152 |
| 158 | Camboya | 0,21 | 148 |
| 159 | R. D. del Congo | 0,21 | 148 |
| 160 | Yibuti | 0,21 | 148 |
| 161 | Guinea | 0,21 | 148 |
| 162 | Malí | 0,19 | 141 |
| 163 | Uganda | 0,19 | 141 |
| 164 | Liberia | 0,18 | 137 |
| 165 | República del Congo | 0,17 | 133 |
| 166 | Costa de Marfil | 0,17 | 133 |
| 167 | Madagascar | 0,17 | 133 |
| 168 | Mozambique | 0,17 | 133 |
| 169 | Vanuatu | 0,16 | 130 |
| 170 | Burkina Faso | 0,15 | 125 |
| 171 | Guinea Ecuatorial | 0,15 | 125 |
| 172 | Camerún | 0,14 | 121 |
| 173 | Etiopía | 0,14 | 121 |
| 174 | Zimbabue | 0,14 | 121 |
| 175 | Sierra Leona | 0,13 | 117 |
| 176 | Tanzania | 0,13 | 117 |
| 177 | Senegal | 0,11 | 107 |
| 178 | Yemen | 0,1 | 102 |
| 179 | Chad | 0,09 | 97 |
| 180 | Eritrea | 0,09 | 97 |
| 181 | Gambia | 0,09 | 97 |
| 182 | Ruanda | 0,09 | 97 |
| 183 | Burundi | 0,08 | 92 |
| 184 | Togo | 0,08 | 92 |
| 185 | República Centroafricana | 0,07 | 86 |
| 186 | Papúa Nueva Guinea | 0,06 | 79 |
| 187 | Malaui | 0,05 | 72 |
| 188 | Níger | 0,04 | 65 |
| 189 | Sudán del Sur | 0,04 | 65 |
