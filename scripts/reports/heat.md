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

## 🐾 ¿Dónde hay más especies de aves?

- Tipo: por país · especies de aves registradas
- Fuente: Avibase y comités nacionales (listas de aves por país de Wikipedia, 2022-2025)

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Colombia | 1.915 | 1000 |
| 2 | Perú | 1.897 | 995 |
| 3 | Brasil | 1.867 | 987 |
| 4 | Indonesia | 1.809 | 972 |
| 5 | Ecuador | 1.682 | 937 |
| 6 | China | 1.431 | 864 |
| 7 | Venezuela | 1.414 | 859 |
| 8 | Bolivia | 1.409 | 858 |
| 9 | India | 1.396 | 854 |
| 10 | R. D. del Congo | 1.188 | 788 |
| 11 | Tanzania | 1.160 | 778 |
| 12 | Birmania | 1.150 | 775 |
| 13 | México | 1.136 | 770 |
| 14 | Estados Unidos | 1.125 | 766 |
| 15 | Uganda | 1.088 | 754 |
| 16 | Argentina | 1.052 | 741 |
| 17 | Panamá | 1.020 | 730 |
| 18 | Australia | 980 | 715 |
| 19 | Costa Rica | 948 | 704 |
| 20 | Papúa Nueva Guinea | 897 | 684 |
| 21 | Sudáfrica | 879 | 678 |
| 22 | Rusia | 810 | 650 |
| 23 | Madagascar | 311 | 403 |

## 🐾 ¿Dónde hay más vacas por habitante?

- Tipo: por país · cabezas de ganado vacuno por habitante · por persona
- Fuente: FAOSTAT (existencias de ganado, 2023) y población de la ONU, vía Our World in Data

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Uruguay | 3,51 | 1000 |
| 2 | Chad | 1,95 | 745 |
| 3 | Paraguay | 1,92 | 740 |
| 4 | Nueva Zelanda | 1,84 | 724 |
| 5 | Mongolia | 1,56 | 667 |
| 6 | Irlanda | 1,26 | 599 |
| 7 | Sudán del Sur | 1,23 | 592 |
| 8 | Argentina | 1,19 | 582 |
| 9 | Australia | 1,13 | 567 |
| 10 | Brasil | 1,13 | 567 |
| 11 | Namibia | 1,02 | 539 |
| 12 | República Centroafricana | 0,93 | 515 |
| 13 | Bolivia | 0,91 | 509 |
| 14 | Nicaragua | 0,82 | 483 |
| 15 | Níger | 0,73 | 456 |
| 16 | Guinea | 0,68 | 440 |
| 17 | Eritrea | 0,62 | 420 |
| 18 | Sudán | 0,61 | 417 |
| 19 | Malí | 0,57 | 403 |
| 20 | Tanzania | 0,57 | 403 |
| 21 | Venezuela | 0,57 | 403 |
| 22 | Colombia | 0,56 | 399 |
| 23 | Etiopía | 0,54 | 392 |
| 24 | Suazilandia | 0,5 | 377 |
| 25 | Bielorrusia | 0,46 | 362 |
| 26 | Burkina Faso | 0,44 | 354 |
| 27 | Botsuana | 0,4 | 338 |
| 28 | Kenia | 0,4 | 338 |
| 29 | Uzbekistán | 0,4 | 338 |
| 30 | Mauritania | 0,39 | 333 |
| 31 | Turkmenistán | 0,35 | 316 |
| 32 | Zimbabue | 0,35 | 316 |
| 33 | Guinea-Bisáu | 0,34 | 311 |
| 34 | Panamá | 0,34 | 311 |
| 35 | Bután | 0,33 | 307 |
| 36 | Kazajistán | 0,33 | 307 |
| 37 | Laos | 0,33 | 307 |
| 38 | Costa Rica | 0,3 | 292 |
| 39 | Cuba | 0,3 | 292 |
| 40 | Uganda | 0,3 | 292 |
| 41 | Canadá | 0,29 | 287 |
| 42 | Lesoto | 0,29 | 287 |
| 43 | Luxemburgo | 0,28 | 282 |
| 44 | México | 0,28 | 282 |
| 45 | Vanuatu | 0,28 | 282 |
| 46 | Yibuti | 0,27 | 277 |
| 47 | República Dominicana | 0,27 | 277 |
| 48 | Honduras | 0,27 | 277 |
| 49 | Nueva Caledonia | 0,27 | 277 |
| 50 | Somalia | 0,26 | 272 |
| 51 | Tayikistán | 0,26 | 272 |
| 52 | Estados Unidos | 0,26 | 272 |
| 53 | Francia | 0,25 | 267 |
| 54 | Kirguistán | 0,25 | 267 |
| 55 | Zambia | 0,25 | 267 |
| 56 | Belice | 0,24 | 261 |
| 57 | Dinamarca | 0,24 | 261 |
| 58 | Guatemala | 0,24 | 261 |
| 59 | Madagascar | 0,24 | 261 |
| 60 | Azerbaiyán | 0,23 | 256 |
| 61 | Georgia | 0,22 | 250 |
| 62 | Lituania | 0,22 | 250 |
| 63 | Pakistán | 0,22 | 250 |
| 64 | Eslovenia | 0,22 | 250 |
| 65 | Camerún | 0,21 | 245 |
| 66 | Dominica | 0,21 | 245 |
| 67 | Ecuador | 0,21 | 245 |
| 68 | Países Bajos | 0,21 | 245 |
| 69 | Senegal | 0,21 | 245 |
| 70 | Austria | 0,2 | 239 |
| 71 | Islandia | 0,2 | 239 |
| 72 | Letonia | 0,2 | 239 |
| 73 | Birmania | 0,2 | 239 |
| 74 | Bélgica | 0,19 | 233 |
| 75 | Sudáfrica | 0,19 | 233 |
| 76 | Turquía | 0,19 | 233 |
| 77 | Benín | 0,18 | 226 |
| 78 | Estonia | 0,18 | 226 |
| 79 | Samoa | 0,18 | 226 |
| 80 | Armenia | 0,17 | 220 |
| 81 | Timor Oriental | 0,17 | 220 |
| 82 | Perú | 0,17 | 220 |
| 83 | Suiza | 0,17 | 220 |
| 84 | Camboya | 0,16 | 214 |
| 85 | Estados Federados de Micronesia | 0,16 | 214 |
| 86 | Nepal | 0,16 | 214 |
| 87 | Noruega | 0,16 | 214 |
| 88 | Polonia | 0,16 | 214 |
| 89 | Chile | 0,15 | 207 |
| 90 | Portugal | 0,15 | 207 |
| 91 | Angola | 0,14 | 200 |
| 92 | Bangladés | 0,14 | 200 |
| 93 | Finlandia | 0,14 | 200 |
| 94 | India | 0,14 | 200 |
| 95 | Reino Unido | 0,14 | 200 |
| 96 | Afganistán | 0,13 | 192 |
| 97 | República Checa | 0,13 | 192 |
| 98 | Alemania | 0,13 | 192 |
| 99 | Haití | 0,13 | 192 |
| 100 | España | 0,13 | 192 |
| 101 | Suecia | 0,13 | 192 |
| 102 | El Salvador | 0,12 | 185 |
| 103 | Guyana | 0,12 | 185 |
| 104 | Rusia | 0,12 | 185 |
| 105 | Tonga | 0,12 | 185 |
| 106 | Croacia | 0,11 | 177 |
| 107 | Gambia | 0,11 | 177 |
| 108 | Montenegro | 0,11 | 177 |
| 109 | Serbia | 0,11 | 177 |
| 110 | Bosnia y Herzegovina | 0,1 | 169 |
| 111 | Italia | 0,1 | 169 |
| 112 | Malaui | 0,1 | 169 |
| 113 | Ruanda | 0,1 | 169 |
| 114 | Albania | 0,09 | 160 |
| 115 | Burundi | 0,09 | 160 |
| 116 | Hungría | 0,09 | 160 |
| 117 | Nigeria | 0,09 | 160 |
| 118 | Omán | 0,09 | 160 |
| 119 | Rumania | 0,09 | 160 |
| 120 | Bulgaria | 0,08 | 151 |
| 121 | Fiyi | 0,08 | 151 |
| 122 | Marruecos | 0,08 | 151 |
| 123 | Macedonia del Norte | 0,08 | 151 |
| 124 | Sierra Leona | 0,08 | 151 |
| 125 | Eslovaquia | 0,08 | 151 |
| 126 | Corea del Sur | 0,08 | 151 |
| 127 | Ghana | 0,07 | 141 |
| 128 | Mozambique | 0,07 | 141 |
| 129 | Puerto Rico | 0,07 | 141 |
| 130 | Cabo Verde | 0,06 | 131 |
| 131 | Comoras | 0,06 | 131 |
| 132 | Costa de Marfil | 0,06 | 131 |
| 133 | Chipre | 0,06 | 131 |
| 134 | Grecia | 0,06 | 131 |
| 135 | Indonesia | 0,06 | 131 |
| 136 | Irán | 0,06 | 131 |
| 137 | Israel | 0,06 | 131 |
| 138 | Niue | 0,06 | 131 |
| 139 | Santa Lucía | 0,06 | 131 |
| 140 | Tailandia | 0,06 | 131 |
| 141 | Togo | 0,06 | 131 |
| 142 | Ucrania | 0,06 | 131 |
| 143 | Vietnam | 0,06 | 131 |
| 144 | China | 0,05 | 119 |
| 145 | República del Congo | 0,05 | 119 |
| 146 | Granada | 0,05 | 119 |
| 147 | Irak | 0,05 | 119 |
| 148 | Jamaica | 0,05 | 119 |
| 149 | Sri Lanka | 0,05 | 119 |
| 150 | Surinam | 0,05 | 119 |
| 151 | Yemen | 0,05 | 119 |
| 152 | Argelia | 0,04 | 107 |
| 153 | Antigua y Barbuda | 0,04 | 107 |
| 154 | Barbados | 0,04 | 107 |
| 155 | San Cristóbal y Nieves | 0,04 | 107 |
| 156 | Siria | 0,04 | 107 |
| 157 | Túnez | 0,04 | 107 |
| 158 | Islas Feroe | 0,03 | 92 |
| 159 | Polinesia Francesa | 0,03 | 92 |
| 160 | Japón | 0,03 | 92 |
| 161 | Libia | 0,03 | 92 |
| 162 | Malta | 0,03 | 92 |
| 163 | Moldavia | 0,03 | 92 |
| 164 | San Vicente y las Granadinas | 0,03 | 92 |
| 165 | Islas Cook | 0,02 | 75 |
| 166 | R. D. del Congo | 0,02 | 75 |
| 167 | Egipto | 0,02 | 75 |
| 168 | Gabón | 0,02 | 75 |
| 169 | Malasia | 0,02 | 75 |
| 170 | Corea del Norte | 0,02 | 75 |
| 171 | Filipinas | 0,02 | 75 |
| 172 | Arabia Saudita | 0,02 | 75 |
| 173 | Islas Salomón | 0,02 | 75 |
| 174 | Trinidad y Tobago | 0,02 | 75 |
| 175 | Jordania | 0,01 | 53 |
| 176 | Kuwait | 0,01 | 53 |
| 177 | Líbano | 0,01 | 53 |
| 178 | Liberia | 0,01 | 53 |
| 179 | Papúa Nueva Guinea | 0,01 | 53 |
| 180 | Catar | 0,01 | 53 |
| 181 | Santo Tomé y Príncipe | 0,01 | 53 |
| 182 | Taiwán | 0,01 | 53 |
| 183 | Emiratos Árabes Unidos | 0,01 | 53 |

## 🐾 ¿Dónde hay más ovejas por habitante?

- Tipo: por país · ovejas por habitante · por persona
- Fuente: FAOSTAT (existencias de ganado, 2024), vía Our World in Data

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Mongolia | 7,05 | 1000 |
| 2 | Nueva Zelanda | 4,52 | 801 |
| 3 | Australia | 2,97 | 649 |
| 4 | Chad | 2,23 | 562 |
| 5 | Mauritania | 2,17 | 555 |
| 6 | Turkmenistán | 1,9 | 519 |
| 7 | Uruguay | 1,67 | 487 |
| 8 | Islas Feroe | 1,44 | 452 |
| 9 | Sudán del Sur | 1,2 | 413 |
| 10 | Libia | 1,02 | 380 |
| 11 | Malí | 1 | 377 |
| 12 | Kazajistán | 0,9 | 357 |
| 13 | Islandia | 0,88 | 353 |
| 14 | Lesoto | 0,82 | 341 |
| 15 | Sudán | 0,81 | 339 |
| 16 | Kirguistán | 0,78 | 333 |
| 17 | Grecia | 0,77 | 330 |
| 18 | Siria | 0,73 | 322 |
| 19 | Eritrea | 0,71 | 317 |
| 20 | Argelia | 0,69 | 313 |
| 21 | Azerbaiyán | 0,68 | 311 |
| 22 | Irlanda | 0,68 | 311 |
| 23 | Arabia Saudita | 0,66 | 306 |
| 24 | Namibia | 0,63 | 299 |
| 25 | Bolivia | 0,6 | 292 |
| 26 | Irán | 0,59 | 289 |
| 27 | Níger | 0,58 | 287 |
| 28 | Uzbekistán | 0,58 | 287 |
| 29 | Rumania | 0,55 | 279 |
| 30 | Marruecos | 0,52 | 272 |
| 31 | Túnez | 0,5 | 266 |
| 32 | Turquía | 0,5 | 266 |
| 33 | Burkina Faso | 0,49 | 264 |
| 34 | Senegal | 0,47 | 258 |
| 35 | Kenia | 0,46 | 255 |
| 36 | Reino Unido | 0,45 | 253 |
| 37 | Albania | 0,42 | 244 |
| 38 | Somalia | 0,42 | 244 |
| 39 | Yibuti | 0,4 | 238 |
| 40 | Tayikistán | 0,4 | 238 |
| 41 | Noruega | 0,38 | 232 |
| 42 | Bosnia y Herzegovina | 0,35 | 223 |
| 43 | Perú | 0,33 | 216 |
| 44 | Sudáfrica | 0,33 | 216 |
| 45 | Etiopía | 0,31 | 210 |
| 46 | Afganistán | 0,29 | 203 |
| 47 | Macedonia del Norte | 0,28 | 199 |
| 48 | España | 0,28 | 199 |
| 49 | Argentina | 0,27 | 196 |
| 50 | Chipre | 0,27 | 196 |
| 51 | Guinea | 0,27 | 196 |
| 52 | Jordania | 0,27 | 196 |
| 53 | Yemen | 0,27 | 196 |
| 54 | Catar | 0,26 | 192 |
| 55 | Serbia | 0,26 | 192 |
| 56 | Togo | 0,24 | 185 |
| 57 | Armenia | 0,23 | 181 |
| 58 | Montenegro | 0,23 | 181 |
| 59 | San Cristóbal y Nieves | 0,23 | 181 |
| 60 | Nigeria | 0,22 | 177 |
| 61 | Guinea-Bisáu | 0,21 | 173 |
| 62 | Portugal | 0,21 | 173 |
| 63 | Georgia | 0,19 | 164 |
| 64 | Emiratos Árabes Unidos | 0,19 | 164 |
| 65 | Benín | 0,18 | 160 |
| 66 | Ghana | 0,18 | 160 |
| 67 | Guyana | 0,16 | 151 |
| 68 | Bulgaria | 0,15 | 146 |
| 69 | Kuwait | 0,15 | 146 |
| 70 | Palestina | 0,15 | 146 |
| 71 | Croacia | 0,14 | 141 |
| 72 | Irak | 0,14 | 141 |
| 73 | Moldavia | 0,14 | 141 |
| 74 | Tanzania | 0,14 | 141 |
| 75 | China | 0,13 | 136 |
| 76 | Dominica | 0,13 | 136 |
| 77 | Omán | 0,13 | 136 |
| 78 | Pakistán | 0,13 | 136 |
| 79 | Rusia | 0,13 | 136 |
| 80 | Camerún | 0,12 | 130 |
| 81 | Cuba | 0,12 | 130 |
| 82 | Sierra Leona | 0,11 | 125 |
| 83 | Brasil | 0,1 | 119 |
| 84 | Francia | 0,1 | 119 |
| 85 | Chile | 0,09 | 113 |
| 86 | Gabón | 0,09 | 113 |
| 87 | Hungría | 0,09 | 113 |
| 88 | Italia | 0,09 | 113 |
| 89 | Uganda | 0,09 | 113 |
| 90 | República Centroafricana | 0,08 | 107 |
| 91 | Costa de Marfil | 0,08 | 107 |
| 92 | Granada | 0,08 | 107 |
| 93 | India | 0,08 | 107 |
| 94 | San Vicente y las Granadinas | 0,08 | 107 |
| 95 | Gambia | 0,07 | 100 |
| 96 | Líbano | 0,07 | 100 |
| 97 | México | 0,07 | 100 |
| 98 | Botsuana | 0,06 | 92 |
| 99 | Eslovenia | 0,06 | 92 |
| 100 | Antigua y Barbuda | 0,05 | 84 |
| 101 | Barbados | 0,05 | 84 |
| 102 | Burundi | 0,05 | 84 |
| 103 | Indonesia | 0,05 | 84 |
| 104 | Liberia | 0,05 | 84 |
| 105 | Paraguay | 0,05 | 84 |
| 106 | Santa Lucía | 0,05 | 84 |
| 107 | Eslovaquia | 0,05 | 84 |
| 108 | Austria | 0,04 | 75 |
| 109 | Baréin | 0,04 | 75 |
| 110 | Belice | 0,04 | 75 |
| 111 | Cabo Verde | 0,04 | 75 |
| 112 | Fiyi | 0,04 | 75 |
| 113 | Israel | 0,04 | 75 |
| 114 | Letonia | 0,04 | 75 |
| 115 | Lituania | 0,04 | 75 |
| 116 | Suiza | 0,04 | 75 |
| 117 | Zimbabue | 0,04 | 75 |
| 118 | Angola | 0,03 | 65 |
| 119 | Colombia | 0,03 | 65 |
| 120 | Comoras | 0,03 | 65 |
| 121 | Timor Oriental | 0,03 | 65 |
| 122 | Estonia | 0,03 | 65 |
| 123 | Guatemala | 0,03 | 65 |
| 124 | Haití | 0,03 | 65 |
| 125 | Madagascar | 0,03 | 65 |
| 126 | Malta | 0,03 | 65 |
| 127 | Países Bajos | 0,03 | 65 |
| 128 | Suecia | 0,03 | 65 |
| 129 | Bahamas | 0,02 | 53 |
| 130 | Bangladés | 0,02 | 53 |
| 131 | Canadá | 0,02 | 53 |
| 132 | República del Congo | 0,02 | 53 |
| 133 | República Checa | 0,02 | 53 |
| 134 | Dinamarca | 0,02 | 53 |
| 135 | República Dominicana | 0,02 | 53 |
| 136 | Ecuador | 0,02 | 53 |
| 137 | Egipto | 0,02 | 53 |
| 138 | Guinea Ecuatorial | 0,02 | 53 |
| 139 | Finlandia | 0,02 | 53 |
| 140 | Alemania | 0,02 | 53 |
| 141 | Malaui | 0,02 | 53 |
| 142 | Nepal | 0,02 | 53 |
| 143 | Ruanda | 0,02 | 53 |
| 144 | Venezuela | 0,02 | 53 |
| 145 | Zambia | 0,02 | 53 |
| 146 | Bielorrusia | 0,01 | 38 |
| 147 | Bélgica | 0,01 | 38 |
| 148 | Bután | 0,01 | 38 |
| 149 | Brunéi | 0,01 | 38 |
| 150 | R. D. del Congo | 0,01 | 38 |
| 151 | Suazilandia | 0,01 | 38 |
| 152 | Luxemburgo | 0,01 | 38 |
| 153 | Mozambique | 0,01 | 38 |
| 154 | Birmania | 0,01 | 38 |
| 155 | Nueva Caledonia | 0,01 | 38 |
| 156 | Corea del Norte | 0,01 | 38 |
| 157 | Polonia | 0,01 | 38 |
| 158 | Santo Tomé y Príncipe | 0,01 | 38 |
| 159 | Surinam | 0,01 | 38 |
| 160 | Trinidad y Tobago | 0,01 | 38 |
| 161 | Ucrania | 0,01 | 38 |
| 162 | Estados Unidos | 0,01 | 38 |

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

## 🍽️ ¿Dónde se produce más miel?

- Tipo: por país · toneladas por año (2024)
- Fuente: FAOSTAT (2024), vía Our World in Data

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | China | 444.800 | 1000 |
| 2 | India | 146.000 | 573 |
| 3 | Turquía | 95.492 | 463 |
| 4 | Etiopía | 85.960 | 440 |
| 5 | Irán | 80.249 | 425 |
| 6 | Argentina | 69.298 | 395 |
| 7 | Brasil | 67.314 | 389 |
| 8 | Rusia | 65.455 | 384 |
| 9 | Estados Unidos | 60.960 | 370 |
| 10 | México | 57.430 | 359 |
| 11 | Ucrania | 53.490 | 347 |
| 12 | Canadá | 35.460 | 282 |
| 13 | España | 33.181 | 273 |
| 14 | Tanzania | 31.902 | 268 |
| 15 | Alemania | 31.800 | 267 |
| 16 | Rumania | 31.541 | 266 |
| 17 | Corea del Sur | 31.216 | 265 |
| 18 | Vietnam | 25.463 | 239 |
| 19 | Grecia | 24.841 | 236 |
| 20 | Polonia | 24.000 | 232 |
| 21 | Angola | 23.424 | 229 |
| 22 | Italia | 21.857 | 222 |
| 23 | Uganda | 21.635 | 221 |
| 24 | Francia | 20.034 | 212 |
| 25 | Kenia | 19.462 | 209 |
| 26 | Nueva Zelanda | 17.500 | 198 |
| 27 | República Centroafricana | 16.950 | 195 |
| 28 | Uzbekistán | 16.632 | 193 |
| 29 | Serbia | 14.664 | 182 |
| 30 | Hungría | 14.000 | 177 |
| 31 | Chile | 12.225 | 166 |
| 32 | Tailandia | 11.681 | 162 |
| 33 | Uruguay | 11.608 | 162 |
| 34 | Bulgaria | 11.518 | 161 |
| 35 | Taiwán | 11.224 | 159 |
| 36 | Australia | 10.981 | 157 |
| 37 | Reino Unido | 10.089 | 151 |
| 38 | Portugal | 8.915 | 142 |
| 39 | Croacia | 8.405 | 137 |
| 40 | Marruecos | 8.000 | 134 |
| 41 | República Checa | 7.418 | 129 |
| 42 | Cuba | 7.369 | 129 |
| 43 | Colombia | 6.328 | 119 |
| 44 | Albania | 5.940 | 116 |
| 45 | Lituania | 5.884 | 115 |
| 46 | Argelia | 5.876 | 115 |
| 47 | Arabia Saudita | 5.779 | 114 |
| 48 | Ruanda | 5.677 | 113 |
| 49 | Birmania | 5.641 | 113 |
| 50 | Austria | 5.500 | 111 |
| 51 | Pakistán | 5.277 | 109 |
| 52 | Kazajistán | 4.991 | 106 |
| 53 | Tayikistán | 4.883 | 105 |
| 54 | Camerún | 4.842 | 104 |
| 55 | Azerbaiyán | 4.819 | 104 |
| 56 | Moldavia | 4.485 | 100 |
| 57 | Nepal | 4.332 | 99 |
| 58 | Madagascar | 3.995 | 95 |
| 59 | Israel | 3.800 | 92 |
| 60 | Egipto | 3.782 | 92 |
| 61 | Túnez | 3.675 | 91 |
| 62 | Senegal | 3.673 | 91 |
| 63 | Macedonia del Norte | 3.651 | 91 |
| 64 | Siria | 3.518 | 89 |
| 65 | Bosnia y Herzegovina | 3.393 | 87 |
| 66 | Suiza | 3.269 | 86 |
| 67 | Kirguistán | 3.014 | 82 |
| 68 | Yemen | 2.959 | 82 |
| 69 | Japón | 2.637 | 77 |
| 70 | Finlandia | 2.300 | 72 |
| 71 | Bielorrusia | 2.256 | 71 |
| 72 | Sierra Leona | 2.240 | 71 |
| 73 | Guatemala | 2.203 | 70 |
| 74 | Letonia | 2.193 | 70 |
| 75 | Armenia | 2.000 | 67 |
| 76 | Georgia | 1.900 | 65 |
| 77 | Paraguay | 1.899 | 65 |
| 78 | El Salvador | 1.841 | 64 |
| 79 | Malí | 1.729 | 62 |
| 80 | Nicaragua | 1.690 | 62 |
| 81 | Perú | 1.672 | 61 |
| 82 | Noruega | 1.510 | 58 |
| 83 | Dinamarca | 1.500 | 58 |
| 84 | Afganistán | 1.467 | 57 |
| 85 | Estonia | 1.313 | 54 |
| 86 | Líbano | 1.231 | 53 |
| 87 | Eslovenia | 1.094 | 50 |
| 88 | Sudáfrica | 1.084 | 49 |
| 89 | Guinea | 1.065 | 49 |
| 90 | Chad | 1.012 | 48 |
| 91 | Costa Rica | 953 | 46 |
| 92 | Turkmenistán | 933 | 46 |
| 93 | Burundi | 929 | 46 |
| 94 | Ecuador | 895 | 45 |
| 95 | Zambia | 881 | 45 |
| 96 | República Dominicana | 867 | 44 |
| 97 | Libia | 787 | 42 |
| 98 | Jamaica | 766 | 41 |
| 99 | Omán | 765 | 41 |
| 100 | Sudán | 745 | 41 |
| 101 | Bolivia | 733 | 41 |
| 102 | Chipre | 660 | 39 |
| 103 | Montenegro | 622 | 37 |
| 104 | Costa de Marfil | 619 | 37 |
| 105 | Mozambique | 600 | 37 |
| 106 | Venezuela | 595 | 37 |
| 107 | Timor Oriental | 590 | 36 |
| 108 | Palestina | 500 | 34 |
| 109 | Jordania | 418 | 31 |
| 110 | Burkina Faso | 391 | 30 |
| 111 | Fiyi | 375 | 29 |
| 112 | Haití | 298 | 26 |
| 113 | Mongolia | 283 | 25 |
| 114 | Panamá | 248 | 24 |
| 115 | Nueva Caledonia | 229 | 23 |
| 116 | Samoa | 180 | 20 |
| 117 | Guinea-Bisáu | 173 | 20 |
| 118 | Papúa Nueva Guinea | 156 | 19 |
| 119 | Puerto Rico | 142 | 18 |
| 120 | Polinesia Francesa | 122 | 17 |
| 121 | Irak | 110 | 16 |
| 122 | Trinidad y Tobago | 104 | 15 |
| 123 | Honduras | 91 | 14 |
| 124 | Guyana | 90 | 14 |
| 125 | Belice | 57 | 11 |
| 126 | Luxemburgo | 53 | 11 |
| 127 | Surinam | 41 | 10 |
| 128 | Bután | 39 | 9 |
| 129 | Tonga | 11 | 5 |
| 130 | Niue | 7 | 4 |
| 131 | Tuvalu | 5 | 3 |
| 132 | Vanuatu | 2 | 2 |
| 133 | Islas Cook | 1 | 1 |

## 🍽️ ¿Dónde se toma más leche por persona?

- Tipo: por país · kg de leche y lácteos (sin manteca) por persona por año · por persona
- Fuente: FAOSTAT, balances alimentarios (2024), vía Our World in Data

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Dinamarca | 512 | 1000 |
| 2 | Montenegro | 410,2 | 895 |
| 3 | Estonia | 337,8 | 812 |
| 4 | Países Bajos | 326,6 | 799 |
| 5 | Botsuana | 323,2 | 795 |
| 6 | Omán | 315,4 | 785 |
| 7 | Irlanda | 307,5 | 775 |
| 8 | Malta | 299,4 | 765 |
| 9 | Suiza | 295,6 | 760 |
| 10 | Turkmenistán | 287,6 | 749 |
| 11 | Lituania | 285,2 | 746 |
| 12 | Uzbekistán | 276,8 | 735 |
| 13 | Portugal | 270,1 | 726 |
| 14 | Letonia | 268,6 | 724 |
| 15 | Luxemburgo | 259,9 | 712 |
| 16 | España | 259 | 711 |
| 17 | Albania | 256,2 | 707 |
| 18 | Finlandia | 255,3 | 706 |
| 19 | El Salvador | 253,1 | 703 |
| 20 | Austria | 244,3 | 691 |
| 21 | Suecia | 242 | 688 |
| 22 | Grecia | 238,5 | 683 |
| 23 | Francia | 236,3 | 679 |
| 24 | Italia | 234,5 | 677 |
| 25 | Baréin | 231 | 672 |
| 26 | Rumania | 229 | 669 |
| 27 | Reino Unido | 225,8 | 664 |
| 28 | Estados Unidos | 225 | 663 |
| 29 | Alemania | 224,8 | 663 |
| 30 | Kirguistán | 219,3 | 654 |
| 31 | Polonia | 214,8 | 648 |
| 32 | Australia | 209,7 | 640 |
| 33 | Uruguay | 206,7 | 635 |
| 34 | Eslovenia | 206,6 | 635 |
| 35 | Armenia | 202,5 | 629 |
| 36 | Bosnia y Herzegovina | 202,1 | 628 |
| 37 | Sudán del Sur | 197,5 | 621 |
| 38 | Kazajistán | 195,6 | 618 |
| 39 | Serbia | 193,7 | 615 |
| 40 | Rusia | 193,6 | 615 |
| 41 | Noruega | 192,3 | 613 |
| 42 | Hungría | 191,4 | 611 |
| 43 | Turquía | 191,1 | 611 |
| 44 | Bulgaria | 191,1 | 611 |
| 45 | Costa Rica | 189,7 | 609 |
| 46 | Eslovaquia | 189,3 | 608 |
| 47 | Bélgica | 186,5 | 604 |
| 48 | Croacia | 185,3 | 602 |
| 49 | Georgia | 184,5 | 600 |
| 50 | Canadá | 184,3 | 600 |
| 51 | Israel | 182,6 | 597 |
| 52 | Islandia | 180,1 | 593 |
| 53 | República Checa | 178,9 | 591 |
| 54 | Macedonia del Norte | 177,1 | 588 |
| 55 | Kuwait | 172,2 | 580 |
| 56 | Azerbaiyán | 168,2 | 573 |
| 57 | Ucrania | 168,1 | 573 |
| 58 | Chipre | 166,9 | 571 |
| 59 | Brasil | 161,6 | 562 |
| 60 | Argentina | 158,5 | 556 |
| 61 | Bielorrusia | 154,8 | 550 |
| 62 | Nicaragua | 145 | 532 |
| 63 | Mauricio | 144,8 | 532 |
| 64 | Libia | 139,2 | 521 |
| 65 | Argelia | 137,2 | 518 |
| 66 | Dominica | 137 | 517 |
| 67 | Mauritania | 136,4 | 516 |
| 68 | Venezuela | 136,2 | 516 |
| 69 | Catar | 135,3 | 514 |
| 70 | Polinesia Francesa | 134,2 | 512 |
| 71 | Pakistán | 132,1 | 508 |
| 72 | Granada | 131,7 | 507 |
| 73 | México | 129,1 | 502 |
| 74 | Nauru | 126,4 | 497 |
| 75 | Nueva Caledonia | 125,4 | 495 |
| 76 | Colombia | 120,9 | 486 |
| 77 | San Vicente y las Granadinas | 118,7 | 481 |
| 78 | República Dominicana | 116,8 | 478 |
| 79 | Maldivas | 115,5 | 475 |
| 80 | Antigua y Barbuda | 115,3 | 475 |
| 81 | Tayikistán | 113,7 | 471 |
| 82 | Emiratos Árabes Unidos | 112,2 | 468 |
| 83 | Moldavia | 112,1 | 468 |
| 84 | Líbano | 109,8 | 463 |
| 85 | Túnez | 109,7 | 463 |
| 86 | Barbados | 109 | 461 |
| 87 | Cuba | 108 | 459 |
| 88 | Belice | 106 | 455 |
| 89 | Bután | 102,7 | 448 |
| 90 | Guatemala | 102 | 446 |
| 91 | Ecuador | 101,2 | 445 |
| 92 | Jamaica | 101,1 | 444 |
| 93 | Somalia | 100,6 | 443 |
| 94 | India | 99,2 | 440 |
| 95 | Kenia | 98,6 | 439 |
| 96 | Mongolia | 97,3 | 436 |
| 97 | Cabo Verde | 97 | 435 |
| 98 | Jordania | 96,5 | 434 |
| 99 | Chile | 95,1 | 431 |
| 100 | Arabia Saudita | 92,7 | 426 |
| 101 | Perú | 92,5 | 425 |
| 102 | Guyana | 92,2 | 424 |
| 103 | Uganda | 88,5 | 416 |
| 104 | Bahamas | 86,9 | 412 |
| 105 | Bangladés | 77,8 | 390 |
| 106 | Sudán | 77,8 | 390 |
| 107 | Trinidad y Tobago | 76,8 | 387 |
| 108 | Santa Lucía | 72,2 | 376 |
| 109 | Paraguay | 68,8 | 367 |
| 110 | San Cristóbal y Nieves | 68,2 | 365 |
| 111 | Siria | 67,6 | 363 |
| 112 | Hong Kong | 63,6 | 352 |
| 113 | Nueva Zelanda | 60,1 | 343 |
| 114 | Tonga | 59,5 | 341 |
| 115 | Samoa | 58,9 | 339 |
| 116 | Japón | 58,4 | 338 |
| 117 | Honduras | 57,6 | 335 |
| 118 | Taiwán | 57,4 | 335 |
| 119 | Fiyi | 57,3 | 335 |
| 120 | Suazilandia | 56,2 | 331 |
| 121 | Namibia | 55,6 | 330 |
| 122 | Surinam | 54,3 | 326 |
| 123 | Egipto | 53,3 | 323 |
| 124 | Sudáfrica | 51,3 | 317 |
| 125 | Malasia | 47,9 | 306 |
| 126 | Timor Oriental | 47,2 | 304 |
| 127 | Islas Marshall | 45,7 | 299 |
| 128 | Malí | 45,5 | 298 |
| 129 | Nepal | 44,2 | 294 |
| 130 | R. D. del Congo | 43,5 | 291 |
| 131 | Vietnam | 42,1 | 287 |
| 132 | Sri Lanka | 41,7 | 285 |
| 133 | Afganistán | 41,5 | 285 |
| 134 | Bolivia | 40,6 | 282 |
| 135 | Níger | 40,3 | 281 |
| 136 | Panamá | 38,9 | 276 |
| 137 | Macao | 38,6 | 275 |
| 138 | Yibuti | 38,2 | 273 |
| 139 | Tanzania | 38,1 | 273 |
| 140 | Marruecos | 36 | 265 |
| 141 | Gambia | 33,5 | 256 |
| 142 | China | 33 | 254 |
| 143 | Filipinas | 32,5 | 252 |
| 144 | Tailandia | 30,1 | 242 |
| 145 | Yemen | 27,5 | 232 |
| 146 | Corea del Sur | 27,1 | 230 |
| 147 | Irak | 26,5 | 228 |
| 148 | Zimbabue | 25,8 | 224 |
| 149 | Irán | 24,7 | 220 |
| 150 | Etiopía | 24,7 | 220 |
| 151 | Gabón | 23,3 | 213 |
| 152 | Zambia | 22,9 | 211 |
| 153 | Tuvalu | 22,6 | 210 |
| 154 | Vanuatu | 22,4 | 209 |
| 155 | Lesoto | 22,3 | 209 |
| 156 | Chad | 22,1 | 208 |
| 157 | Burkina Faso | 22 | 207 |
| 158 | Comoras | 21,7 | 206 |
| 159 | Santo Tomé y Príncipe | 21,1 | 203 |
| 160 | Kiribati | 18,3 | 189 |
| 161 | Birmania | 18 | 188 |
| 162 | Guinea | 17,3 | 184 |
| 163 | Estados Federados de Micronesia | 17,1 | 183 |
| 164 | Guinea-Bisáu | 16,5 | 180 |
| 165 | Senegal | 15,5 | 174 |
| 166 | Indonesia | 15,4 | 173 |
| 167 | República Centroafricana | 14,8 | 170 |
| 168 | Madagascar | 13,5 | 162 |
| 169 | Ruanda | 12,3 | 155 |
| 170 | Benín | 11,8 | 152 |
| 171 | Camerún | 11,4 | 149 |
| 172 | Ghana | 11,3 | 149 |
| 173 | Malaui | 10,9 | 146 |
| 174 | Islas Salomón | 10,8 | 145 |
| 175 | Laos | 10,1 | 140 |
| 176 | Camboya | 10 | 140 |
| 177 | Costa de Marfil | 7,9 | 124 |
| 178 | Togo | 7,9 | 124 |
| 179 | Angola | 7,8 | 123 |
| 180 | Sierra Leona | 7,7 | 123 |
| 181 | Haití | 7 | 117 |
| 182 | Papúa Nueva Guinea | 6,4 | 112 |
| 183 | Nigeria | 5,8 | 106 |
| 184 | Burundi | 5,4 | 103 |
| 185 | República del Congo | 4,1 | 89 |
| 186 | Mozambique | 3,6 | 84 |
| 187 | Corea del Norte | 3,5 | 83 |
| 188 | Liberia | 2,9 | 75 |

## 🍽️ ¿Dónde se come más azúcar por persona?

- Tipo: por país · calorías diarias de azúcar y endulzantes por persona · por persona · piso 200
- Fuente: FAOSTAT, balances alimentarios (2024), vía Our World in Data

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Estados Unidos | 586 | 1000 |
| 2 | Somalia | 553 | 956 |
| 3 | Bélgica | 545 | 945 |
| 4 | Guatemala | 527 | 920 |
| 5 | Tuvalu | 525 | 918 |
| 6 | Polonia | 524 | 916 |
| 7 | Dinamarca | 506 | 890 |
| 8 | Barbados | 506 | 890 |
| 9 | Nueva Zelanda | 497 | 877 |
| 10 | Colombia | 490 | 867 |
| 11 | Canadá | 490 | 867 |
| 12 | Tailandia | 487 | 862 |
| 13 | Costa Rica | 481 | 853 |
| 14 | Cuba | 476 | 846 |
| 15 | Croacia | 476 | 846 |
| 16 | Chile | 455 | 813 |
| 17 | Macedonia del Norte | 451 | 806 |
| 18 | Corea del Sur | 448 | 802 |
| 19 | Irlanda | 448 | 802 |
| 20 | Australia | 446 | 798 |
| 21 | Surinam | 445 | 797 |
| 22 | Malasia | 445 | 797 |
| 23 | Baréin | 444 | 795 |
| 24 | Alemania | 441 | 790 |
| 25 | México | 437 | 784 |
| 26 | Jamaica | 435 | 780 |
| 27 | Hungría | 431 | 774 |
| 28 | Mauritania | 429 | 770 |
| 29 | Kiribati | 424 | 762 |
| 30 | Lituania | 424 | 762 |
| 31 | Nauru | 419 | 753 |
| 32 | República Dominicana | 416 | 748 |
| 33 | Uruguay | 410 | 738 |
| 34 | Malta | 408 | 734 |
| 35 | Gambia | 406 | 731 |
| 36 | Argentina | 406 | 731 |
| 37 | Trinidad y Tobago | 405 | 729 |
| 38 | Líbano | 402 | 723 |
| 39 | Marruecos | 402 | 723 |
| 40 | Rusia | 401 | 722 |
| 41 | San Cristóbal y Nieves | 401 | 722 |
| 42 | Suecia | 401 | 722 |
| 43 | Francia | 396 | 713 |
| 44 | Honduras | 394 | 709 |
| 45 | Israel | 390 | 702 |
| 46 | Brasil | 389 | 700 |
| 47 | Fiyi | 385 | 692 |
| 48 | Yibuti | 383 | 689 |
| 49 | Jordania | 383 | 689 |
| 50 | Italia | 375 | 673 |
| 51 | Libia | 373 | 669 |
| 52 | Estonia | 371 | 666 |
| 53 | Países Bajos | 365 | 654 |
| 54 | Nicaragua | 365 | 654 |
| 55 | Bielorrusia | 363 | 650 |
| 56 | Suazilandia | 357 | 638 |
| 57 | Islandia | 352 | 628 |
| 58 | Georgia | 352 | 628 |
| 59 | Austria | 350 | 623 |
| 60 | Mauricio | 346 | 615 |
| 61 | Suiza | 346 | 615 |
| 62 | Santa Lucía | 345 | 613 |
| 63 | Finlandia | 343 | 609 |
| 64 | Guyana | 343 | 609 |
| 65 | Letonia | 342 | 607 |
| 66 | República Checa | 339 | 600 |
| 67 | Bulgaria | 339 | 600 |
| 68 | Japón | 339 | 600 |
| 69 | El Salvador | 337 | 596 |
| 70 | Ucrania | 336 | 594 |
| 71 | Grecia | 336 | 594 |
| 72 | Arabia Saudita | 335 | 591 |
| 73 | Eslovaquia | 334 | 589 |
| 74 | Bolivia | 333 | 587 |
| 75 | Samoa | 330 | 580 |
| 76 | Panamá | 329 | 578 |
| 77 | Moldavia | 328 | 576 |
| 78 | Irak | 326 | 571 |
| 79 | San Vicente y las Granadinas | 326 | 571 |
| 80 | Sri Lanka | 326 | 571 |
| 81 | Luxemburgo | 321 | 560 |
| 82 | Venezuela | 319 | 555 |
| 83 | España | 319 | 555 |
| 84 | Dominica | 314 | 543 |
| 85 | Reino Unido | 310 | 534 |
| 86 | Bosnia y Herzegovina | 308 | 529 |
| 87 | Montenegro | 308 | 529 |
| 88 | Irán | 305 | 522 |
| 89 | Noruega | 304 | 519 |
| 90 | Túnez | 304 | 519 |
| 91 | Armenia | 303 | 517 |
| 92 | Granada | 300 | 509 |
| 93 | Ecuador | 295 | 496 |
| 94 | Namibia | 293 | 491 |
| 95 | Kuwait | 292 | 488 |
| 96 | Taiwán | 290 | 483 |
| 97 | Argelia | 288 | 477 |
| 98 | Kazajistán | 285 | 469 |
| 99 | Emiratos Árabes Unidos | 282 | 461 |
| 100 | Eslovenia | 281 | 458 |
| 101 | Rumania | 280 | 455 |
| 102 | Turquía | 280 | 455 |
| 103 | Egipto | 279 | 452 |
| 104 | Sudán | 278 | 450 |
| 105 | Nueva Caledonia | 277 | 447 |
| 106 | Sudáfrica | 276 | 444 |
| 107 | Indonesia | 275 | 441 |
| 108 | Catar | 274 | 438 |
| 109 | Belice | 271 | 429 |
| 110 | Kenia | 270 | 426 |
| 111 | Yemen | 270 | 426 |
| 112 | Macao | 264 | 407 |
| 113 | Omán | 262 | 401 |
| 114 | Vietnam | 262 | 401 |
| 115 | Maldivas | 261 | 398 |
| 116 | Zimbabue | 258 | 388 |
| 117 | Azerbaiyán | 258 | 388 |
| 118 | Hong Kong | 257 | 384 |
| 119 | Polinesia Francesa | 250 | 360 |
| 120 | Botsuana | 247 | 349 |
| 121 | Islas Marshall | 245 | 341 |
| 122 | Haití | 242 | 330 |
| 123 | Pakistán | 240 | 322 |
| 124 | Chipre | 240 | 322 |
| 125 | Estados Federados de Micronesia | 238 | 314 |
| 126 | Paraguay | 228 | 269 |
| 127 | Santo Tomé y Príncipe | 222 | 239 |
| 128 | Antigua y Barbuda | 221 | 233 |
| 129 | Bahamas | 217 | 210 |
| 130 | Cabo Verde | 216 | 204 |
| 131 | Filipinas | 215 | 197 |
| 132 | Senegal | 212 | 176 |
| 133 | Albania | 212 | 176 |
| 134 | Uzbekistán | 209 | 153 |
| 135 | Laos | 208 | 144 |
| 136 | Afganistán | 206 | 125 |
| 137 | India | 203 | 88 |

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

## 🏅 ¿Qué países ganaron más medallas olímpicas por habitante?

- Tipo: por país · medallas olímpicas por millón de habitantes (verano e invierno) · por persona
- Fuente: Medallero olímpico histórico (Wikipedia, hasta París 2024) y población de la ONU; no incluye la URSS, Alemania Oriental y Occidental ni Yugoslavia

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Liechtenstein | 252,4 | 1000 |
| 2 | Noruega | 111,6 | 665 |
| 3 | San Marino | 88,9 | 593 |
| 4 | Finlandia | 86,8 | 586 |
| 5 | Suecia | 67,2 | 516 |
| 6 | Hungría | 55,7 | 470 |
| 7 | Suiza | 45,4 | 424 |
| 8 | Granada | 42,7 | 411 |
| 9 | Austria | 40,2 | 399 |
| 10 | Bahamas | 40,1 | 399 |
| 11 | Dinamarca | 36,3 | 379 |
| 12 | Bulgaria | 35,2 | 373 |
| 13 | Jamaica | 33,1 | 362 |
| 14 | Estonia | 32,9 | 361 |
| 15 | Nueva Zelanda | 32,1 | 357 |
| 16 | Bermudas | 30,9 | 350 |
| 17 | Países Bajos | 29 | 339 |
| 18 | Eslovenia | 27,9 | 332 |
| 19 | Australia | 23,4 | 304 |
| 20 | Cuba | 22,1 | 296 |
| 21 | Letonia | 17,5 | 263 |
| 22 | Brunéi | 17,4 | 263 |
| 23 | Rumania | 16,6 | 256 |
| 24 | Croacia | 15,4 | 247 |
| 25 | Canadá | 15,2 | 245 |
| 26 | Bélgica | 15,1 | 245 |
| 27 | Dominica | 15 | 244 |
| 28 | Reino Unido | 14,9 | 243 |
| 29 | Francia | 14,8 | 242 |
| 30 | Italia | 13,9 | 235 |
| 31 | Georgia | 12,6 | 223 |
| 32 | Grecia | 12,6 | 223 |
| 33 | Trinidad y Tobago | 12,6 | 223 |
| 34 | Islas Vírgenes de los Estados Unidos | 11,7 | 215 |
| 35 | Alemania | 11,6 | 214 |
| 36 | Bielorrusia | 11,5 | 213 |
| 37 | Santa Lucía | 11,2 | 211 |
| 38 | Lituania | 10,5 | 204 |
| 39 | República Checa | 10,3 | 202 |
| 40 | Islandia | 10,3 | 202 |
| 41 | Tonga | 9,6 | 195 |
| 42 | Estados Unidos | 9,1 | 190 |
| 43 | Mongolia | 9 | 189 |
| 44 | Polonia | 8,6 | 185 |
| 45 | Irlanda | 8,1 | 179 |
| 46 | Corea del Sur | 7,9 | 177 |
| 47 | Eslovaquia | 7,8 | 176 |
| 48 | Armenia | 7,5 | 172 |
| 49 | Luxemburgo | 6 | 154 |
| 50 | Azerbaiyán | 5,4 | 146 |
| 51 | Japón | 5,2 | 144 |
| 52 | Samoa | 4,6 | 135 |
| 53 | Fiyi | 4,3 | 131 |
| 54 | Kazajistán | 4,3 | 131 |
| 55 | Ucrania | 4,2 | 129 |
| 56 | Serbia | 4,1 | 127 |
| 57 | España | 4,1 | 127 |
| 58 | Puerto Rico | 3,7 | 121 |
| 59 | Rusia | 3,7 | 121 |
| 60 | Barbados | 3,5 | 118 |
| 61 | Moldavia | 3,3 | 114 |
| 62 | Surinam | 3,2 | 113 |
| 63 | Portugal | 3,1 | 111 |
| 64 | Catar | 3 | 109 |
| 65 | Uruguay | 3 | 109 |
| 66 | Corea del Norte | 2,4 | 98 |
| 67 | Israel | 2,2 | 93 |
| 68 | Kenia | 2,2 | 93 |
| 69 | Cabo Verde | 1,9 | 87 |
| 70 | Argentina | 1,8 | 84 |
| 71 | Taiwán | 1,8 | 84 |
| 72 | Kirguistán | 1,8 | 84 |
| 73 | Hong Kong | 1,7 | 82 |
| 74 | Namibia | 1,7 | 82 |
| 75 | Botsuana | 1,6 | 80 |
| 76 | Montenegro | 1,6 | 80 |
| 77 | Chipre | 1,5 | 77 |
| 78 | Sudáfrica | 1,5 | 77 |
| 79 | Túnez | 1,5 | 77 |
| 80 | Uzbekistán | 1,4 | 74 |
| 81 | República Dominicana | 1,3 | 72 |
| 82 | Turquía | 1,3 | 72 |
| 83 | Guyana | 1,2 | 69 |
| 84 | Irán | 1 | 63 |
| 85 | Singapur | 1 | 63 |
| 86 | Yibuti | 0,9 | 60 |
| 87 | Panamá | 0,9 | 60 |
| 88 | Brasil | 0,8 | 56 |
| 89 | Chile | 0,8 | 56 |
| 90 | Costa Rica | 0,8 | 56 |
| 91 | Mauricio | 0,8 | 56 |
| 92 | Albania | 0,7 | 53 |
| 93 | Colombia | 0,7 | 53 |
| 94 | Líbano | 0,7 | 53 |
| 95 | Marruecos | 0,7 | 53 |
| 96 | Tayikistán | 0,7 | 53 |
| 97 | Venezuela | 0,7 | 53 |
| 98 | China | 0,6 | 49 |
| 99 | Ecuador | 0,6 | 49 |
| 100 | Kuwait | 0,6 | 49 |
| 101 | México | 0,6 | 49 |
| 102 | Tailandia | 0,6 | 49 |
| 103 | Etiopía | 0,5 | 45 |
| 104 | Zimbabue | 0,5 | 45 |
| 105 | Argelia | 0,4 | 40 |
| 106 | Egipto | 0,4 | 40 |
| 107 | Gabón | 0,4 | 40 |
| 108 | Malasia | 0,4 | 40 |
| 109 | Eritrea | 0,3 | 34 |
| 110 | Jordania | 0,3 | 34 |
| 111 | Uganda | 0,3 | 34 |
| 112 | Camerún | 0,2 | 28 |
| 113 | Guatemala | 0,2 | 28 |
| 114 | Haití | 0,2 | 28 |
| 115 | Costa de Marfil | 0,2 | 28 |
| 116 | Filipinas | 0,2 | 28 |
| 117 | Siria | 0,2 | 28 |
| 118 | Emiratos Árabes Unidos | 0,2 | 28 |
| 119 | Burundi | 0,1 | 20 |
| 120 | Ghana | 0,1 | 20 |
| 121 | Indonesia | 0,1 | 20 |
| 122 | Mozambique | 0,1 | 20 |
| 123 | Níger | 0,1 | 20 |
| 124 | Nigeria | 0,1 | 20 |
| 125 | Paraguay | 0,1 | 20 |
| 126 | Perú | 0,1 | 20 |
| 127 | Arabia Saudita | 0,1 | 20 |
| 128 | Senegal | 0,1 | 20 |
| 129 | Sri Lanka | 0,1 | 20 |
| 130 | Togo | 0,1 | 20 |
| 131 | Turkmenistán | 0,1 | 20 |
| 132 | Zambia | 0,1 | 20 |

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

## 🏭 ¿De dónde se extrae más uranio?

- Tipo: por país · toneladas de uranio (2022)
- Fuente: Asociación Nuclear Mundial, producción minera 2022

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Kazajistán | 21.227 | 1000 |
| 2 | Canadá | 7.351 | 588 |
| 3 | Namibia | 5.613 | 514 |
| 4 | Australia | 4.553 | 463 |
| 5 | Uzbekistán | 3.300 | 394 |
| 6 | Rusia | 2.508 | 344 |
| 7 | Níger | 2.020 | 308 |
| 8 | China | 1.700 | 283 |
| 9 | Sudáfrica | 200 | 97 |
| 10 | Ucrania | 100 | 69 |
| 11 | Estados Unidos | 75 | 59 |
| 12 | Pakistán | 45 | 46 |
| 13 | Brasil | 43 | 45 |
| 14 | Irán | 20 | 31 |

## 🏭 ¿De dónde se extrae más plata?

- Tipo: por país · toneladas por año (2024)
- Fuente: USGS, Mineral Commodity Summaries 2025

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | México | 6.300 | 1000 |
| 2 | China | 3.300 | 724 |
| 3 | Perú | 3.100 | 701 |
| 4 | Bolivia | 1.300 | 454 |
| 5 | Polonia | 1.300 | 454 |
| 6 | Chile | 1.200 | 436 |
| 7 | Rusia | 1.200 | 436 |
| 8 | Estados Unidos | 1.100 | 418 |
| 9 | Australia | 1.000 | 398 |
| 10 | Kazajistán | 1.000 | 398 |
| 11 | Argentina | 800 | 356 |
| 12 | India | 800 | 356 |
| 13 | Suecia | 400 | 252 |
| 14 | Canadá | 300 | 218 |
| 15 | Indonesia | 299 | 218 |
| 16 | Uzbekistán | 218 | 186 |
| 17 | Marruecos | 200 | 178 |
| 18 | España | 114 | 135 |
| 19 | Turquía | 96 | 123 |
| 20 | Panamá | 88 | 118 |
| 21 | Papúa Nueva Guinea | 84 | 115 |
| 22 | Brasil | 80 | 113 |
| 23 | Portugal | 78 | 111 |
| 24 | República Dominicana | 73 | 108 |
| 25 | Mongolia | 65 | 102 |

## 🏭 ¿De dónde se extrae más cobre?

- Tipo: por país · miles de toneladas extraídas en minas (2024)
- Fuente: USGS, Mineral Commodity Summaries 2025 (producción minera)

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Chile | 5.300 | 1000 |
| 2 | R. D. del Congo | 3.300 | 789 |
| 3 | Perú | 2.600 | 700 |
| 4 | China | 1.800 | 583 |
| 5 | Estados Unidos | 1.100 | 456 |
| 6 | Indonesia | 1.100 | 456 |
| 7 | Rusia | 930 | 419 |
| 8 | Australia | 800 | 389 |
| 9 | Kazajistán | 740 | 374 |
| 10 | México | 700 | 363 |
| 11 | Zambia | 680 | 358 |
| 12 | Canadá | 450 | 291 |
| 13 | Mongolia | 416 | 280 |
| 14 | Polonia | 410 | 278 |
| 15 | Panamá | 350 | 257 |
| 16 | Irán | 344 | 255 |
| 17 | Brasil | 298 | 237 |
| 18 | Serbia | 204 | 196 |
| 19 | Uzbekistán | 148 | 167 |
| 20 | España | 129 | 156 |
| 21 | Ecuador | 120 | 150 |
| 22 | Tanzania | 118 | 149 |
| 23 | Turquía | 115 | 147 |
| 24 | Suecia | 88 | 129 |
| 25 | Arabia Saudita | 75 | 119 |
| 26 | Bulgaria | 67 | 112 |
| 27 | Armenia | 66 | 112 |
| 28 | Filipinas | 60 | 106 |
| 29 | Sudáfrica | 49 | 96 |
| 30 | Botsuana | 44 | 91 |
| 31 | Laos | 44 | 91 |
| 32 | Vietnam | 35 | 81 |
| 33 | Portugal | 32 | 78 |
| 34 | India | 30 | 75 |
| 35 | Marruecos | 28 | 73 |
| 36 | Finlandia | 28 | 73 |

## 🏭 ¿Dónde se fabrican más autos?

- Tipo: por país · millones de vehículos fabricados (2024)
- Fuente: OICA, estadísticas de producción 2024

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | China | 31,28 | 1000 |
| 2 | Estados Unidos | 10,56 | 581 |
| 3 | Japón | 8,23 | 513 |
| 4 | India | 6,01 | 438 |
| 5 | México | 4,2 | 366 |
| 6 | Corea del Sur | 4,13 | 363 |
| 7 | Alemania | 4,07 | 361 |
| 8 | Brasil | 2,55 | 286 |
| 9 | España | 2,38 | 276 |
| 10 | Tailandia | 1,47 | 217 |
| 11 | República Checa | 1,46 | 216 |
| 12 | Turquía | 1,37 | 209 |
| 13 | Francia | 1,36 | 209 |
| 14 | Canadá | 1,34 | 207 |
| 15 | Indonesia | 1,2 | 196 |
| 16 | Irán | 1,08 | 186 |
| 17 | Eslovaquia | 0,99 | 178 |
| 18 | Rusia | 0,98 | 177 |
| 19 | Reino Unido | 0,91 | 171 |
| 20 | Malasia | 0,79 | 159 |
| 21 | Sudáfrica | 0,6 | 138 |
| 22 | Italia | 0,59 | 137 |
| 23 | Polonia | 0,56 | 134 |
| 24 | Rumania | 0,56 | 134 |
| 25 | Marruecos | 0,56 | 134 |
| 26 | Argentina | 0,51 | 128 |
| 27 | Hungría | 0,44 | 119 |
| 28 | Uzbekistán | 0,43 | 117 |
| 29 | Portugal | 0,33 | 103 |
| 30 | Taiwán | 0,28 | 95 |
| 31 | Suecia | 0,27 | 93 |
| 32 | Bélgica | 0,24 | 88 |
| 33 | Vietnam | 0,18 | 76 |
| 34 | Kazajistán | 0,14 | 67 |
| 35 | Pakistán | 0,13 | 64 |
| 36 | Filipinas | 0,13 | 64 |
| 37 | Austria | 0,07 | 47 |
| 38 | Eslovenia | 0,06 | 44 |
| 39 | Argelia | 0,03 | 31 |
| 40 | Colombia | 0,02 | 25 |
| 41 | Finlandia | 0,02 | 25 |
| 42 | Países Bajos | 0,01 | 18 |
| 43 | Australia | 0,01 | 18 |
| 44 | Azerbaiyán | 0,01 | 18 |

## 🏭 ¿Dónde se emite más CO₂ por persona?

- Tipo: por país · toneladas de CO₂ por persona por año (2024) · por persona
- Fuente: Global Carbon Project (2024), vía Our World in Data

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Catar | 33,21 | 1000 |
| 2 | Baréin | 24,48 | 859 |
| 3 | Brunéi | 23,66 | 844 |
| 4 | Kuwait | 22,58 | 825 |
| 5 | Trinidad y Tobago | 20,96 | 794 |
| 6 | Emiratos Árabes Unidos | 20,43 | 784 |
| 7 | Arabia Saudita | 18,57 | 748 |
| 8 | San Martín | 17,59 | 728 |
| 9 | Omán | 16,13 | 697 |
| 10 | Australia | 14,39 | 658 |
| 11 | Estados Unidos | 14,22 | 654 |
| 12 | Kazajistán | 14,12 | 652 |
| 13 | Islas Feroe | 13,82 | 645 |
| 14 | Canadá | 13,59 | 640 |
| 15 | Palaos | 13,09 | 628 |
| 16 | Rusia | 12,35 | 610 |
| 17 | Mongolia | 12,02 | 602 |
| 18 | Corea del Sur | 11,31 | 584 |
| 19 | Taiwán | 11,3 | 583 |
| 20 | San Pedro y Miquelón | 11,14 | 579 |
| 21 | Groenlandia | 10,85 | 572 |
| 22 | Anguila | 10,38 | 559 |
| 23 | Turkmenistán | 10,36 | 559 |
| 24 | Libia | 9,81 | 544 |
| 25 | Luxemburgo | 9,7 | 540 |
| 26 | Islandia | 9,35 | 531 |
| 27 | Singapur | 9,21 | 527 |
| 28 | Irán | 9,2 | 526 |
| 29 | China | 8,74 | 513 |
| 30 | Nueva Caledonia | 8,72 | 512 |
| 31 | Malasia | 8,44 | 504 |
| 32 | Curazao | 8,25 | 498 |
| 33 | Aruba | 8,16 | 496 |
| 34 | Islas Turcas y Caicos | 8,03 | 492 |
| 35 | Bermudas | 7,96 | 490 |
| 36 | Japón | 7,84 | 486 |
| 37 | Bélgica | 7,28 | 468 |
| 38 | Sudáfrica | 7,28 | 468 |
| 39 | Polonia | 7,23 | 467 |
| 40 | República Checa | 7,19 | 465 |
| 41 | Antigua y Barbuda | 6,83 | 453 |
| 42 | Alemania | 6,79 | 452 |
| 43 | Noruega | 6,63 | 447 |
| 44 | Israel | 6,62 | 446 |
| 45 | Serbia | 6,47 | 441 |
| 46 | Países Bajos | 6,32 | 436 |
| 47 | Bahamas | 6,23 | 433 |
| 48 | Irlanda | 6,21 | 432 |
| 49 | Bosnia y Herzegovina | 6,08 | 428 |
| 50 | Islas Cook | 6,08 | 428 |
| 51 | Bielorrusia | 6,05 | 427 |
| 52 | Nueva Zelanda | 6,03 | 426 |
| 53 | Austria | 6,01 | 425 |
| 54 | Eslovenia | 6 | 425 |
| 55 | Estonia | 5,95 | 423 |
| 56 | San Cristóbal y Nieves | 5,53 | 408 |
| 57 | Andorra | 5,52 | 408 |
| 58 | Grecia | 5,35 | 401 |
| 59 | Irak | 5,35 | 401 |
| 60 | Turquía | 5,35 | 401 |
| 61 | Finlandia | 5,32 | 400 |
| 62 | Chipre | 5,25 | 398 |
| 63 | Eslovaquia | 5,22 | 396 |
| 64 | Nauru | 5,08 | 391 |
| 65 | Italia | 5,03 | 389 |
| 66 | Montserrat | 5,03 | 389 |
| 67 | Guyana | 4,85 | 382 |
| 68 | Bulgaria | 4,83 | 381 |
| 69 | Seychelles | 4,72 | 377 |
| 70 | Croacia | 4,71 | 377 |
| 71 | Barbados | 4,69 | 376 |
| 72 | Islas Vírgenes Británicas | 4,59 | 372 |
| 73 | Reino Unido | 4,59 | 372 |
| 74 | Maldivas | 4,57 | 371 |
| 75 | Dinamarca | 4,52 | 369 |
| 76 | Lituania | 4,51 | 369 |
| 77 | España | 4,36 | 362 |
| 78 | Hong Kong | 4,35 | 362 |
| 79 | Argelia | 4,33 | 361 |
| 80 | Surinam | 4,2 | 356 |
| 81 | Islas Marshall | 4,15 | 354 |
| 82 | Montenegro | 4,15 | 354 |
| 83 | Niue | 4,13 | 353 |
| 84 | Hungría | 4,08 | 351 |
| 85 | Francia | 3,93 | 344 |
| 86 | Argentina | 3,92 | 344 |
| 87 | Azerbaiyán | 3,8 | 338 |
| 88 | Suecia | 3,78 | 337 |
| 89 | Chile | 3,74 | 336 |
| 90 | Tailandia | 3,69 | 333 |
| 91 | Guinea Ecuatorial | 3,63 | 331 |
| 92 | Venezuela | 3,62 | 330 |
| 93 | México | 3,6 | 329 |
| 94 | Ucrania | 3,54 | 326 |
| 95 | Vietnam | 3,54 | 326 |
| 96 | Mauricio | 3,51 | 325 |
| 97 | Suiza | 3,51 | 325 |
| 98 | Macedonia del Norte | 3,5 | 325 |
| 99 | Portugal | 3,46 | 323 |
| 100 | Polinesia Francesa | 3,45 | 322 |
| 101 | Rumania | 3,4 | 320 |
| 102 | Letonia | 3,37 | 319 |
| 103 | Uzbekistán | 3,36 | 318 |
| 104 | Botsuana | 3,35 | 318 |
| 105 | Georgia | 3,24 | 312 |
| 106 | Granada | 3,15 | 308 |
| 107 | Malta | 3,15 | 308 |
| 108 | Laos | 3,11 | 306 |
| 109 | Santa Lucía | 2,99 | 300 |
| 110 | República Dominicana | 2,94 | 298 |
| 111 | Líbano | 2,88 | 294 |
| 112 | Liechtenstein | 2,88 | 294 |
| 113 | Jamaica | 2,83 | 292 |
| 114 | Indonesia | 2,79 | 290 |
| 115 | Panamá | 2,72 | 286 |
| 116 | Wallis y Futuna | 2,69 | 285 |
| 117 | Dominica | 2,63 | 281 |
| 118 | Armenia | 2,58 | 279 |
| 119 | Túnez | 2,55 | 277 |
| 120 | Ecuador | 2,54 | 277 |
| 121 | San Vicente y las Granadinas | 2,5 | 274 |
| 122 | Corea del Norte | 2,36 | 267 |
| 123 | Brasil | 2,31 | 264 |
| 124 | Jordania | 2,3 | 263 |
| 125 | Bután | 2,29 | 263 |
| 126 | Uruguay | 2,27 | 261 |
| 127 | India | 2,19 | 257 |
| 128 | Isla Santa Elena | 2,11 | 252 |
| 129 | Bolivia | 2,08 | 250 |
| 130 | Cuba | 2,08 | 250 |
| 131 | Egipto | 2,06 | 249 |
| 132 | Belice | 2,01 | 246 |
| 133 | Colombia | 2,01 | 246 |
| 134 | Perú | 1,99 | 245 |
| 135 | Fiyi | 1,85 | 236 |
| 136 | Moldavia | 1,85 | 236 |
| 137 | Costa Rica | 1,83 | 235 |
| 138 | Gabón | 1,83 | 235 |
| 139 | Marruecos | 1,8 | 233 |
| 140 | Kirguistán | 1,71 | 227 |
| 141 | Albania | 1,66 | 224 |
| 142 | Camboya | 1,55 | 216 |
| 143 | Filipinas | 1,51 | 213 |
| 144 | Tonga | 1,5 | 213 |
| 145 | El Salvador | 1,47 | 210 |
| 146 | Estados Federados de Micronesia | 1,34 | 201 |
| 147 | Macao | 1,32 | 199 |
| 148 | República del Congo | 1,29 | 197 |
| 149 | Samoa | 1,26 | 195 |
| 150 | Honduras | 1,23 | 192 |
| 151 | Paraguay | 1,23 | 192 |
| 152 | Cabo Verde | 1,2 | 190 |
| 153 | Siria | 1,19 | 189 |
| 154 | Tuvalu | 1,18 | 188 |
| 155 | Namibia | 1,16 | 187 |
| 156 | Guatemala | 1,14 | 185 |
| 157 | Tayikistán | 1,09 | 181 |
| 158 | Mauritania | 1,01 | 174 |
| 159 | Suazilandia | 0,95 | 169 |
| 160 | Nicaragua | 0,91 | 166 |
| 161 | Zimbabue | 0,91 | 166 |
| 162 | Vanuatu | 0,85 | 160 |
| 163 | Pakistán | 0,83 | 158 |
| 164 | Sri Lanka | 0,83 | 158 |
| 165 | Papúa Nueva Guinea | 0,81 | 156 |
| 166 | Palestina | 0,76 | 151 |
| 167 | Senegal | 0,74 | 149 |
| 168 | Ghana | 0,7 | 145 |
| 169 | Islas Salomón | 0,69 | 144 |
| 170 | Santo Tomé y Príncipe | 0,65 | 140 |
| 171 | Comoras | 0,64 | 139 |
| 172 | Birmania | 0,64 | 139 |
| 173 | Angola | 0,63 | 138 |
| 174 | Bangladés | 0,6 | 134 |
| 175 | Kiribati | 0,57 | 131 |
| 176 | Nigeria | 0,57 | 131 |
| 177 | Benín | 0,54 | 128 |
| 178 | Costa de Marfil | 0,54 | 128 |
| 179 | Nepal | 0,53 | 126 |
| 180 | Yibuti | 0,52 | 125 |
| 181 | Zambia | 0,5 | 123 |
| 182 | Timor Oriental | 0,47 | 119 |
| 183 | Yemen | 0,47 | 119 |
| 184 | Kenia | 0,37 | 106 |
| 185 | Togo | 0,34 | 101 |
| 186 | Lesoto | 0,33 | 100 |
| 187 | Burkina Faso | 0,31 | 97 |
| 188 | Gambia | 0,31 | 97 |
| 189 | Guinea | 0,3 | 95 |
| 190 | Malí | 0,3 | 95 |
| 191 | Camerún | 0,29 | 93 |
| 192 | Tanzania | 0,27 | 90 |
| 193 | Afganistán | 0,25 | 87 |
| 194 | Mozambique | 0,25 | 87 |
| 195 | Sudán del Sur | 0,24 | 85 |
| 196 | Sudán | 0,24 | 85 |
| 197 | Eritrea | 0,21 | 80 |
| 198 | Sierra Leona | 0,18 | 74 |
| 199 | Guinea-Bisáu | 0,17 | 72 |
| 200 | Etiopía | 0,14 | 65 |
| 201 | Liberia | 0,14 | 65 |
| 202 | Ruanda | 0,14 | 65 |
| 203 | Madagascar | 0,13 | 63 |
| 204 | Uganda | 0,13 | 63 |
| 205 | Chad | 0,12 | 60 |
| 206 | Haití | 0,12 | 60 |
| 207 | Níger | 0,12 | 60 |
| 208 | República Centroafricana | 0,08 | 49 |
| 209 | Malaui | 0,08 | 49 |
| 210 | Somalia | 0,07 | 46 |
| 211 | Burundi | 0,05 | 39 |
| 212 | R. D. del Congo | 0,04 | 35 |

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

## 🌋 ¿Qué países tienen más superficie cubierta de bosque?

- Tipo: por país · % del territorio cubierto de bosque · por persona
- Fuente: FAO, Evaluación de los Recursos Forestales Mundiales (2025), vía Our World in Data

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Estados Federados de Micronesia | 92,24 | 1000 |
| 2 | Gabón | 91,42 | 996 |
| 3 | Surinam | 91,42 | 996 |
| 4 | Palaos | 91,02 | 993 |
| 5 | Islas Salomón | 89,82 | 987 |
| 6 | Guyana | 87,04 | 971 |
| 7 | Guinea Ecuatorial | 85,8 | 964 |
| 8 | Samoa Estadounidense | 79,25 | 927 |
| 9 | Dominica | 76,47 | 911 |
| 10 | Papúa Nueva Guinea | 75,14 | 903 |
| 11 | Guinea-Bisáu | 74,67 | 900 |
| 12 | Vanuatu | 74,44 | 898 |
| 13 | Finlandia | 74,16 | 897 |
| 14 | San Vicente y las Granadinas | 73,23 | 891 |
| 15 | República Centroafricana | 72,39 | 886 |
| 16 | Brunéi | 72,11 | 884 |
| 17 | Timor Oriental | 70,9 | 877 |
| 18 | Bután | 70,13 | 872 |
| 19 | Suecia | 68,59 | 862 |
| 20 | Japón | 68,32 | 861 |
| 21 | Taiwán | 67 | 852 |
| 22 | Islas Vírgenes Británicas | 66,47 | 849 |
| 23 | Liberia | 65,68 | 844 |
| 24 | Corea del Sur | 64,34 | 835 |
| 25 | Corea del Norte | 64,18 | 834 |
| 26 | República del Congo | 63,99 | 833 |
| 27 | Fiyi | 62,21 | 821 |
| 28 | Panamá | 62,21 | 821 |
| 29 | Eslovenia | 61,76 | 818 |
| 30 | Montenegro | 61,49 | 816 |
| 31 | R. D. del Congo | 61,4 | 816 |
| 32 | Zambia | 60,36 | 809 |
| 33 | Islas Vírgenes de los Estados Unidos | 59,03 | 800 |
| 34 | Costa Rica | 58,55 | 797 |
| 35 | Brasil | 58,16 | 794 |
| 36 | Belice | 57,65 | 791 |
| 37 | Seychelles | 57,65 | 791 |
| 38 | Santo Tomé y Príncipe | 57,58 | 790 |
| 39 | Malasia | 57,48 | 789 |
| 40 | Samoa | 57,47 | 789 |
| 41 | Estonia | 57,26 | 788 |
| 42 | Jamaica | 56,91 | 785 |
| 43 | Laos | 56,48 | 783 |
| 44 | Letonia | 55,71 | 777 |
| 45 | Islas Marshall | 53,94 | 765 |
| 46 | Santa Lucía | 53,84 | 764 |
| 47 | Colombia | 53,59 | 762 |
| 48 | Venezuela | 53,39 | 761 |
| 49 | Islas Caimán | 53 | 758 |
| 50 | Islas Marianas del Norte | 52,96 | 758 |
| 51 | Perú | 52,47 | 754 |
| 52 | Honduras | 52,38 | 754 |
| 53 | Guam | 52,35 | 753 |
| 54 | Granada | 52,06 | 751 |
| 55 | Bahamas | 50,94 | 743 |
| 56 | Rusia | 50,84 | 742 |
| 57 | Angola | 50,74 | 742 |
| 58 | Indonesia | 50,71 | 741 |
| 59 | Bolivia | 50,19 | 738 |
| 60 | Ecuador | 49,57 | 733 |
| 61 | Puerto Rico | 49,16 | 730 |
| 62 | Tanzania | 49 | 729 |
| 63 | Nueva Caledonia | 48,83 | 728 |
| 64 | Austria | 47,31 | 716 |
| 65 | Vietnam | 47,19 | 715 |
| 66 | República Dominicana | 46,84 | 713 |
| 67 | Senegal | 44,92 | 698 |
| 68 | Georgia | 44,62 | 696 |
| 69 | Bielorrusia | 44,22 | 692 |
| 70 | Trinidad y Tobago | 44,06 | 691 |
| 71 | Nepal | 43,71 | 688 |
| 72 | Polinesia Francesa | 43,06 | 683 |
| 73 | San Cristóbal y Nieves | 42,31 | 677 |
| 74 | Bosnia y Herzegovina | 42,23 | 677 |
| 75 | Canadá | 41,97 | 675 |
| 76 | Birmania | 41,51 | 671 |
| 77 | Serbia | 41,33 | 669 |
| 78 | Mozambique | 41 | 667 |
| 79 | Macedonia del Norte | 40,69 | 664 |
| 80 | Camerún | 40,5 | 663 |
| 81 | Eslovaquia | 40,36 | 661 |
| 82 | Nicaragua | 39,73 | 656 |
| 83 | Nueva Zelanda | 39,13 | 651 |
| 84 | Andorra | 38,77 | 648 |
| 85 | República Checa | 38,47 | 646 |
| 86 | Tailandia | 38,46 | 646 |
| 87 | España | 38,29 | 644 |
| 88 | Liechtenstein | 37,38 | 637 |
| 89 | Grecia | 36,95 | 633 |
| 90 | Portugal | 36,71 | 631 |
| 91 | Bulgaria | 36,47 | 629 |
| 92 | Paraguay | 36,1 | 626 |
| 93 | Camboya | 35,88 | 624 |
| 94 | Zimbabue | 35,58 | 621 |
| 95 | Lituania | 35,4 | 620 |
| 96 | Cuba | 34,9 | 615 |
| 97 | Croacia | 34,78 | 614 |
| 98 | Luxemburgo | 34,45 | 611 |
| 99 | Albania | 34,34 | 610 |
| 100 | Tuvalu | 34,33 | 610 |
| 101 | Sri Lanka | 34,28 | 610 |
| 102 | México | 34,09 | 608 |
| 103 | Estados Unidos | 33,77 | 605 |
| 104 | Sierra Leona | 33,75 | 605 |
| 105 | Noruega | 33,24 | 600 |
| 106 | El Salvador | 33,05 | 599 |
| 107 | Francia | 33,02 | 598 |
| 108 | Guatemala | 32,99 | 598 |
| 109 | Alemania | 32,86 | 597 |
| 110 | Suiza | 32,07 | 590 |
| 111 | Italia | 31,86 | 588 |
| 112 | Ghana | 31,01 | 580 |
| 113 | Polonia | 31 | 580 |
| 114 | Rumania | 30,24 | 573 |
| 115 | Turquía | 29,63 | 567 |
| 116 | Benín | 27,79 | 549 |
| 117 | Botsuana | 27,76 | 549 |
| 118 | Ruanda | 25,72 | 528 |
| 119 | Suazilandia | 25,18 | 522 |
| 120 | Filipinas | 24,95 | 520 |
| 121 | San Martín | 24,8 | 519 |
| 122 | India | 24,46 | 515 |
| 123 | Chile | 24,45 | 515 |
| 124 | China | 24,2 | 512 |
| 125 | Etiopía | 23,7 | 507 |
| 126 | Hungría | 22,87 | 498 |
| 127 | Togo | 22,51 | 494 |
| 128 | Singapur | 22,01 | 488 |
| 129 | Bélgica | 21,99 | 488 |
| 130 | Malaui | 21,55 | 483 |
| 131 | Gambia | 20,7 | 474 |
| 132 | Guinea | 19,77 | 463 |
| 133 | Mauricio | 19,17 | 456 |
| 134 | Sudáfrica | 18,86 | 452 |
| 135 | Nigeria | 18,81 | 452 |
| 136 | Chipre | 18,58 | 449 |
| 137 | Comoras | 17,93 | 441 |
| 138 | Antigua y Barbuda | 17,7 | 438 |
| 139 | Ucrania | 17,41 | 434 |
| 140 | Australia | 17,36 | 434 |
| 141 | Madagascar | 17,05 | 430 |
| 142 | Argentina | 17,03 | 430 |
| 143 | San Marino | 16,67 | 425 |
| 144 | Dinamarca | 16,06 | 417 |
| 145 | Azerbaiyán | 14,68 | 399 |
| 146 | Barbados | 14,65 | 399 |
| 147 | Bermudas | 14,44 | 396 |
| 148 | Bangladés | 14,41 | 395 |
| 149 | Líbano | 13,81 | 387 |
| 150 | Reino Unido | 13,55 | 383 |
| 151 | Haití | 13,5 | 383 |
| 152 | Marruecos | 12,76 | 372 |
| 153 | Cabo Verde | 12,67 | 371 |
| 154 | Maldivas | 12,48 | 368 |
| 155 | Tonga | 12,12 | 362 |
| 156 | Irlanda | 12,09 | 362 |
| 157 | Eritrea | 11,9 | 359 |
| 158 | Costa de Marfil | 11,87 | 359 |
| 159 | Armenia | 11,85 | 358 |
| 160 | Burkina Faso | 11,83 | 358 |
| 161 | Uganda | 11,81 | 358 |
| 162 | Sudán | 11,77 | 357 |
| 163 | Uruguay | 11,56 | 354 |
| 164 | Sudán del Sur | 11,33 | 350 |
| 165 | Moldavia | 11,25 | 349 |
| 166 | Islas Turcas y Caicos | 11,07 | 346 |
| 167 | Países Bajos | 10,97 | 345 |
| 168 | Burundi | 10,89 | 344 |
| 169 | Namibia | 9,77 | 325 |
| 170 | Mongolia | 9,1 | 314 |
| 171 | Uzbekistán | 8,84 | 310 |
| 172 | San Martín | 8,82 | 309 |
| 173 | Malí | 8,59 | 305 |
| 174 | Somalia | 7,7 | 289 |
| 175 | Israel | 6,93 | 274 |
| 176 | Kenia | 6,74 | 270 |
| 177 | Irán | 6,63 | 268 |
| 178 | Kirguistán | 6,55 | 266 |
| 179 | Isla de Man | 6,44 | 264 |
| 180 | Baréin | 5,46 | 243 |
| 181 | Turkmenistán | 4,96 | 232 |
| 182 | Emiratos Árabes Unidos | 4,57 | 223 |
| 183 | Túnez | 4,43 | 219 |
| 184 | Pakistán | 4,14 | 212 |
| 185 | Tayikistán | 3,06 | 182 |
| 186 | Chad | 2,87 | 176 |
| 187 | Siria | 2,87 | 176 |
| 188 | Aruba | 2,72 | 172 |
| 189 | Afganistán | 1,85 | 142 |
| 190 | Palestina | 1,84 | 141 |
| 191 | Irak | 1,6 | 132 |
| 192 | Malta | 1,47 | 126 |
| 193 | Kiribati | 1,32 | 120 |
| 194 | Kazajistán | 1,3 | 119 |
| 195 | Arabia Saudita | 1,29 | 118 |
| 196 | Lesoto | 1,14 | 111 |
| 197 | Yemen | 1,04 | 106 |
| 198 | Mauritania | 0,99 | 104 |
| 199 | Níger | 0,83 | 95 |
| 200 | Jordania | 0,8 | 93 |
| 201 | Argelia | 0,71 | 88 |
| 202 | Islandia | 0,61 | 81 |
| 203 | Kuwait | 0,35 | 62 |
| 204 | Yibuti | 0,26 | 53 |
| 205 | Curazao | 0,16 | 42 |
| 206 | Libia | 0,12 | 36 |
| 207 | Catar | 0,12 | 36 |
| 208 | Islas Feroe | 0,06 | 26 |
| 209 | Omán | 0,01 | 10 |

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

## 💻 ¿Dónde son eléctricos más autos nuevos?

- Tipo: por país · % de los autos nuevos vendidos que son eléctricos (incluye híbridos enchufables) · por persona
- Fuente: Agencia Internacional de Energía, Global EV Outlook (2025), vía Our World in Data

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Noruega | 97 | 1000 |
| 2 | Dinamarca | 71 | 856 |
| 3 | Nepal | 68 | 837 |
| 4 | Islandia | 62 | 799 |
| 5 | Suecia | 61 | 793 |
| 6 | Países Bajos | 58 | 773 |
| 7 | Finlandia | 57 | 767 |
| 8 | China | 53 | 739 |
| 9 | Bélgica | 44 | 674 |
| 10 | Vietnam | 40 | 642 |
| 11 | Portugal | 38 | 626 |
| 12 | Singapur | 37 | 618 |
| 13 | Laos | 36 | 609 |
| 14 | Luxemburgo | 35 | 601 |
| 15 | Reino Unido | 35 | 601 |
| 16 | Irlanda | 34 | 592 |
| 17 | Suiza | 34 | 592 |
| 18 | Austria | 31 | 565 |
| 19 | Alemania | 30 | 556 |
| 20 | Francia | 26 | 518 |
| 21 | Tailandia | 23 | 487 |
| 22 | Turquía | 22 | 476 |
| 23 | Israel | 21 | 465 |
| 24 | España | 20 | 454 |
| 25 | Letonia | 19 | 443 |
| 26 | Lituania | 18 | 431 |
| 27 | Costa Rica | 17 | 419 |
| 28 | Estonia | 17 | 419 |
| 29 | Australia | 15 | 393 |
| 30 | Chipre | 15 | 393 |
| 31 | Indonesia | 15 | 393 |
| 32 | Eslovenia | 15 | 393 |
| 33 | Grecia | 14 | 380 |
| 34 | Hungría | 14 | 380 |
| 35 | Polonia | 14 | 380 |
| 36 | Italia | 13 | 366 |
| 37 | Jordania | 12 | 352 |
| 38 | Nueva Zelanda | 12 | 352 |
| 39 | Canadá | 11 | 337 |
| 40 | Corea del Sur | 11 | 337 |
| 41 | Colombia | 10 | 321 |
| 42 | República Checa | 10 | 321 |
| 43 | Filipinas | 10 | 321 |
| 44 | Estados Unidos | 10 | 321 |
| 45 | Eslovaquia | 9,1 | 306 |
| 46 | Brasil | 9 | 305 |
| 47 | Emiratos Árabes Unidos | 9 | 305 |
| 48 | Malasia | 7 | 269 |
| 49 | México | 7 | 269 |
| 50 | Bulgaria | 6 | 249 |
| 51 | Uzbekistán | 6 | 249 |
| 52 | Rumania | 5,6 | 240 |
| 53 | Croacia | 5,4 | 236 |
| 54 | Camboya | 5 | 227 |
| 55 | Seychelles | 5 | 227 |
| 56 | Chile | 4 | 203 |
| 57 | India | 4 | 203 |
| 58 | Japón | 3 | 176 |
| 59 | Rusia | 2 | 144 |
| 60 | Sudáfrica | 0,9 | 96 |

## 💻 ¿Dónde se invierte más en investigación?

- Tipo: por país · % del PIB invertido en investigación y desarrollo · por persona
- Fuente: UNESCO / Banco Mundial (último dato de cada país desde 2015), vía Our World in Data

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Israel | 6,35 | 1000 |
| 2 | Liechtenstein | 6,01 | 973 |
| 3 | Corea del Sur | 4,94 | 882 |
| 4 | Suecia | 3,6 | 753 |
| 5 | Estados Unidos | 3,45 | 737 |
| 6 | Japón | 3,44 | 736 |
| 7 | Bélgica | 3,27 | 718 |
| 8 | Austria | 3,26 | 717 |
| 9 | Suiza | 3,22 | 712 |
| 10 | Alemania | 3,15 | 704 |
| 11 | Finlandia | 3,09 | 698 |
| 12 | Dinamarca | 3,05 | 693 |
| 13 | Reino Unido | 2,68 | 650 |
| 14 | Islandia | 2,64 | 645 |
| 15 | China | 2,58 | 637 |
| 16 | Países Bajos | 2,27 | 598 |
| 17 | Francia | 2,18 | 586 |
| 18 | Eslovenia | 2,13 | 579 |
| 19 | Australia | 1,86 | 541 |
| 20 | Noruega | 1,85 | 540 |
| 21 | Estonia | 1,84 | 538 |
| 22 | República Checa | 1,83 | 537 |
| 23 | Singapur | 1,81 | 534 |
| 24 | Canadá | 1,79 | 531 |
| 25 | Portugal | 1,69 | 516 |
| 26 | Irlanda | 1,59 | 500 |
| 27 | Polonia | 1,56 | 496 |
| 28 | Nueva Zelanda | 1,55 | 494 |
| 29 | Grecia | 1,49 | 484 |
| 30 | España | 1,49 | 484 |
| 31 | Emiratos Árabes Unidos | 1,49 | 484 |
| 32 | Turquía | 1,42 | 473 |
| 33 | Croacia | 1,39 | 468 |
| 34 | Hungría | 1,38 | 466 |
| 35 | Italia | 1,38 | 466 |
| 36 | Brasil | 1,19 | 433 |
| 37 | Hong Kong | 1,13 | 422 |
| 38 | Luxemburgo | 1,07 | 410 |
| 39 | Lituania | 1,05 | 407 |
| 40 | Eslovaquia | 1,03 | 403 |
| 41 | Egipto | 1,02 | 401 |
| 42 | Malasia | 1,01 | 399 |
| 43 | Rusia | 0,94 | 385 |
| 44 | Serbia | 0,94 | 385 |
| 45 | Tailandia | 0,94 | 385 |
| 46 | Letonia | 0,82 | 359 |
| 47 | Kenia | 0,81 | 357 |
| 48 | Bulgaria | 0,79 | 353 |
| 49 | Ruanda | 0,78 | 350 |
| 50 | Túnez | 0,75 | 344 |
| 51 | Irán | 0,73 | 339 |
| 52 | Jordania | 0,7 | 332 |
| 53 | Uruguay | 0,7 | 332 |
| 54 | Chipre | 0,68 | 327 |
| 55 | Catar | 0,68 | 327 |
| 56 | India | 0,65 | 320 |
| 57 | Malta | 0,65 | 320 |
| 58 | Namibia | 0,65 | 320 |
| 59 | Arabia Saudita | 0,64 | 317 |
| 60 | Sudáfrica | 0,61 | 310 |
| 61 | Argentina | 0,6 | 307 |
| 62 | Bielorrusia | 0,59 | 305 |
| 63 | Senegal | 0,58 | 302 |
| 64 | Rumania | 0,52 | 286 |
| 65 | Argelia | 0,44 | 263 |
| 66 | Cuba | 0,44 | 263 |
| 67 | Uganda | 0,44 | 263 |
| 68 | Puerto Rico | 0,43 | 260 |
| 69 | R. D. del Congo | 0,41 | 254 |
| 70 | Vietnam | 0,41 | 254 |
| 71 | Chile | 0,39 | 248 |
| 72 | Omán | 0,39 | 248 |
| 73 | República del Congo | 0,38 | 245 |
| 74 | Macedonia del Norte | 0,37 | 241 |
| 75 | Ucrania | 0,37 | 241 |
| 76 | Montenegro | 0,36 | 238 |
| 77 | Costa Rica | 0,34 | 231 |
| 78 | Macao | 0,31 | 221 |
| 79 | Mozambique | 0,31 | 221 |
| 80 | Armenia | 0,29 | 214 |
| 81 | Colombia | 0,29 | 214 |
| 82 | Brunéi | 0,28 | 210 |
| 83 | Suazilandia | 0,28 | 210 |
| 84 | Indonesia | 0,28 | 210 |
| 85 | Nigeria | 0,28 | 210 |
| 86 | Filipinas | 0,28 | 210 |
| 87 | Etiopía | 0,27 | 206 |
| 88 | Georgia | 0,26 | 202 |
| 89 | Mauricio | 0,26 | 202 |
| 90 | México | 0,25 | 198 |
| 91 | Bermudas | 0,23 | 190 |
| 92 | Chad | 0,23 | 190 |
| 93 | Moldavia | 0,22 | 186 |
| 94 | Togo | 0,22 | 186 |
| 95 | Azerbaiyán | 0,21 | 182 |
| 96 | Bosnia y Herzegovina | 0,21 | 182 |
| 97 | Burundi | 0,21 | 182 |
| 98 | Albania | 0,2 | 177 |
| 99 | Panamá | 0,2 | 177 |
| 100 | Seychelles | 0,2 | 177 |
| 101 | Baréin | 0,19 | 173 |
| 102 | Malaui | 0,18 | 168 |
| 103 | Perú | 0,18 | 168 |
| 104 | Andorra | 0,16 | 159 |
| 105 | Kazajistán | 0,16 | 159 |
| 106 | Pakistán | 0,16 | 159 |
| 107 | Malí | 0,15 | 154 |
| 108 | Paraguay | 0,14 | 148 |
| 109 | Nicaragua | 0,11 | 132 |
| 110 | Sri Lanka | 0,11 | 132 |
| 111 | Bután | 0,1 | 125 |
| 112 | Burkina Faso | 0,1 | 125 |
| 113 | El Salvador | 0,1 | 125 |
| 114 | Uzbekistán | 0,1 | 125 |
| 115 | Camboya | 0,09 | 119 |
| 116 | Kuwait | 0,09 | 119 |
| 117 | Lesoto | 0,09 | 119 |
| 118 | Tayikistán | 0,09 | 119 |
| 119 | Turkmenistán | 0,09 | 119 |
| 120 | Mongolia | 0,08 | 112 |
| 121 | Costa de Marfil | 0,07 | 105 |
| 122 | Gambia | 0,07 | 105 |
| 123 | Bolivia | 0,06 | 97 |
| 124 | Honduras | 0,06 | 97 |
| 125 | Kirguistán | 0,05 | 89 |
| 126 | Trinidad y Tobago | 0,05 | 89 |
| 127 | Irak | 0,04 | 79 |
| 128 | Siria | 0,04 | 79 |
| 129 | Angola | 0,03 | 69 |
| 130 | Papúa Nueva Guinea | 0,03 | 69 |
| 131 | Birmania | 0,02 | 56 |
| 132 | Guatemala | 0,01 | 40 |
| 133 | Madagascar | 0,01 | 40 |
| 134 | Mauritania | 0,01 | 40 |

## 💻 ¿Dónde se registran más patentes?

- Tipo: por país · solicitudes de patentes de residentes por año (2021)
- Fuente: OMPI / Banco Mundial (2021), vía Our World in Data

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | China | 1.426.644 | 1000 |
| 2 | Estados Unidos | 262.244 | 429 |
| 3 | Japón | 222.452 | 395 |
| 4 | Corea del Sur | 186.245 | 361 |
| 5 | Alemania | 39.822 | 167 |
| 6 | India | 26.267 | 136 |
| 7 | Rusia | 19.569 | 117 |
| 8 | Francia | 13.386 | 97 |
| 9 | Reino Unido | 11.592 | 90 |
| 10 | Italia | 10.281 | 85 |
| 11 | Irán | 10.210 | 85 |
| 12 | Turquía | 8.234 | 76 |
| 13 | Corea del Norte | 6.937 | 70 |
| 14 | Canadá | 4.710 | 57 |
| 15 | Brasil | 4.666 | 57 |
| 16 | Polonia | 3.377 | 49 |
| 17 | Australia | 2.966 | 46 |
| 18 | Países Bajos | 2.080 | 38 |
| 19 | Singapur | 2.024 | 38 |
| 20 | Austria | 1.872 | 36 |
| 21 | Sudáfrica | 1.804 | 36 |
| 22 | Suecia | 1.771 | 35 |
| 23 | Israel | 1.592 | 33 |
| 24 | Finlandia | 1.557 | 33 |
| 25 | Arabia Saudita | 1.398 | 31 |
| 26 | Indonesia | 1.397 | 31 |
| 27 | España | 1.308 | 30 |
| 28 | Ucrania | 1.302 | 30 |
| 29 | Suiza | 1.288 | 30 |
| 30 | México | 1.117 | 28 |
| 31 | Dinamarca | 1.090 | 28 |
| 32 | Vietnam | 1.066 | 27 |
| 33 | Noruega | 946 | 26 |
| 34 | Malasia | 883 | 25 |
| 35 | Egipto | 881 | 25 |
| 36 | Tailandia | 867 | 25 |
| 37 | Kazajistán | 803 | 24 |
| 38 | Bélgica | 799 | 24 |
| 39 | Rumania | 772 | 23 |
| 40 | Portugal | 711 | 22 |
| 41 | Irak | 635 | 21 |
| 42 | República Checa | 541 | 19 |
| 43 | Filipinas | 490 | 19 |
| 44 | Hungría | 433 | 17 |
| 45 | Colombia | 432 | 17 |
| 46 | Pakistán | 426 | 17 |
| 47 | Uzbekistán | 413 | 17 |
| 48 | Nigeria | 410 | 17 |
| 49 | Argentina | 406 | 17 |
| 50 | Chile | 402 | 17 |
| 51 | Hong Kong | 401 | 17 |
| 52 | Grecia | 394 | 17 |
| 53 | Nueva Zelanda | 330 | 15 |
| 54 | Bielorrusia | 276 | 14 |
| 55 | Argelia | 268 | 14 |
| 56 | Sri Lanka | 266 | 14 |
| 57 | Marruecos | 254 | 13 |
| 58 | Eslovenia | 222 | 12 |
| 59 | Túnez | 180 | 11 |
| 60 | Bulgaria | 165 | 11 |
| 61 | Kenia | 160 | 11 |
| 62 | Sudán | 153 | 10 |
| 63 | Eslovaquia | 146 | 10 |
| 64 | Serbia | 138 | 10 |
| 65 | Azerbaiyán | 119 | 9 |
| 66 | Luxemburgo | 112 | 9 |
| 67 | Líbano | 110 | 9 |
| 68 | Mongolia | 109 | 9 |
| 69 | Letonia | 104 | 9 |
| 70 | Siria | 102 | 8 |
| 71 | Venezuela | 96 | 8 |
| 72 | Perú | 94 | 8 |
| 73 | Georgia | 90 | 8 |
| 74 | Kirguistán | 83 | 8 |
| 75 | Lituania | 81 | 8 |
| 76 | Croacia | 77 | 7 |
| 77 | Irlanda | 75 | 7 |
| 78 | Bangladés | 74 | 7 |
| 79 | Barbados | 73 | 7 |
| 80 | R. D. del Congo | 72 | 7 |
| 81 | Emiratos Árabes Unidos | 69 | 7 |
| 82 | Moldavia | 64 | 7 |
| 83 | Bosnia y Herzegovina | 53 | 6 |
| 84 | Catar | 47 | 6 |
| 85 | Macedonia del Norte | 42 | 5 |
| 86 | Armenia | 40 | 5 |
| 87 | Guyana | 40 | 5 |
| 88 | Ecuador | 35 | 5 |
| 89 | Panamá | 35 | 5 |
| 90 | Islandia | 34 | 5 |
| 91 | Mozambique | 30 | 5 |
| 92 | Omán | 30 | 5 |
| 93 | Estonia | 25 | 4 |
| 94 | Jordania | 25 | 4 |
| 95 | Albania | 23 | 4 |
| 96 | Uruguay | 23 | 4 |
| 97 | Cuba | 21 | 4 |
| 98 | Nepal | 20 | 4 |
| 99 | Yemen | 20 | 4 |
| 100 | Jamaica | 16 | 3 |
| 101 | Costa Rica | 15 | 3 |
| 102 | Ruanda | 14 | 3 |
| 103 | Uganda | 14 | 3 |
| 104 | Zambia | 13 | 3 |
| 105 | Ghana | 12 | 3 |
| 106 | Paraguay | 10 | 3 |
| 107 | Guatemala | 9 | 3 |
| 108 | Honduras | 8 | 2 |
| 109 | Namibia | 8 | 2 |
| 110 | Zimbabue | 8 | 2 |
| 111 | República Dominicana | 7 | 2 |
| 112 | San Marino | 7 | 2 |
| 113 | Etiopía | 6 | 2 |
| 114 | Madagascar | 6 | 2 |
| 115 | Mauricio | 6 | 2 |
| 116 | Antigua y Barbuda | 5 | 2 |
| 117 | Bolivia | 5 | 2 |
| 118 | Malta | 5 | 2 |
| 119 | Mónaco | 5 | 2 |
| 120 | Montenegro | 5 | 2 |
| 121 | Bahamas | 4 | 2 |
| 122 | Andorra | 3 | 1 |
| 123 | Baréin | 3 | 1 |
| 124 | Botsuana | 3 | 1 |
| 125 | Yibuti | 3 | 1 |
| 126 | Malaui | 3 | 1 |
| 127 | Seychelles | 3 | 1 |
| 128 | Angola | 2 | 1 |
| 129 | Brunéi | 2 | 1 |
| 130 | Burundi | 2 | 1 |
| 131 | El Salvador | 2 | 1 |
| 132 | Macao | 2 | 1 |
| 133 | Santa Lucía | 2 | 1 |
| 134 | Trinidad y Tobago | 2 | 1 |
| 135 | Bután | 1 | 1 |
| 136 | Camboya | 1 | 1 |
| 137 | Cabo Verde | 1 | 1 |
| 138 | Chipre | 1 | 1 |
| 139 | Kuwait | 1 | 1 |
| 140 | Laos | 1 | 1 |
| 141 | Lesoto | 1 | 1 |
| 142 | Papúa Nueva Guinea | 1 | 1 |
| 143 | Samoa | 1 | 1 |
| 144 | Tayikistán | 1 | 1 |
| 145 | Tanzania | 1 | 1 |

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

## 🎭 ¿Dónde es más alta la gente?

- Tipo: por país · estatura promedio de hombres y mujeres, en cm (nacidos en 1996) · por persona · piso 150
- Fuente: NCD-RisC (Imperial College), estatura a los 18 años de los nacidos en 1996, vía Our World in Data

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Países Bajos | 175,6 | 1000 |
| 2 | Letonia | 175,6 | 1000 |
| 3 | Estonia | 175,1 | 990 |
| 4 | Dinamarca | 174,3 | 974 |
| 5 | República Checa | 174,3 | 974 |
| 6 | Serbia | 174,1 | 970 |
| 7 | Bélgica | 173,6 | 960 |
| 8 | Eslovaquia | 173,5 | 958 |
| 9 | Bosnia y Herzegovina | 173,4 | 956 |
| 10 | Croacia | 173,2 | 952 |
| 11 | Islandia | 173,2 | 952 |
| 12 | Alemania | 172,9 | 946 |
| 13 | Eslovenia | 172,9 | 946 |
| 14 | Lituania | 172,8 | 944 |
| 15 | Noruega | 172,7 | 942 |
| 16 | Suecia | 172,7 | 942 |
| 17 | Finlandia | 172,7 | 942 |
| 18 | Australia | 172,5 | 938 |
| 19 | Ucrania | 172,4 | 935 |
| 20 | Bielorrusia | 172,4 | 935 |
| 21 | Francia | 172,3 | 933 |
| 22 | Irlanda | 172 | 927 |
| 23 | Montenegro | 171,6 | 919 |
| 24 | Bulgaria | 171,5 | 916 |
| 25 | Nueva Zelanda | 171,3 | 912 |
| 26 | Italia | 171,2 | 910 |
| 27 | Luxemburgo | 171,1 | 908 |
| 28 | Grecia | 171,1 | 908 |
| 29 | Tonga | 171,1 | 908 |
| 30 | Canadá | 171 | 906 |
| 31 | Austria | 171 | 906 |
| 32 | Polinesia Francesa | 171 | 906 |
| 33 | Polonia | 171 | 906 |
| 34 | Suiza | 170,9 | 904 |
| 35 | Reino Unido | 170,9 | 904 |
| 36 | Rusia | 170,9 | 904 |
| 37 | Granada | 170,7 | 899 |
| 38 | Barbados | 170,6 | 897 |
| 39 | Hungría | 170,5 | 895 |
| 40 | Estados Unidos | 170,3 | 890 |
| 41 | Dominica | 170,3 | 890 |
| 42 | Samoa Estadounidense | 170,3 | 890 |
| 43 | Niue | 170,3 | 890 |
| 44 | España | 170 | 884 |
| 45 | Andorra | 169,5 | 873 |
| 46 | Moldavia | 169,4 | 871 |
| 47 | Israel | 169,3 | 868 |
| 48 | Macedonia del Norte | 169,1 | 864 |
| 49 | Islas Cook | 169 | 862 |
| 50 | Jamaica | 168,8 | 857 |
| 51 | Rumania | 168,7 | 855 |
| 52 | Georgia | 168,7 | 855 |
| 53 | Chipre | 168,6 | 852 |
| 54 | Corea del Sur | 168,6 | 852 |
| 55 | Líbano | 168,4 | 848 |
| 56 | Groenlandia | 168,2 | 843 |
| 57 | Samoa | 168,2 | 843 |
| 58 | Seychelles | 168,2 | 843 |
| 59 | Taiwán | 168 | 839 |
| 60 | Portugal | 168 | 839 |
| 61 | Fiyi | 167,8 | 834 |
| 62 | Libia | 167,8 | 834 |
| 63 | Uruguay | 167,8 | 834 |
| 64 | Senegal | 167,8 | 834 |
| 65 | Albania | 167,6 | 829 |
| 66 | Turquía | 167,4 | 824 |
| 67 | Cabo Verde | 167,4 | 824 |
| 68 | Trinidad y Tobago | 167,2 | 820 |
| 69 | Brasil | 167,2 | 820 |
| 70 | Túnez | 167,1 | 817 |
| 71 | Malta | 167,1 | 817 |
| 72 | Santa Lucía | 167,1 | 817 |
| 73 | Argentina | 166,9 | 813 |
| 74 | Turkmenistán | 166,8 | 810 |
| 75 | San Vicente y las Granadinas | 166,7 | 808 |
| 76 | Bahamas | 166,7 | 808 |
| 77 | Surinam | 166,7 | 808 |
| 78 | Antigua y Barbuda | 166,7 | 808 |
| 79 | Bermudas | 166,7 | 808 |
| 80 | Irán | 166,6 | 805 |
| 81 | Botsuana | 166,5 | 803 |
| 82 | Singapur | 166,4 | 800 |
| 83 | Hong Kong | 166,3 | 798 |
| 84 | Paraguay | 166,3 | 798 |
| 85 | República Dominicana | 165,9 | 788 |
| 86 | Kuwait | 165,8 | 786 |
| 87 | China | 165,8 | 786 |
| 88 | Malí | 165,8 | 786 |
| 89 | Haití | 165,7 | 783 |
| 90 | Puerto Rico | 165,6 | 781 |
| 91 | Chile | 165,6 | 781 |
| 92 | Corea del Norte | 165,5 | 778 |
| 93 | Palestina | 165,4 | 776 |
| 94 | Kazajistán | 165,4 | 776 |
| 95 | Kirguistán | 165,3 | 773 |
| 96 | Chad | 165,3 | 773 |
| 97 | Armenia | 165 | 765 |
| 98 | Cuba | 165 | 765 |
| 99 | Jordania | 164,9 | 763 |
| 100 | Catar | 164,9 | 763 |
| 101 | Burkina Faso | 164,8 | 760 |
| 102 | Japón | 164,6 | 755 |
| 103 | Emiratos Árabes Unidos | 164,6 | 755 |
| 104 | Irak | 164,6 | 755 |
| 105 | Argelia | 164,6 | 755 |
| 106 | Venezuela | 164,5 | 753 |
| 107 | Siria | 164,5 | 753 |
| 108 | San Cristóbal y Nieves | 164,4 | 750 |
| 109 | Tayikistán | 164,3 | 747 |
| 110 | Marruecos | 164,1 | 742 |
| 111 | Guyana | 164,1 | 742 |
| 112 | Azerbaiyán | 164 | 740 |
| 113 | Mauricio | 163,9 | 737 |
| 114 | Kenia | 163,9 | 737 |
| 115 | Tuvalu | 163,9 | 737 |
| 116 | Uzbekistán | 163,6 | 729 |
| 117 | Mongolia | 163,6 | 729 |
| 118 | Tailandia | 163,5 | 726 |
| 119 | Ghana | 163,4 | 723 |
| 120 | Zimbabue | 163,4 | 723 |
| 121 | Suazilandia | 163,4 | 723 |
| 122 | Gabón | 163,4 | 723 |
| 123 | Togo | 163,3 | 721 |
| 124 | Camerún | 163,3 | 721 |
| 125 | Colombia | 163,2 | 718 |
| 126 | Omán | 163,2 | 718 |
| 127 | Gambia | 163,2 | 718 |
| 128 | Kiribati | 163,1 | 715 |
| 129 | Vanuatu | 163,1 | 715 |
| 130 | Guinea-Bisáu | 163,1 | 715 |
| 131 | Santo Tomé y Príncipe | 163,1 | 715 |
| 132 | Níger | 163 | 713 |
| 133 | México | 162,9 | 710 |
| 134 | Namibia | 162,9 | 710 |
| 135 | Belice | 162,8 | 707 |
| 136 | Costa Rica | 162,7 | 704 |
| 137 | Guinea | 162,7 | 704 |
| 138 | República del Congo | 162,5 | 699 |
| 139 | Eritrea | 162,4 | 696 |
| 140 | Sudáfrica | 162,4 | 696 |
| 141 | República Centroafricana | 162,4 | 696 |
| 142 | Estados Federados de Micronesia | 162,3 | 693 |
| 143 | Guinea Ecuatorial | 162,3 | 693 |
| 144 | Angola | 162,3 | 693 |
| 145 | Costa de Marfil | 162,3 | 693 |
| 146 | El Salvador | 162,2 | 690 |
| 147 | Baréin | 162,2 | 690 |
| 148 | Malasia | 162,1 | 687 |
| 149 | Panamá | 162 | 685 |
| 150 | Palaos | 162 | 685 |
| 151 | Egipto | 162 | 685 |
| 152 | Arabia Saudita | 161,8 | 679 |
| 153 | Benín | 161,6 | 673 |
| 154 | Maldivas | 161,4 | 667 |
| 155 | Sudán | 161,3 | 664 |
| 156 | Somalia | 161,3 | 664 |
| 157 | Yibuti | 161,3 | 664 |
| 158 | Zambia | 161,2 | 661 |
| 159 | Uganda | 161,2 | 661 |
| 160 | Nigeria | 161,1 | 658 |
| 161 | R. D. del Congo | 161 | 656 |
| 162 | Etiopía | 161 | 656 |
| 163 | Nauru | 160,9 | 653 |
| 164 | Comoras | 160,9 | 653 |
| 165 | Ecuador | 160,7 | 647 |
| 166 | Lesoto | 160,7 | 647 |
| 167 | Nicaragua | 160,6 | 643 |
| 168 | Sierra Leona | 160,5 | 640 |
| 169 | Mauritania | 160,5 | 640 |
| 170 | Pakistán | 160,4 | 637 |
| 171 | Bolivia | 160,4 | 637 |
| 172 | Burundi | 160,3 | 634 |
| 173 | Tanzania | 160,3 | 634 |
| 174 | Afganistán | 160,2 | 631 |
| 175 | Honduras | 160,1 | 628 |
| 176 | Sri Lanka | 160,1 | 628 |
| 177 | Liberia | 159,7 | 616 |
| 178 | Bután | 159,5 | 609 |
| 179 | Brunéi | 159,5 | 609 |
| 180 | Birmania | 159,5 | 609 |
| 181 | Mozambique | 159,4 | 606 |
| 182 | Islas Salomón | 159,3 | 603 |
| 183 | Papúa Nueva Guinea | 159,2 | 599 |
| 184 | Perú | 159,1 | 596 |
| 185 | Vietnam | 159 | 593 |
| 186 | India | 158,8 | 586 |
| 187 | Ruanda | 158,7 | 583 |
| 188 | Malaui | 158,3 | 569 |
| 189 | Indonesia | 158,2 | 566 |
| 190 | Camboya | 158,1 | 562 |
| 191 | Bangladés | 157,3 | 534 |
| 192 | Islas Marshall | 157,1 | 527 |
| 193 | Yemen | 156,9 | 519 |
| 194 | Nepal | 156,6 | 508 |
| 195 | Guatemala | 156,4 | 500 |
| 196 | Filipinas | 156,4 | 500 |
| 197 | Madagascar | 156,4 | 500 |
| 198 | Laos | 155,9 | 480 |
| 199 | Timor Oriental | 155,5 | 464 |

## 🎭 ¿Dónde vive más la gente?

- Tipo: por país · esperanza de vida al nacer, en años (2023) · por persona · piso 55
- Fuente: ONU, World Population Prospects (2023), vía Our World in Data

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Mónaco | 86,4 | 1000 |
| 2 | San Marino | 85,7 | 989 |
| 3 | Hong Kong | 85,5 | 986 |
| 4 | Japón | 84,7 | 973 |
| 5 | Corea del Sur | 84,3 | 966 |
| 6 | San Bartolomé | 84,3 | 966 |
| 7 | Polinesia Francesa | 84,1 | 963 |
| 8 | Andorra | 84 | 961 |
| 9 | Suiza | 84 | 961 |
| 10 | Australia | 83,9 | 959 |
| 11 | Singapur | 83,7 | 956 |
| 12 | Italia | 83,7 | 956 |
| 13 | España | 83,7 | 956 |
| 14 | Liechtenstein | 83,6 | 954 |
| 15 | Francia | 83,3 | 949 |
| 16 | Noruega | 83,3 | 949 |
| 17 | Malta | 83,3 | 949 |
| 18 | Guernsey | 83,3 | 949 |
| 19 | Suecia | 83,3 | 949 |
| 20 | Macao | 83,1 | 946 |
| 21 | Ciudad del Vaticano | 83 | 944 |
| 22 | Emiratos Árabes Unidos | 82,9 | 943 |
| 23 | Islandia | 82,7 | 939 |
| 24 | Canadá | 82,6 | 938 |
| 25 | Irlanda | 82,4 | 934 |
| 26 | Israel | 82,4 | 934 |
| 27 | Catar | 82,4 | 934 |
| 28 | Portugal | 82,4 | 934 |
| 29 | Bermudas | 82,3 | 932 |
| 30 | Luxemburgo | 82,2 | 931 |
| 31 | Países Bajos | 82,2 | 931 |
| 32 | Bélgica | 82,1 | 929 |
| 33 | Nueva Zelanda | 82,1 | 929 |
| 34 | Austria | 82 | 927 |
| 35 | Dinamarca | 81,9 | 926 |
| 36 | Finlandia | 81,9 | 926 |
| 37 | Grecia | 81,9 | 926 |
| 38 | Puerto Rico | 81,7 | 922 |
| 39 | Chipre | 81,7 | 922 |
| 40 | Eslovenia | 81,6 | 920 |
| 41 | Alemania | 81,4 | 917 |
| 42 | Reino Unido | 81,3 | 915 |
| 43 | Baréin | 81,3 | 915 |
| 44 | Chile | 81,2 | 913 |
| 45 | Maldivas | 81 | 910 |
| 46 | Isla de Man | 81 | 910 |
| 47 | Costa Rica | 80,8 | 906 |
| 48 | Taiwán | 80,6 | 903 |
| 49 | Kuwait | 80,4 | 899 |
| 50 | Islas Caimán | 80,4 | 899 |
| 51 | San Martín | 80,2 | 896 |
| 52 | Islas Feroe | 80,2 | 896 |
| 53 | Omán | 80 | 892 |
| 54 | República Checa | 79,8 | 889 |
| 55 | Jersey | 79,7 | 887 |
| 56 | Albania | 79,6 | 885 |
| 57 | Panamá | 79,6 | 885 |
| 58 | Anguila | 79,3 | 880 |
| 59 | Estados Unidos | 79,3 | 880 |
| 60 | Islas Malvinas | 79,2 | 878 |
| 61 | Estonia | 79,2 | 878 |
| 62 | Islas Marianas del Norte | 78,8 | 871 |
| 63 | Nueva Caledonia | 78,8 | 871 |
| 64 | Arabia Saudita | 78,7 | 869 |
| 65 | Polonia | 78,6 | 867 |
| 66 | Wallis y Futuna | 78,6 | 867 |
| 67 | Croacia | 78,6 | 867 |
| 68 | Eslovaquia | 78,3 | 861 |
| 69 | Uruguay | 78,1 | 858 |
| 70 | Cuba | 78,1 | 858 |
| 71 | Islas Turcas y Caicos | 78 | 856 |
| 72 | China | 78 | 856 |
| 73 | Bosnia y Herzegovina | 77,8 | 852 |
| 74 | Líbano | 77,8 | 852 |
| 75 | Jordania | 77,8 | 852 |
| 76 | Perú | 77,7 | 850 |
| 77 | Colombia | 77,7 | 850 |
| 78 | Irán | 77,7 | 850 |
| 79 | Antigua y Barbuda | 77,6 | 848 |
| 80 | Sri Lanka | 77,5 | 846 |
| 81 | Argentina | 77,4 | 845 |
| 82 | Ecuador | 77,4 | 845 |
| 83 | Macedonia del Norte | 77,4 | 845 |
| 84 | Islas Vírgenes Británicas | 77,3 | 843 |
| 85 | Guam | 77,2 | 841 |
| 86 | Turquía | 77,2 | 841 |
| 87 | Montenegro | 77,1 | 839 |
| 88 | Hungría | 77 | 837 |
| 89 | Curazao | 76,8 | 833 |
| 90 | Isla Santa Elena | 76,8 | 833 |
| 91 | Serbia | 76,8 | 833 |
| 92 | San Pedro y Miquelón | 76,8 | 833 |
| 93 | Malasia | 76,7 | 831 |
| 94 | Túnez | 76,5 | 827 |
| 95 | Tailandia | 76,4 | 826 |
| 96 | San Martín | 76,4 | 826 |
| 97 | Aruba | 76,3 | 824 |
| 98 | Argelia | 76,3 | 824 |
| 99 | Letonia | 76,2 | 822 |
| 100 | Montserrat | 76,2 | 822 |
| 101 | Barbados | 76,2 | 822 |
| 102 | Cabo Verde | 76,1 | 820 |
| 103 | Lituania | 76 | 818 |
| 104 | Rumania | 75,9 | 816 |
| 105 | Brasil | 75,8 | 814 |
| 106 | Armenia | 75,7 | 812 |
| 107 | Bulgaria | 75,6 | 810 |
| 108 | Islas Vírgenes de los Estados Unidos | 75,5 | 808 |
| 109 | Brunéi | 75,3 | 804 |
| 110 | Marruecos | 75,3 | 804 |
| 111 | Islas Cook | 75,3 | 804 |
| 112 | Granada | 75,2 | 802 |
| 113 | México | 75,1 | 800 |
| 114 | Nicaragua | 75 | 798 |
| 115 | Mauricio | 74,9 | 796 |
| 116 | Bangladés | 74,7 | 792 |
| 117 | Vietnam | 74,6 | 790 |
| 118 | Bahamas | 74,5 | 788 |
| 119 | Georgia | 74,5 | 788 |
| 120 | Azerbaiyán | 74,4 | 786 |
| 121 | Bielorrusia | 74,4 | 786 |
| 122 | Kazajistán | 74,4 | 786 |
| 123 | Paraguay | 73,8 | 774 |
| 124 | República Dominicana | 73,7 | 772 |
| 125 | Corea del Norte | 73,6 | 770 |
| 126 | Surinam | 73,6 | 770 |
| 127 | Belice | 73,6 | 770 |
| 128 | Trinidad y Tobago | 73,5 | 768 |
| 129 | Ucrania | 73,4 | 765 |
| 130 | Rusia | 73,2 | 761 |
| 131 | Bután | 73 | 757 |
| 132 | Tonga | 72,9 | 755 |
| 133 | Honduras | 72,9 | 755 |
| 134 | Seychelles | 72,9 | 755 |
| 135 | Samoa Estadounidense | 72,8 | 753 |
| 136 | Santa Lucía | 72,7 | 751 |
| 137 | Guatemala | 72,6 | 749 |
| 138 | Venezuela | 72,5 | 747 |
| 139 | Uzbekistán | 72,4 | 744 |
| 140 | Irak | 72,3 | 742 |
| 141 | San Cristóbal y Nieves | 72,1 | 738 |
| 142 | Siria | 72,1 | 738 |
| 143 | El Salvador | 72,1 | 738 |
| 144 | India | 72 | 736 |
| 145 | Tayikistán | 71,8 | 731 |
| 146 | Mongolia | 71,7 | 729 |
| 147 | Samoa | 71,7 | 729 |
| 148 | Kirguistán | 71,7 | 729 |
| 149 | Egipto | 71,6 | 727 |
| 150 | Jamaica | 71,5 | 725 |
| 151 | Vanuatu | 71,5 | 725 |
| 152 | San Vicente y las Granadinas | 71,2 | 718 |
| 153 | Moldavia | 71,2 | 718 |
| 154 | Indonesia | 71,2 | 718 |
| 155 | Dominica | 71,1 | 716 |
| 156 | Camboya | 70,7 | 707 |
| 157 | Islas Salomón | 70,5 | 703 |
| 158 | Nepal | 70,3 | 698 |
| 159 | Guyana | 70,2 | 696 |
| 160 | Turkmenistán | 70,1 | 693 |
| 161 | Groenlandia | 70,1 | 693 |
| 162 | Niue | 70 | 691 |
| 163 | Filipinas | 69,8 | 687 |
| 164 | Santo Tomé y Príncipe | 69,7 | 684 |
| 165 | Libia | 69,3 | 675 |
| 166 | Yemen | 69,3 | 675 |
| 167 | Palaos | 69,3 | 675 |
| 168 | Botsuana | 69,2 | 672 |
| 169 | Laos | 69 | 668 |
| 170 | Senegal | 68,7 | 661 |
| 171 | Eritrea | 68,6 | 658 |
| 172 | Bolivia | 68,6 | 658 |
| 173 | Mauritania | 68,5 | 656 |
| 174 | Gabón | 68,3 | 651 |
| 175 | Uganda | 68,2 | 648 |
| 176 | Ruanda | 67,8 | 638 |
| 177 | Timor Oriental | 67,7 | 636 |
| 178 | Pakistán | 67,7 | 636 |
| 179 | Namibia | 67,4 | 628 |
| 180 | Malaui | 67,3 | 626 |
| 181 | Fiyi | 67,3 | 626 |
| 182 | Etiopía | 67,3 | 626 |
| 183 | Estados Federados de Micronesia | 67,2 | 623 |
| 184 | Tuvalu | 67,1 | 621 |
| 185 | Tanzania | 67 | 618 |
| 186 | Islas Marshall | 67 | 618 |
| 187 | Birmania | 66,9 | 616 |
| 188 | Comoras | 66,8 | 613 |
| 189 | Kiribati | 66,5 | 605 |
| 190 | Zambia | 66,3 | 600 |
| 191 | Sudán | 66,3 | 600 |
| 192 | Sudáfrica | 66,1 | 595 |
| 193 | Papúa Nueva Guinea | 66,1 | 595 |
| 194 | Afganistán | 66 | 592 |
| 195 | Yibuti | 66 | 592 |
| 196 | Gambia | 65,9 | 589 |
| 197 | República del Congo | 65,8 | 586 |
| 198 | Ghana | 65,5 | 578 |
| 199 | Palestina | 65,2 | 570 |
| 200 | Haití | 64,9 | 562 |
| 201 | Angola | 64,6 | 553 |
| 202 | Suazilandia | 64,1 | 538 |
| 203 | Guinea-Bisáu | 64,1 | 538 |
| 204 | Guinea Ecuatorial | 63,7 | 526 |
| 205 | Camerún | 63,7 | 526 |
| 206 | Burundi | 63,6 | 523 |
| 207 | Kenia | 63,6 | 523 |
| 208 | Madagascar | 63,6 | 523 |
| 209 | Mozambique | 63,6 | 523 |
| 210 | Zimbabue | 62,8 | 498 |
| 211 | Togo | 62,7 | 495 |
| 212 | Liberia | 62,2 | 479 |
| 213 | Nauru | 62,1 | 476 |
| 214 | Costa de Marfil | 61,9 | 469 |
| 215 | R. D. del Congo | 61,9 | 469 |
| 216 | Sierra Leona | 61,8 | 465 |
| 217 | Níger | 61,2 | 444 |
| 218 | Burkina Faso | 61,1 | 441 |
| 219 | Benín | 60,8 | 430 |
| 220 | Guinea | 60,7 | 426 |
| 221 | Malí | 60,4 | 415 |
| 222 | Somalia | 58,8 | 348 |
| 223 | Sudán del Sur | 57,6 | 288 |
| 224 | República Centroafricana | 57,4 | 276 |
| 225 | Lesoto | 57,4 | 276 |
| 226 | Chad | 55,1 | 56 |

## 🎭 ¿Dónde tienen más hijos las mujeres?

- Tipo: por país · hijos por mujer (2023) · por persona
- Fuente: ONU, World Population Prospects (2023), vía Our World in Data

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Somalia | 6,13 | 1000 |
| 2 | Chad | 6,12 | 999 |
| 3 | Níger | 6,06 | 994 |
| 4 | R. D. del Congo | 6,05 | 993 |
| 5 | República Centroafricana | 6,01 | 990 |
| 6 | Malí | 5,61 | 957 |
| 7 | Angola | 5,12 | 914 |
| 8 | Burundi | 4,88 | 892 |
| 9 | Afganistán | 4,84 | 889 |
| 10 | Mozambique | 4,76 | 881 |
| 11 | Mauritania | 4,7 | 876 |
| 12 | Tanzania | 4,61 | 867 |
| 13 | Yemen | 4,59 | 865 |
| 14 | Benín | 4,56 | 862 |
| 15 | Nigeria | 4,48 | 855 |
| 16 | Camerún | 4,32 | 839 |
| 17 | Sudán | 4,32 | 839 |
| 18 | Costa de Marfil | 4,28 | 836 |
| 19 | Uganda | 4,28 | 836 |
| 20 | Guinea | 4,22 | 830 |
| 21 | Burkina Faso | 4,19 | 827 |
| 22 | Togo | 4,19 | 827 |
| 23 | República del Congo | 4,16 | 824 |
| 24 | Zambia | 4,1 | 818 |
| 25 | Guinea Ecuatorial | 4,08 | 816 |
| 26 | Gambia | 4,01 | 809 |
| 27 | Etiopía | 3,99 | 807 |
| 28 | Madagascar | 3,97 | 805 |
| 29 | Liberia | 3,95 | 803 |
| 30 | Comoras | 3,88 | 796 |
| 31 | Sudán del Sur | 3,86 | 794 |
| 32 | Guinea-Bisáu | 3,84 | 791 |
| 33 | Samoa | 3,83 | 790 |
| 34 | Senegal | 3,82 | 789 |
| 35 | Sierra Leona | 3,79 | 786 |
| 36 | Zimbabue | 3,72 | 779 |
| 37 | Eritrea | 3,71 | 778 |
| 38 | Ruanda | 3,7 | 777 |
| 39 | Gabón | 3,65 | 772 |
| 40 | Malaui | 3,65 | 772 |
| 41 | Santo Tomé y Príncipe | 3,64 | 771 |
| 42 | Pakistán | 3,6 | 766 |
| 43 | Vanuatu | 3,6 | 766 |
| 44 | Islas Salomón | 3,56 | 762 |
| 45 | Uzbekistán | 3,5 | 756 |
| 46 | Ghana | 3,4 | 745 |
| 47 | Nauru | 3,33 | 737 |
| 48 | Palestina | 3,31 | 735 |
| 49 | Irak | 3,25 | 728 |
| 50 | Kenia | 3,21 | 724 |
| 51 | Namibia | 3,21 | 724 |
| 52 | Tuvalu | 3,21 | 724 |
| 53 | Kiribati | 3,15 | 717 |
| 54 | Tonga | 3,13 | 715 |
| 55 | Papúa Nueva Guinea | 3,1 | 711 |
| 56 | Tayikistán | 3,07 | 708 |
| 57 | Kazajistán | 3,01 | 701 |
| 58 | Islas Marshall | 2,92 | 690 |
| 59 | Israel | 2,83 | 679 |
| 60 | Kirguistán | 2,8 | 676 |
| 61 | Guam | 2,78 | 673 |
| 62 | Argelia | 2,77 | 672 |
| 63 | Egipto | 2,75 | 670 |
| 64 | Suazilandia | 2,75 | 670 |
| 65 | Estados Federados de Micronesia | 2,75 | 670 |
| 66 | Botsuana | 2,73 | 667 |
| 67 | San Martín | 2,72 | 666 |
| 68 | Timor Oriental | 2,71 | 665 |
| 69 | Siria | 2,71 | 665 |
| 70 | Lesoto | 2,69 | 662 |
| 71 | Mongolia | 2,69 | 662 |
| 72 | Turkmenistán | 2,69 | 662 |
| 73 | Haití | 2,66 | 659 |
| 74 | Jordania | 2,64 | 656 |
| 75 | Yibuti | 2,61 | 653 |
| 76 | Camboya | 2,58 | 649 |
| 77 | Bolivia | 2,55 | 645 |
| 78 | Omán | 2,52 | 641 |
| 79 | Niue | 2,51 | 640 |
| 80 | Honduras | 2,5 | 639 |
| 81 | Laos | 2,42 | 628 |
| 82 | Paraguay | 2,42 | 628 |
| 83 | Guyana | 2,41 | 627 |
| 84 | Libia | 2,35 | 619 |
| 85 | Islas Marianas del Norte | 2,35 | 619 |
| 86 | Guatemala | 2,31 | 614 |
| 87 | Samoa Estadounidense | 2,29 | 611 |
| 88 | Fiyi | 2,28 | 610 |
| 89 | Arabia Saudita | 2,28 | 610 |
| 90 | Surinam | 2,25 | 606 |
| 91 | República Dominicana | 2,24 | 604 |
| 92 | Islas Feroe | 2,24 | 604 |
| 93 | Líbano | 2,24 | 604 |
| 94 | Marruecos | 2,23 | 603 |
| 95 | Nicaragua | 2,22 | 602 |
| 96 | Sudáfrica | 2,22 | 602 |
| 97 | Bangladés | 2,16 | 594 |
| 98 | Indonesia | 2,13 | 589 |
| 99 | Seychelles | 2,13 | 589 |
| 100 | Birmania | 2,12 | 588 |
| 101 | Panamá | 2,12 | 588 |
| 102 | Mónaco | 2,11 | 587 |
| 103 | Islas Vírgenes de los Estados Unidos | 2,09 | 584 |
| 104 | Venezuela | 2,08 | 583 |
| 105 | Islas Cook | 2,04 | 577 |
| 106 | Belice | 2,01 | 573 |
| 107 | India | 1,98 | 568 |
| 108 | Nepal | 1,98 | 568 |
| 109 | Nueva Caledonia | 1,98 | 568 |
| 110 | Perú | 1,98 | 568 |
| 111 | Sri Lanka | 1,97 | 567 |
| 112 | Groenlandia | 1,95 | 564 |
| 113 | Filipinas | 1,92 | 560 |
| 114 | México | 1,91 | 558 |
| 115 | Palaos | 1,91 | 558 |
| 116 | Vietnam | 1,91 | 558 |
| 117 | Túnez | 1,83 | 546 |
| 118 | Baréin | 1,82 | 545 |
| 119 | Ecuador | 1,82 | 545 |
| 120 | Georgia | 1,81 | 543 |
| 121 | Montenegro | 1,8 | 542 |
| 122 | Corea del Norte | 1,78 | 539 |
| 123 | El Salvador | 1,77 | 537 |
| 124 | San Vicente y las Granadinas | 1,77 | 537 |
| 125 | Brunéi | 1,75 | 534 |
| 126 | Bulgaria | 1,75 | 534 |
| 127 | Moldavia | 1,73 | 531 |
| 128 | Catar | 1,73 | 531 |
| 129 | Armenia | 1,71 | 528 |
| 130 | Barbados | 1,71 | 528 |
| 131 | Rumania | 1,71 | 528 |
| 132 | Irán | 1,7 | 527 |
| 133 | Islas Malvinas | 1,69 | 525 |
| 134 | Azerbaiyán | 1,67 | 522 |
| 135 | Nueva Zelanda | 1,67 | 522 |
| 136 | Colombia | 1,65 | 519 |
| 137 | Australia | 1,64 | 517 |
| 138 | Francia | 1,64 | 517 |
| 139 | Isla Santa Elena | 1,64 | 517 |
| 140 | Brasil | 1,62 | 514 |
| 141 | Turquía | 1,62 | 514 |
| 142 | Estados Unidos | 1,62 | 514 |
| 143 | Aruba | 1,6 | 511 |
| 144 | Irlanda | 1,6 | 511 |
| 145 | Antigua y Barbuda | 1,58 | 508 |
| 146 | Eslovenia | 1,58 | 508 |
| 147 | Maldivas | 1,57 | 506 |
| 148 | Eslovaquia | 1,56 | 504 |
| 149 | Reino Unido | 1,56 | 504 |
| 150 | Isla de Man | 1,55 | 503 |
| 151 | Malasia | 1,55 | 503 |
| 152 | Islandia | 1,54 | 501 |
| 153 | Liechtenstein | 1,54 | 501 |
| 154 | Islas Caimán | 1,53 | 500 |
| 155 | Trinidad y Tobago | 1,53 | 500 |
| 156 | Cabo Verde | 1,52 | 498 |
| 157 | Kuwait | 1,52 | 498 |
| 158 | Dinamarca | 1,51 | 496 |
| 159 | Portugal | 1,51 | 496 |
| 160 | Argentina | 1,5 | 495 |
| 161 | Polinesia Francesa | 1,5 | 495 |
| 162 | San Cristóbal y Nieves | 1,5 | 495 |
| 163 | Serbia | 1,5 | 495 |
| 164 | Bosnia y Herzegovina | 1,49 | 493 |
| 165 | Granada | 1,49 | 493 |
| 166 | Hungría | 1,49 | 493 |
| 167 | Dominica | 1,48 | 491 |
| 168 | Croacia | 1,47 | 490 |
| 169 | Macedonia del Norte | 1,47 | 490 |
| 170 | Bután | 1,46 | 488 |
| 171 | Islas Turcas y Caicos | 1,46 | 488 |
| 172 | República Checa | 1,45 | 486 |
| 173 | Rusia | 1,45 | 486 |
| 174 | San Martín | 1,45 | 486 |
| 175 | Cuba | 1,44 | 485 |
| 176 | Alemania | 1,44 | 485 |
| 177 | Montserrat | 1,44 | 485 |
| 178 | Países Bajos | 1,43 | 483 |
| 179 | Suecia | 1,43 | 483 |
| 180 | Suiza | 1,43 | 483 |
| 181 | Noruega | 1,41 | 480 |
| 182 | Uruguay | 1,41 | 480 |
| 183 | Wallis y Futuna | 1,41 | 480 |
| 184 | Bermudas | 1,4 | 478 |
| 185 | Luxemburgo | 1,4 | 478 |
| 186 | Chipre | 1,39 | 476 |
| 187 | Bélgica | 1,38 | 474 |
| 188 | Santa Lucía | 1,38 | 474 |
| 189 | Bahamas | 1,37 | 473 |
| 190 | Jersey | 1,37 | 473 |
| 191 | Anguila | 1,36 | 471 |
| 192 | Guernsey | 1,36 | 471 |
| 193 | Jamaica | 1,36 | 471 |
| 194 | Albania | 1,35 | 469 |
| 195 | Canadá | 1,35 | 469 |
| 196 | Estonia | 1,35 | 469 |
| 197 | Letonia | 1,34 | 468 |
| 198 | Costa Rica | 1,33 | 466 |
| 199 | Grecia | 1,33 | 466 |
| 200 | Austria | 1,32 | 464 |
| 201 | Polonia | 1,3 | 461 |
| 202 | Finlandia | 1,28 | 457 |
| 203 | San Pedro y Miquelón | 1,27 | 455 |
| 204 | Mauricio | 1,24 | 450 |
| 205 | Bielorrusia | 1,21 | 444 |
| 206 | Japón | 1,21 | 444 |
| 207 | España | 1,21 | 444 |
| 208 | Tailandia | 1,21 | 444 |
| 209 | Italia | 1,2 | 442 |
| 210 | Lituania | 1,2 | 442 |
| 211 | Emiratos Árabes Unidos | 1,2 | 442 |
| 212 | Chile | 1,17 | 437 |
| 213 | San Marino | 1,15 | 433 |
| 214 | Malta | 1,1 | 424 |
| 215 | Andorra | 1,08 | 420 |
| 216 | Curazao | 1,07 | 418 |
| 217 | Islas Vírgenes Británicas | 1,04 | 412 |
| 218 | China | 1 | 404 |
| 219 | Ciudad del Vaticano | 1 | 404 |
| 220 | Ucrania | 0,98 | 400 |
| 221 | Puerto Rico | 0,94 | 392 |
| 222 | Singapur | 0,94 | 392 |
| 223 | Taiwán | 0,87 | 377 |
| 224 | San Bartolomé | 0,8 | 361 |
| 225 | Hong Kong | 0,72 | 343 |
| 226 | Corea del Sur | 0,72 | 343 |
| 227 | Macao | 0,66 | 328 |

## 🎭 ¿Dónde es más vieja la población?

- Tipo: por país · edad mediana, en años (2023) · por persona · piso 15
- Fuente: ONU, World Population Prospects (2023), vía Our World in Data

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Mónaco | 54,4 | 1000 |
| 2 | Isla Santa Elena | 50,5 | 949 |
| 3 | Japón | 49 | 929 |
| 4 | Italia | 47,5 | 908 |
| 5 | San Marino | 47,4 | 907 |
| 6 | San Pedro y Miquelón | 46,4 | 893 |
| 7 | Portugal | 46,2 | 890 |
| 8 | Hong Kong | 46,2 | 890 |
| 9 | Grecia | 45,8 | 884 |
| 10 | Isla de Man | 45,7 | 883 |
| 11 | Puerto Rico | 45,3 | 877 |
| 12 | Alemania | 45,1 | 874 |
| 13 | Bermudas | 45,1 | 874 |
| 14 | Bosnia y Herzegovina | 44,9 | 871 |
| 15 | España | 44,9 | 871 |
| 16 | Croacia | 44,8 | 870 |
| 17 | Islas Vírgenes de los Estados Unidos | 44,7 | 868 |
| 18 | Corea del Sur | 44,5 | 865 |
| 19 | Bulgaria | 44,3 | 862 |
| 20 | Liechtenstein | 44,2 | 861 |
| 21 | Guernsey | 44 | 858 |
| 22 | Eslovenia | 43,9 | 856 |
| 23 | Serbia | 43,9 | 856 |
| 24 | Taiwán | 43,5 | 851 |
| 25 | Hungría | 43,3 | 848 |
| 26 | Andorra | 43,2 | 846 |
| 27 | Jersey | 43,1 | 845 |
| 28 | Austria | 43,1 | 845 |
| 29 | Letonia | 43,1 | 845 |
| 30 | Finlandia | 42,8 | 840 |
| 31 | República Checa | 42,7 | 838 |
| 32 | Rumania | 42,6 | 837 |
| 33 | Suiza | 42,3 | 832 |
| 34 | Lituania | 42,1 | 829 |
| 35 | Ucrania | 42 | 828 |
| 36 | Estonia | 41,9 | 826 |
| 37 | Francia | 41,8 | 825 |
| 38 | Cuba | 41,7 | 823 |
| 39 | San Martín | 41,6 | 822 |
| 40 | Montserrat | 41,5 | 820 |
| 41 | Islas Malvinas | 41,5 | 820 |
| 42 | Bélgica | 41,4 | 819 |
| 43 | Países Bajos | 41,4 | 819 |
| 44 | Polonia | 41,3 | 817 |
| 45 | Eslovaquia | 41,3 | 817 |
| 46 | Dinamarca | 41,2 | 815 |
| 47 | Aruba | 41 | 812 |
| 48 | Bielorrusia | 40,5 | 804 |
| 49 | Canadá | 40,3 | 801 |
| 50 | Malta | 40,3 | 801 |
| 51 | Macedonia del Norte | 40,3 | 801 |
| 52 | Suecia | 39,9 | 795 |
| 53 | Reino Unido | 39,8 | 793 |
| 54 | Tailandia | 39,7 | 792 |
| 55 | Noruega | 39,5 | 789 |
| 56 | Rusia | 39,5 | 789 |
| 57 | San Martín | 39,4 | 787 |
| 58 | Montenegro | 39,3 | 785 |
| 59 | China | 39,1 | 782 |
| 60 | Barbados | 38,9 | 779 |
| 61 | Luxemburgo | 38,9 | 779 |
| 62 | San Bartolomé | 38,8 | 777 |
| 63 | Irlanda | 38,4 | 771 |
| 64 | Macao | 38,3 | 769 |
| 65 | Islas Turcas y Caicos | 38,3 | 769 |
| 66 | Curazao | 38,2 | 767 |
| 67 | Estados Unidos | 38 | 764 |
| 68 | Anguila | 38 | 764 |
| 69 | Islas Caimán | 37,9 | 762 |
| 70 | Palaos | 37,8 | 761 |
| 71 | Chipre | 37,8 | 761 |
| 72 | Australia | 37,8 | 761 |
| 73 | Moldavia | 37,8 | 761 |
| 74 | Islas Vírgenes Británicas | 37,5 | 756 |
| 75 | Nueva Zelanda | 37,3 | 752 |
| 76 | Islas Feroe | 37,3 | 752 |
| 77 | Wallis y Futuna | 37,2 | 751 |
| 78 | Mauricio | 36,9 | 746 |
| 79 | Georgia | 36,8 | 744 |
| 80 | Trinidad y Tobago | 36,7 | 742 |
| 81 | Niue | 36,5 | 739 |
| 82 | Albania | 36,3 | 735 |
| 83 | Islas Marianas del Norte | 36,1 | 732 |
| 84 | Corea del Norte | 36 | 730 |
| 85 | Chile | 36 | 730 |
| 86 | Armenia | 35,8 | 727 |
| 87 | Islandia | 35,8 | 727 |
| 88 | Uruguay | 35,8 | 727 |
| 89 | Dominica | 35,6 | 723 |
| 90 | Antigua y Barbuda | 35,5 | 721 |
| 91 | San Cristóbal y Nieves | 35,4 | 720 |
| 92 | Singapur | 35,1 | 714 |
| 93 | Islas Cook | 35,1 | 714 |
| 94 | Polinesia Francesa | 34,8 | 709 |
| 95 | Bahamas | 34,6 | 705 |
| 96 | Kuwait | 34,5 | 704 |
| 97 | Groenlandia | 34,2 | 698 |
| 98 | Costa Rica | 34,1 | 696 |
| 99 | Brasil | 33,9 | 693 |
| 100 | San Vicente y las Granadinas | 33,9 | 693 |
| 101 | Nueva Caledonia | 33,9 | 693 |
| 102 | Santa Lucía | 33,7 | 689 |
| 103 | Seychelles | 33,6 | 687 |
| 104 | Granada | 33,4 | 683 |
| 105 | Catar | 33,2 | 680 |
| 106 | Baréin | 32,9 | 674 |
| 107 | Irán | 32,9 | 674 |
| 108 | Sri Lanka | 32,8 | 672 |
| 109 | Azerbaiyán | 32,6 | 668 |
| 110 | Turquía | 32,5 | 666 |
| 111 | Vietnam | 32,4 | 665 |
| 112 | Túnez | 32,1 | 659 |
| 113 | Argentina | 32,1 | 659 |
| 114 | Brunéi | 31,8 | 653 |
| 115 | Jamaica | 31,7 | 651 |
| 116 | Colombia | 31,6 | 649 |
| 117 | Emiratos Árabes Unidos | 31,2 | 641 |
| 118 | Guam | 31,1 | 639 |
| 119 | Maldivas | 31,1 | 639 |
| 120 | Malasia | 30,1 | 619 |
| 121 | Indonesia | 29,8 | 613 |
| 122 | Panamá | 29,6 | 609 |
| 123 | Birmania | 29,5 | 607 |
| 124 | Kazajistán | 29,5 | 607 |
| 125 | Perú | 29,4 | 605 |
| 126 | Bután | 29,4 | 605 |
| 127 | Omán | 29,3 | 602 |
| 128 | Arabia Saudita | 29,2 | 600 |
| 129 | Marruecos | 29,2 | 600 |
| 130 | Israel | 29,1 | 598 |
| 131 | Venezuela | 29 | 596 |
| 132 | México | 28,9 | 594 |
| 133 | Samoa Estadounidense | 28,4 | 583 |
| 134 | Ecuador | 28,4 | 583 |
| 135 | Líbano | 28,3 | 581 |
| 136 | Sudáfrica | 28,2 | 579 |
| 137 | Argelia | 28,2 | 579 |
| 138 | Surinam | 28,1 | 577 |
| 139 | India | 28,1 | 577 |
| 140 | Cabo Verde | 27,9 | 572 |
| 141 | Fiyi | 27,7 | 568 |
| 142 | República Dominicana | 27,6 | 566 |
| 143 | Libia | 27,2 | 556 |
| 144 | El Salvador | 27 | 552 |
| 145 | Uzbekistán | 26,9 | 550 |
| 146 | Mongolia | 26,8 | 547 |
| 147 | Paraguay | 26,3 | 536 |
| 148 | Turkmenistán | 26,2 | 533 |
| 149 | Belice | 25,9 | 526 |
| 150 | Camboya | 25,8 | 524 |
| 151 | Guyana | 25,6 | 519 |
| 152 | Bangladés | 25,3 | 511 |
| 153 | Filipinas | 25,3 | 511 |
| 154 | Nicaragua | 25,3 | 511 |
| 155 | Kirguistán | 25,1 | 506 |
| 156 | Nepal | 24,7 | 496 |
| 157 | Bolivia | 24,7 | 496 |
| 158 | Yibuti | 24,4 | 488 |
| 159 | Tuvalu | 24,3 | 486 |
| 160 | Jordania | 24,3 | 486 |
| 161 | Laos | 24,3 | 486 |
| 162 | Egipto | 24 | 478 |
| 163 | Honduras | 23,6 | 467 |
| 164 | Haití | 23,5 | 464 |
| 165 | Botsuana | 22,9 | 448 |
| 166 | Estados Federados de Micronesia | 22,9 | 448 |
| 167 | Kiribati | 22,7 | 442 |
| 168 | Guatemala | 22,6 | 439 |
| 169 | Papúa Nueva Guinea | 22,3 | 430 |
| 170 | Siria | 22,2 | 427 |
| 171 | Suazilandia | 22 | 422 |
| 172 | Tayikistán | 21,9 | 418 |
| 173 | Gabón | 21,5 | 406 |
| 174 | Lesoto | 21,4 | 403 |
| 175 | Guinea Ecuatorial | 21 | 390 |
| 176 | Timor Oriental | 21 | 390 |
| 177 | Namibia | 21 | 390 |
| 178 | Ghana | 20,9 | 387 |
| 179 | Islas Marshall | 20,7 | 380 |
| 180 | Tonga | 20,7 | 380 |
| 181 | Nauru | 20,4 | 370 |
| 182 | Irak | 20,3 | 367 |
| 183 | Comoras | 20,3 | 367 |
| 184 | Pakistán | 20,3 | 367 |
| 185 | Islas Salomón | 20,2 | 363 |
| 186 | Vanuatu | 20,1 | 360 |
| 187 | Samoa | 19,9 | 353 |
| 188 | Palestina | 19,8 | 349 |
| 189 | Kenia | 19,5 | 338 |
| 190 | Ruanda | 19,4 | 334 |
| 191 | Sierra Leona | 19,3 | 330 |
| 192 | Senegal | 19,1 | 323 |
| 193 | Santo Tomé y Príncipe | 19,1 | 323 |
| 194 | Guinea-Bisáu | 18,9 | 315 |
| 195 | Madagascar | 18,9 | 315 |
| 196 | Etiopía | 18,7 | 306 |
| 197 | Eritrea | 18,6 | 302 |
| 198 | Liberia | 18,4 | 294 |
| 199 | República del Congo | 18,3 | 289 |
| 200 | Sudán | 18,3 | 289 |
| 201 | Yemen | 18,2 | 285 |
| 202 | Gambia | 18,2 | 285 |
| 203 | Togo | 18,1 | 280 |
| 204 | Costa de Marfil | 18,1 | 280 |
| 205 | Guinea | 18 | 276 |
| 206 | Sudán del Sur | 18 | 276 |
| 207 | Zimbabue | 17,8 | 267 |
| 208 | Benín | 17,8 | 267 |
| 209 | Camerún | 17,8 | 267 |
| 210 | Nigeria | 17,8 | 267 |
| 211 | Malaui | 17,6 | 257 |
| 212 | Zambia | 17,5 | 252 |
| 213 | Burkina Faso | 17,2 | 236 |
| 214 | Tanzania | 17,2 | 236 |
| 215 | Mauritania | 17,1 | 231 |
| 216 | Afganistán | 16,9 | 220 |
| 217 | Uganda | 16,5 | 195 |
| 218 | Angola | 16,4 | 189 |
| 219 | Mozambique | 16,3 | 182 |
| 220 | Burundi | 15,9 | 151 |
| 221 | R. D. del Congo | 15,8 | 142 |
| 222 | Malí | 15,5 | 113 |
| 223 | Somalia | 15,4 | 101 |
| 224 | Chad | 15,4 | 101 |
| 225 | Níger | 15,2 | 71 |

## 🎭 ¿Qué países reciben más turistas?

- Tipo: por país · millones de turistas internacionales (2019, antes de la pandemia)
- Fuente: ONU Turismo (2019), vía Our World in Data

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Francia | 90,91 | 1000 |
| 2 | España | 83,51 | 958 |
| 3 | Estados Unidos | 79,44 | 935 |
| 4 | China | 65,72 | 850 |
| 5 | Italia | 64,51 | 842 |
| 6 | Turquía | 51,19 | 750 |
| 7 | México | 45,02 | 704 |
| 8 | Tailandia | 39,92 | 663 |
| 9 | Alemania | 39,56 | 660 |
| 10 | Reino Unido | 39,42 | 658 |
| 11 | Austria | 31,88 | 592 |
| 12 | Grecia | 31,35 | 587 |
| 13 | Malasia | 26,1 | 536 |
| 14 | Hong Kong | 23,75 | 511 |
| 15 | Canadá | 22,14 | 493 |
| 16 | Emiratos Árabes Unidos | 21,56 | 487 |
| 17 | Polonia | 21,16 | 482 |
| 18 | Países Bajos | 20,13 | 471 |
| 19 | Macao | 18,63 | 453 |
| 20 | India | 17,75 | 442 |
| 21 | Arabia Saudita | 17,53 | 439 |
| 22 | Croacia | 17,35 | 437 |
| 23 | Portugal | 17,28 | 436 |
| 24 | Hungría | 16,94 | 432 |
| 25 | Indonesia | 15,46 | 412 |
| 26 | Singapur | 15,12 | 408 |
| 27 | Dinamarca | 14,72 | 402 |
| 28 | República Checa | 14,65 | 401 |
| 29 | Ucrania | 13,44 | 384 |
| 30 | Marruecos | 12,93 | 377 |
| 31 | Egipto | 12,88 | 376 |
| 32 | Suiza | 11,82 | 361 |
| 33 | Irlanda | 10,95 | 347 |
| 34 | Sudáfrica | 10,23 | 335 |
| 35 | Túnez | 9,43 | 322 |
| 36 | Bélgica | 9,34 | 321 |
| 37 | Filipinas | 8,26 | 301 |
| 38 | Bulgaria | 7,78 | 293 |
| 39 | Suecia | 7,62 | 290 |
| 40 | Argentina | 7,4 | 285 |
| 41 | Camboya | 6,61 | 270 |
| 42 | República Dominicana | 6,45 | 266 |
| 43 | Brasil | 6,35 | 264 |
| 44 | Albania | 6,13 | 260 |
| 45 | Noruega | 5,88 | 254 |
| 46 | Georgia | 5,08 | 236 |
| 47 | Eslovenia | 4,7 | 227 |
| 48 | Israel | 4,55 | 224 |
| 49 | Chile | 4,52 | 223 |
| 50 | Jordania | 4,49 | 222 |
| 51 | Laos | 4,38 | 219 |
| 52 | Perú | 4,37 | 219 |
| 53 | Birmania | 4,36 | 219 |
| 54 | Cuba | 4,26 | 216 |
| 55 | Colombia | 4,17 | 214 |
| 56 | Chipre | 3,98 | 209 |
| 57 | Baréin | 3,85 | 206 |
| 58 | Nueva Zelanda | 3,7 | 202 |
| 59 | Estonia | 3,34 | 192 |
| 60 | Finlandia | 3,29 | 190 |
| 61 | Puerto Rico | 3,18 | 187 |
| 62 | Costa Rica | 3,14 | 186 |
| 63 | Andorra | 3,09 | 184 |
| 64 | Uruguay | 3,06 | 183 |
| 65 | Azerbaiyán | 2,88 | 178 |
| 66 | Lituania | 2,88 | 178 |
| 67 | Malta | 2,75 | 174 |
| 68 | Jamaica | 2,68 | 172 |
| 69 | Montenegro | 2,51 | 166 |
| 70 | Omán | 2,5 | 166 |
| 71 | Bielorrusia | 2,21 | 156 |
| 72 | Mozambique | 2,02 | 149 |
| 73 | Islandia | 2,01 | 149 |
| 74 | Nigeria | 2 | 148 |
| 75 | Líbano | 1,94 | 146 |
| 76 | Letonia | 1,94 | 146 |
| 77 | Sri Lanka | 1,91 | 145 |
| 78 | Armenia | 1,89 | 144 |
| 79 | Serbia | 1,85 | 143 |
| 80 | Bahamas | 1,81 | 141 |
| 81 | El Salvador | 1,77 | 140 |
| 82 | Panamá | 1,75 | 139 |
| 83 | Guatemala | 1,75 | 139 |
| 84 | Maldivas | 1,7 | 137 |
| 85 | Guam | 1,67 | 136 |
| 86 | Namibia | 1,6 | 133 |
| 87 | Ruanda | 1,54 | 130 |
| 88 | Uganda | 1,54 | 130 |
| 89 | Botsuana | 1,45 | 126 |
| 90 | Tanzania | 1,44 | 126 |
| 91 | Mauricio | 1,38 | 123 |
| 92 | Nicaragua | 1,29 | 119 |
| 93 | Zambia | 1,27 | 118 |
| 94 | Bolivia | 1,24 | 117 |
| 95 | Paraguay | 1,22 | 116 |
| 96 | Bosnia y Herzegovina | 1,2 | 115 |
| 97 | Nepal | 1,2 | 115 |
| 98 | Ghana | 1,13 | 111 |
| 99 | Aruba | 1,12 | 111 |
| 100 | Palestina | 1,11 | 110 |
| 101 | Luxemburgo | 1,04 | 107 |
| 102 | Malaui | 0,98 | 104 |
| 103 | Fiyi | 0,89 | 99 |
| 104 | Togo | 0,88 | 98 |
| 105 | Etiopía | 0,81 | 94 |
| 106 | Cabo Verde | 0,76 | 91 |
| 107 | Macedonia del Norte | 0,76 | 91 |
| 108 | Honduras | 0,72 | 89 |
| 109 | Suazilandia | 0,68 | 86 |
| 110 | Gambia | 0,62 | 83 |
| 111 | Mongolia | 0,58 | 80 |
| 112 | Barbados | 0,52 | 76 |
| 113 | Islas Vírgenes de los Estados Unidos | 0,51 | 75 |
| 114 | Belice | 0,5 | 74 |
| 115 | Islas Caimán | 0,5 | 74 |
| 116 | Islas Turcas y Caicos | 0,49 | 73 |
| 117 | Islas Marianas del Norte | 0,48 | 73 |
| 118 | R. D. del Congo | 0,48 | 73 |
| 119 | Curazao | 0,46 | 71 |
| 120 | Santa Lucía | 0,42 | 68 |
| 121 | Trinidad y Tobago | 0,39 | 65 |
| 122 | Madagascar | 0,38 | 65 |
| 123 | Seychelles | 0,38 | 65 |
| 124 | Mónaco | 0,36 | 63 |
| 125 | Brunéi | 0,33 | 60 |
| 126 | Bangladés | 0,32 | 59 |
| 127 | San Martín | 0,32 | 59 |
| 128 | Bután | 0,32 | 59 |
| 129 | Guyana | 0,32 | 59 |
| 130 | Benín | 0,31 | 58 |
| 131 | Islas Vírgenes Británicas | 0,3 | 57 |
| 132 | Antigua y Barbuda | 0,3 | 57 |
| 133 | Haití | 0,29 | 56 |
| 134 | Bermudas | 0,27 | 54 |
| 135 | Polinesia Francesa | 0,24 | 51 |
| 136 | Kirguistán | 0,23 | 50 |
| 137 | Angola | 0,22 | 49 |
| 138 | Malí | 0,22 | 49 |
| 139 | Níger | 0,19 | 46 |
| 140 | Granada | 0,19 | 46 |
| 141 | Moldavia | 0,17 | 43 |
| 142 | Islas Cook | 0,17 | 43 |
| 143 | Samoa | 0,17 | 43 |
| 144 | Yibuti | 0,17 | 43 |
| 145 | Papúa Nueva Guinea | 0,16 | 42 |
| 146 | Kuwait | 0,15 | 41 |
| 147 | Burkina Faso | 0,14 | 39 |
| 148 | Nueva Caledonia | 0,13 | 38 |
| 149 | Vanuatu | 0,12 | 36 |
| 150 | San Cristóbal y Nieves | 0,12 | 36 |
| 151 | San Marino | 0,11 | 35 |
| 152 | Liechtenstein | 0,1 | 33 |
| 153 | Anguila | 0,1 | 33 |
| 154 | Palaos | 0,09 | 31 |
| 155 | Dominica | 0,09 | 31 |
| 156 | República Centroafricana | 0,09 | 31 |
| 157 | San Vicente y las Granadinas | 0,08 | 30 |
| 158 | Timor Oriental | 0,08 | 30 |
| 159 | Chad | 0,08 | 30 |
| 160 | Tonga | 0,07 | 28 |
| 161 | Sierra Leona | 0,06 | 26 |
| 162 | Guinea-Bisáu | 0,05 | 23 |
| 163 | Comoras | 0,05 | 23 |
| 164 | Santo Tomé y Príncipe | 0,03 | 18 |
| 165 | Islas Salomón | 0,03 | 18 |
| 166 | Samoa Estadounidense | 0,02 | 15 |
| 167 | Estados Federados de Micronesia | 0,02 | 15 |
| 168 | Montserrat | 0,01 | 10 |
| 169 | Niue | 0,01 | 10 |
| 170 | Kiribati | 0,01 | 10 |
| 171 | Islas Marshall | 0,01 | 10 |

## 🎭 ¿Cuál es el país más feliz del mundo?

- Tipo: por país · puntaje de satisfacción con la vida (0 a 10) · por persona · piso 3
- Fuente: World Happiness Report 2025 (encuesta Gallup), vía Our World in Data

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Finlandia | 7,76 | 1000 |
| 2 | Dinamarca | 7,54 | 977 |
| 3 | Islandia | 7,54 | 977 |
| 4 | Costa Rica | 7,44 | 966 |
| 5 | Suecia | 7,25 | 945 |
| 6 | Noruega | 7,24 | 944 |
| 7 | Países Bajos | 7,22 | 942 |
| 8 | Israel | 7,19 | 938 |
| 9 | Luxemburgo | 7,06 | 924 |
| 10 | Suiza | 7,02 | 919 |
| 11 | Nueva Zelanda | 7 | 917 |
| 12 | México | 6,97 | 913 |
| 13 | Bélgica | 6,93 | 909 |
| 14 | Irlanda | 6,93 | 909 |
| 15 | Australia | 6,92 | 907 |
| 16 | Alemania | 6,88 | 903 |
| 17 | Eslovenia | 6,87 | 902 |
| 18 | Austria | 6,84 | 898 |
| 19 | República Checa | 6,82 | 896 |
| 20 | Arabia Saudita | 6,82 | 896 |
| 21 | Emiratos Árabes Unidos | 6,82 | 896 |
| 22 | Estados Unidos | 6,82 | 896 |
| 23 | Polonia | 6,77 | 890 |
| 24 | Canadá | 6,74 | 886 |
| 25 | Belice | 6,71 | 883 |
| 26 | Taiwán | 6,71 | 883 |
| 27 | Lituania | 6,7 | 882 |
| 28 | Serbia | 6,69 | 880 |
| 29 | Reino Unido | 6,69 | 880 |
| 30 | Brasil | 6,63 | 873 |
| 31 | Kazajistán | 6,63 | 873 |
| 32 | Rumania | 6,63 | 873 |
| 33 | Uruguay | 6,63 | 873 |
| 34 | Francia | 6,59 | 868 |
| 35 | El Salvador | 6,58 | 867 |
| 36 | Singapur | 6,58 | 867 |
| 37 | Italia | 6,57 | 866 |
| 38 | Panamá | 6,55 | 864 |
| 39 | Kuwait | 6,54 | 862 |
| 40 | España | 6,54 | 862 |
| 41 | Guatemala | 6,53 | 861 |
| 42 | Malta | 6,44 | 850 |
| 43 | Argentina | 6,43 | 849 |
| 44 | Vietnam | 6,43 | 849 |
| 45 | Estonia | 6,41 | 846 |
| 46 | Bosnia y Herzegovina | 6,38 | 843 |
| 47 | Letonia | 6,37 | 841 |
| 48 | Chile | 6,3 | 833 |
| 49 | Jamaica | 6,3 | 833 |
| 50 | Nicaragua | 6,3 | 833 |
| 51 | Tailandia | 6,3 | 833 |
| 52 | Uzbekistán | 6,28 | 830 |
| 53 | Baréin | 6,25 | 826 |
| 54 | Eslovaquia | 6,25 | 826 |
| 55 | Filipinas | 6,21 | 821 |
| 56 | Omán | 6,2 | 820 |
| 57 | Paraguay | 6,2 | 820 |
| 58 | Ecuador | 6,14 | 812 |
| 59 | Montenegro | 6,14 | 812 |
| 60 | Chipre | 6,13 | 811 |
| 61 | Japón | 6,13 | 811 |
| 62 | Honduras | 6,1 | 807 |
| 63 | República Dominicana | 6,09 | 806 |
| 64 | China | 6,07 | 803 |
| 65 | Kirguistán | 6,05 | 800 |
| 66 | Colombia | 6,04 | 799 |
| 67 | Corea del Sur | 6,04 | 799 |
| 68 | Portugal | 6,03 | 798 |
| 69 | Croacia | 6,01 | 795 |
| 70 | Malasia | 6 | 794 |
| 71 | Perú | 5,97 | 790 |
| 72 | Hungría | 5,94 | 786 |
| 73 | Mauricio | 5,94 | 786 |
| 74 | Mongolia | 5,94 | 786 |
| 75 | Trinidad y Tobago | 5,91 | 782 |
| 76 | Moldavia | 5,85 | 774 |
| 77 | Bolivia | 5,83 | 771 |
| 78 | Rusia | 5,83 | 771 |
| 79 | Venezuela | 5,76 | 761 |
| 80 | Libia | 5,73 | 757 |
| 81 | Macedonia del Norte | 5,72 | 756 |
| 82 | Argelia | 5,71 | 755 |
| 83 | Bulgaria | 5,7 | 753 |
| 84 | Grecia | 5,7 | 753 |
| 85 | Albania | 5,66 | 748 |
| 86 | Indonesia | 5,62 | 742 |
| 87 | Tayikistán | 5,59 | 738 |
| 88 | Armenia | 5,58 | 736 |
| 89 | Hong Kong | 5,57 | 735 |
| 90 | Georgia | 5,52 | 728 |
| 91 | Laos | 5,51 | 726 |
| 92 | Mozambique | 5,34 | 701 |
| 93 | Turquía | 5,3 | 695 |
| 94 | Irak | 5,21 | 681 |
| 95 | Gabón | 5,17 | 675 |
| 96 | Costa de Marfil | 5,15 | 672 |
| 97 | Irán | 5,15 | 672 |
| 98 | Nepal | 5,15 | 672 |
| 99 | Camerún | 5,08 | 661 |
| 100 | Sudáfrica | 5,01 | 650 |
| 101 | Azerbaiyán | 4,99 | 647 |
| 102 | Níger | 4,94 | 638 |
| 103 | Pakistán | 4,87 | 627 |
| 104 | Túnez | 4,8 | 615 |
| 105 | Nigeria | 4,79 | 613 |
| 106 | Senegal | 4,79 | 613 |
| 107 | Namibia | 4,78 | 612 |
| 108 | Palestina | 4,69 | 596 |
| 109 | Kenia | 4,67 | 592 |
| 110 | Ucrania | 4,66 | 591 |
| 111 | Marruecos | 4,65 | 589 |
| 112 | Guinea | 4,61 | 582 |
| 113 | Malí | 4,59 | 578 |
| 114 | Ghana | 4,55 | 571 |
| 115 | India | 4,54 | 569 |
| 116 | Somalia | 4,51 | 563 |
| 117 | Uganda | 4,49 | 559 |
| 118 | Jordania | 4,48 | 558 |
| 119 | Mauritania | 4,47 | 556 |
| 120 | Burkina Faso | 4,46 | 554 |
| 121 | Camboya | 4,46 | 554 |
| 122 | República del Congo | 4,46 | 554 |
| 123 | Benín | 4,39 | 540 |
| 124 | Chad | 4,38 | 538 |
| 125 | Lesoto | 4,38 | 538 |
| 126 | Bangladés | 4,32 | 527 |
| 127 | Gambia | 4,31 | 525 |
| 128 | Birmania | 4,29 | 521 |
| 129 | Liberia | 4,28 | 519 |
| 130 | Togo | 4,28 | 519 |
| 131 | Madagascar | 4,17 | 496 |
| 132 | Zambia | 4,11 | 483 |
| 133 | Sri Lanka | 4,01 | 461 |
| 134 | Etiopía | 3,98 | 454 |
| 135 | Comoras | 3,92 | 440 |
| 136 | Suazilandia | 3,91 | 437 |
| 137 | Tanzania | 3,9 | 435 |
| 138 | Egipto | 3,86 | 425 |
| 139 | R. D. del Congo | 3,76 | 400 |
| 140 | Líbano | 3,72 | 389 |
| 141 | Yemen | 3,53 | 334 |
| 142 | Botsuana | 3,46 | 311 |
| 143 | Zimbabue | 3,35 | 271 |
| 144 | Malaui | 3,28 | 243 |
| 145 | Sierra Leona | 3,25 | 229 |

## 🎭 ¿Dónde hay más obesidad?

- Tipo: por país · % de adultos con obesidad (2024) · por persona
- Fuente: OMS / NCD-RisC (2024), vía Our World in Data

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Samoa Estadounidense | 75,8 | 1000 |
| 2 | Islas Cook | 72,4 | 977 |
| 3 | Tonga | 72,3 | 977 |
| 4 | Nauru | 71,5 | 971 |
| 5 | Niue | 66,2 | 935 |
| 6 | Tuvalu | 64,7 | 924 |
| 7 | Samoa | 63,2 | 913 |
| 8 | Polinesia Francesa | 49,5 | 808 |
| 9 | Bahamas | 48,4 | 799 |
| 10 | San Cristóbal y Nieves | 47,9 | 795 |
| 11 | Estados Federados de Micronesia | 46,8 | 786 |
| 12 | Kiribati | 45,3 | 773 |
| 13 | Belice | 43,2 | 755 |
| 14 | Egipto | 42,8 | 751 |
| 15 | Catar | 42,4 | 748 |
| 16 | Palaos | 42,1 | 745 |
| 17 | Puerto Rico | 41,9 | 743 |
| 18 | Estados Unidos | 41,8 | 743 |
| 19 | Kuwait | 41,3 | 738 |
| 20 | Islas Marshall | 41,1 | 736 |
| 21 | Chile | 41,1 | 736 |
| 22 | Georgia | 40,1 | 727 |
| 23 | Barbados | 39,6 | 723 |
| 24 | Fiyi | 39,3 | 720 |
| 25 | Arabia Saudita | 39,2 | 719 |
| 26 | Argentina | 38,1 | 709 |
| 27 | Panamá | 37,8 | 706 |
| 28 | Brunéi | 37,7 | 705 |
| 29 | Rumania | 37,7 | 705 |
| 30 | México | 37,4 | 702 |
| 31 | Hungría | 36,9 | 698 |
| 32 | Irak | 36,8 | 697 |
| 33 | Croacia | 36,5 | 694 |
| 34 | Uruguay | 36,3 | 692 |
| 35 | Jamaica | 35,7 | 686 |
| 36 | Baréin | 35,5 | 684 |
| 37 | Antigua y Barbuda | 35,4 | 683 |
| 38 | Santa Lucía | 35,4 | 683 |
| 39 | San Vicente y las Granadinas | 35 | 680 |
| 40 | Seychelles | 34,9 | 679 |
| 41 | Bermudas | 34,8 | 678 |
| 42 | Nueva Zelanda | 34,7 | 677 |
| 43 | Paraguay | 34,2 | 672 |
| 44 | Nicaragua | 34 | 670 |
| 45 | Grecia | 33,7 | 667 |
| 46 | Libia | 33,5 | 665 |
| 47 | Costa Rica | 33,4 | 664 |
| 48 | Malta | 33,3 | 663 |
| 49 | Palestina | 33,2 | 662 |
| 50 | Jordania | 33,2 | 662 |
| 51 | Dominica | 33 | 660 |
| 52 | Australia | 32,4 | 654 |
| 53 | Trinidad y Tobago | 32 | 650 |
| 54 | Granada | 31,9 | 649 |
| 55 | República Checa | 31,6 | 646 |
| 56 | Líbano | 31,5 | 645 |
| 57 | El Salvador | 31,4 | 644 |
| 58 | Sudáfrica | 31,3 | 643 |
| 59 | Macedonia del Norte | 31,2 | 642 |
| 60 | Brasil | 30,9 | 638 |
| 61 | Honduras | 30,8 | 637 |
| 62 | Surinam | 30,8 | 637 |
| 63 | República Dominicana | 30,7 | 636 |
| 64 | Irlanda | 30,6 | 635 |
| 65 | Uzbekistán | 30,6 | 635 |
| 66 | Turquía | 30,5 | 634 |
| 67 | Eslovaquia | 30,3 | 632 |
| 68 | Emiratos Árabes Unidos | 30,3 | 632 |
| 69 | Siria | 29,9 | 628 |
| 70 | Guyana | 29,8 | 627 |
| 71 | Omán | 29,4 | 623 |
| 72 | Groenlandia | 29,3 | 622 |
| 73 | Azerbaiyán | 29,3 | 622 |
| 74 | Reino Unido | 29,2 | 621 |
| 75 | Perú | 29,1 | 620 |
| 76 | Bolivia | 28,8 | 616 |
| 77 | Ecuador | 28,7 | 615 |
| 78 | Armenia | 28,6 | 614 |
| 79 | Letonia | 27,9 | 607 |
| 80 | Ucrania | 27,8 | 606 |
| 81 | Túnez | 27,7 | 605 |
| 82 | Papúa Nueva Guinea | 27,6 | 603 |
| 83 | Albania | 27,3 | 600 |
| 84 | Canadá | 27,1 | 598 |
| 85 | Suazilandia | 27,1 | 598 |
| 86 | Moldavia | 27 | 597 |
| 87 | Guatemala | 26,7 | 594 |
| 88 | Finlandia | 26,2 | 588 |
| 89 | Lituania | 26,1 | 587 |
| 90 | Bielorrusia | 26,1 | 587 |
| 91 | Bosnia y Herzegovina | 26,1 | 587 |
| 92 | Polonia | 25,9 | 585 |
| 93 | Irán | 25,7 | 582 |
| 94 | Serbia | 25,6 | 581 |
| 95 | Mongolia | 25,5 | 580 |
| 96 | Colombia | 25,3 | 578 |
| 97 | Estonia | 25,1 | 575 |
| 98 | Cuba | 24,9 | 573 |
| 99 | Alemania | 24,5 | 569 |
| 100 | Argelia | 24,3 | 566 |
| 101 | Bulgaria | 24 | 563 |
| 102 | Chipre | 23,7 | 559 |
| 103 | Malasia | 23,6 | 558 |
| 104 | Pakistán | 23,5 | 557 |
| 105 | Islandia | 23,5 | 557 |
| 106 | Israel | 23,2 | 553 |
| 107 | Portugal | 23 | 551 |
| 108 | Venezuela | 23 | 551 |
| 109 | Bélgica | 22,9 | 550 |
| 110 | Eslovenia | 22,8 | 548 |
| 111 | Kazajistán | 22,4 | 544 |
| 112 | Mauritania | 22,1 | 540 |
| 113 | Marruecos | 22 | 539 |
| 114 | Gabón | 21,8 | 536 |
| 115 | Vanuatu | 21,6 | 534 |
| 116 | Kirguistán | 21,5 | 533 |
| 117 | Rusia | 21,2 | 529 |
| 118 | Turkmenistán | 21,2 | 529 |
| 119 | Mauricio | 21,1 | 528 |
| 120 | Tayikistán | 21 | 526 |
| 121 | Islas Salomón | 20,9 | 525 |
| 122 | Luxemburgo | 20,9 | 525 |
| 123 | Noruega | 20,7 | 523 |
| 124 | Montenegro | 20,6 | 521 |
| 125 | Lesoto | 20,2 | 516 |
| 126 | Andorra | 19,6 | 509 |
| 127 | España | 18,9 | 499 |
| 128 | Guinea Ecuatorial | 18,8 | 498 |
| 129 | Afganistán | 18,8 | 498 |
| 130 | Suecia | 18,7 | 497 |
| 131 | Austria | 18,3 | 491 |
| 132 | Maldivas | 18,1 | 489 |
| 133 | Botsuana | 18,1 | 489 |
| 134 | Italia | 17,9 | 486 |
| 135 | Países Bajos | 16,9 | 472 |
| 136 | Singapur | 16,8 | 471 |
| 137 | Liberia | 16,7 | 469 |
| 138 | Namibia | 16,7 | 469 |
| 139 | Cabo Verde | 16,5 | 467 |
| 140 | Santo Tomé y Príncipe | 16,3 | 464 |
| 141 | Sudán | 16,1 | 461 |
| 142 | Comoras | 16,1 | 461 |
| 143 | Tailandia | 15,5 | 452 |
| 144 | Dinamarca | 15,2 | 448 |
| 145 | Camerún | 14,6 | 439 |
| 146 | Ghana | 13,8 | 427 |
| 147 | Zimbabue | 13,1 | 416 |
| 148 | Bután | 13 | 414 |
| 149 | Somalia | 13 | 414 |
| 150 | Suiza | 12,8 | 411 |
| 151 | Francia | 12,5 | 406 |
| 152 | Togo | 12,2 | 401 |
| 153 | Nigeria | 12,1 | 400 |
| 154 | Corea del Norte | 12,1 | 400 |
| 155 | Indonesia | 12 | 398 |
| 156 | Costa de Marfil | 12 | 398 |
| 157 | Angola | 11,8 | 395 |
| 158 | Malí | 11,6 | 391 |
| 159 | Yemen | 11,6 | 391 |
| 160 | República del Congo | 11,5 | 390 |
| 161 | Guinea-Bisáu | 11,4 | 388 |
| 162 | Yibuti | 11,2 | 384 |
| 163 | Sri Lanka | 11,2 | 384 |
| 164 | Gambia | 11,2 | 384 |
| 165 | Benín | 10,9 | 379 |
| 166 | Haití | 10,7 | 376 |
| 167 | Tanzania | 10,5 | 372 |
| 168 | Kenia | 10,4 | 370 |
| 169 | Senegal | 10,2 | 367 |
| 170 | Zambia | 10,1 | 365 |
| 171 | Filipinas | 9,7 | 358 |
| 172 | Guinea | 9,4 | 352 |
| 173 | Mozambique | 9,4 | 352 |
| 174 | China | 9,1 | 346 |
| 175 | Laos | 9 | 345 |
| 176 | República Centroafricana | 8,9 | 343 |
| 177 | Birmania | 8,3 | 331 |
| 178 | Sudán del Sur | 8,2 | 329 |
| 179 | Uganda | 8,2 | 329 |
| 180 | India | 8 | 325 |
| 181 | Nepal | 7,7 | 319 |
| 182 | Corea del Sur | 7,5 | 315 |
| 183 | Sierra Leona | 7,3 | 310 |
| 184 | Burkina Faso | 7 | 304 |
| 185 | Malaui | 6,7 | 297 |
| 186 | Chad | 6,3 | 288 |
| 187 | Níger | 6 | 281 |
| 188 | R. D. del Congo | 5,9 | 279 |
| 189 | Bangladés | 5,7 | 274 |
| 190 | Ruanda | 5,2 | 262 |
| 191 | Japón | 5,2 | 262 |
| 192 | Camboya | 4,9 | 254 |
| 193 | Burundi | 4,7 | 249 |
| 194 | Madagascar | 4,1 | 233 |
| 195 | Eritrea | 3,7 | 221 |
| 196 | Timor Oriental | 3,3 | 209 |
| 197 | Etiopía | 2,5 | 182 |
| 198 | Vietnam | 2,5 | 182 |

## 🎭 ¿Qué países ganaron más premios Nobel por habitante?

- Tipo: por país · premios Nobel por millón de habitantes · por persona
- Fuente: Wikipedia, «List of Nobel laureates by country» (premiados por país), y población de la ONU

| # | Zona | Valor | Puntos si el pin cae adentro |
|---|---|---|---|
| 1 | Islas Feroe | 18,27 | 1000 |
| 2 | Santa Lucía | 11,16 | 782 |
| 3 | Islandia | 7,74 | 651 |
| 4 | Suecia | 3,22 | 420 |
| 5 | Suiza | 3,04 | 408 |
| 6 | Luxemburgo | 3,01 | 406 |
| 7 | Austria | 2,74 | 387 |
| 8 | Noruega | 2,54 | 373 |
| 9 | Dinamarca | 2,35 | 359 |
| 10 | Irlanda | 2,12 | 341 |
| 11 | Reino Unido | 2,08 | 337 |
| 12 | Hungría | 1,65 | 301 |
| 13 | Israel | 1,51 | 287 |
| 14 | Timor Oriental | 1,44 | 281 |
| 15 | Alemania | 1,37 | 274 |
| 16 | Estados Unidos | 1,24 | 261 |
| 17 | Países Bajos | 1,22 | 258 |
| 18 | Francia | 1,17 | 253 |
| 19 | Lituania | 1,05 | 240 |
| 20 | Bélgica | 1,02 | 236 |
| 21 | Finlandia | 0,89 | 221 |
| 22 | Canadá | 0,76 | 204 |
| 23 | Chipre | 0,74 | 201 |
| 24 | Trinidad y Tobago | 0,67 | 191 |
| 25 | Bielorrusia | 0,66 | 190 |
| 26 | Nueva Zelanda | 0,58 | 178 |
| 27 | Australia | 0,57 | 177 |
| 28 | República Checa | 0,56 | 175 |
| 29 | Macedonia del Norte | 0,55 | 174 |
| 30 | Letonia | 0,53 | 170 |
| 31 | Polonia | 0,49 | 164 |
| 32 | Liberia | 0,36 | 140 |
| 33 | Italia | 0,35 | 138 |
| 34 | Japón | 0,27 | 122 |
| 35 | Rusia | 0,21 | 107 |
| 36 | Rumania | 0,21 | 107 |
| 37 | Grecia | 0,2 | 105 |
| 38 | Costa Rica | 0,2 | 105 |
| 39 | Sudáfrica | 0,19 | 102 |
| 40 | Ucrania | 0,19 | 102 |
| 41 | Portugal | 0,19 | 102 |
| 42 | España | 0,17 | 96 |
| 43 | Líbano | 0,17 | 96 |
| 44 | Túnez | 0,16 | 94 |
| 45 | Bulgaria | 0,15 | 91 |
| 46 | Argentina | 0,11 | 78 |
| 47 | Guatemala | 0,11 | 78 |
| 48 | Chile | 0,1 | 74 |
| 49 | Azerbaiyán | 0,1 | 74 |
| 50 | Jordania | 0,09 | 70 |
| 51 | Venezuela | 0,07 | 62 |
| 52 | Corea del Sur | 0,06 | 57 |
| 53 | Egipto | 0,05 | 52 |
| 54 | Argelia | 0,04 | 47 |
| 55 | Colombia | 0,04 | 47 |
| 56 | Turquía | 0,03 | 41 |
| 57 | Ghana | 0,03 | 41 |
| 58 | Marruecos | 0,03 | 41 |
| 59 | Perú | 0,03 | 41 |
| 60 | Arabia Saudita | 0,03 | 41 |
| 61 | Yemen | 0,03 | 41 |
| 62 | México | 0,02 | 33 |
| 63 | Irán | 0,02 | 33 |
| 64 | Irak | 0,02 | 33 |
| 65 | Kenia | 0,02 | 33 |
| 66 | Birmania | 0,02 | 33 |
| 67 | Tanzania | 0,02 | 33 |
| 68 | India | 0,01 | 23 |
| 69 | Pakistán | 0,01 | 23 |
| 70 | Bangladés | 0,01 | 23 |
| 71 | R. D. del Congo | 0,01 | 23 |
| 72 | Etiopía | 0,01 | 23 |
| 73 | Filipinas | 0,01 | 23 |
| 74 | Vietnam | 0,01 | 23 |
