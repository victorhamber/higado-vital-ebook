export interface Recipe {
  id: string;
  name: string;
  time: string;
  servings: string;
  calories: string;
  ingredients: string[];
  preparation: string[];
  tips?: string[];
}

export interface Chapter {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  image: string;
  color: string;
  recipes: Recipe[];
}

export const HERO_IMAGE = "https://mgx-backend-cdn.metadl.com/generate/images/1068856/2026-03-29/aafb876d-962b-401b-ad45-d41728599255.png";

export const CHAPTER_IMAGES: Record<string, string> = {
  "sopas": "https://mgx-backend-cdn.metadl.com/generate/images/1068856/2026-03-29/e7708297-5fe7-47a0-9e97-ffd881340d84.png",
  "pescados": "https://mgx-backend-cdn.metadl.com/generate/images/1068856/2026-03-29/d9352dfa-2437-419c-8d88-fe5a8ccef062.png",
  "pollo": "https://mgx-backend-cdn.metadl.com/generate/images/1068856/2026-03-29/75dcb46f-a1e7-428b-9921-ad67481f9f89.png",
  "ensaladas": "https://mgx-backend-cdn.metadl.com/generate/images/1068856/2026-03-29/74c00daa-3aff-49e6-8919-333e069d029a.png",
  "miscelaneos": "https://mgx-backend-cdn.metadl.com/generate/images/1068856/2026-03-29/c562c7e4-a22a-4b72-bc78-1d3796aa7f2b.png",
};

export const chapters: Chapter[] = [
  {
    id: "sopas",
    number: 1,
    title: "Sopas y Cremas",
    subtitle: "Reconfortantes y nutritivas",
    image: CHAPTER_IMAGES.sopas,
    color: "#D4763C",
    recipes: [
      {
        id: "sopa-vegetales",
        name: "Sopa de Vegetales Casera",
        time: "45 min",
        servings: "2 porciones",
        calories: "156 cal/porción",
        ingredients: [
          "3 tazas de caldo de pollo (sin piel o grasa)",
          "1 papa pequeña",
          "1 zanahoria pequeña",
          "½ taza de calabaza o auyama",
          "1 apio pequeño",
          "½ taza de vainitas",
          "¼ taza de cilantro",
          "½ taza de cebolla larga picadita",
          "½ taza de ajo porro picadito",
          "1 cucharada de aceite de oliva",
          "Sal y pimienta al gusto"
        ],
        preparation: [
          "Corta la cebolla, el ajo y el ajo porro; colócalos en una olla grande con el aceite y sofríe hasta marchitar.",
          "Lava y retira la piel de la papa, auyama, el apio y la zanahoria.",
          "Corta todos los ingredientes en trozos pequeños y colócalos en la olla con el caldo de pollo.",
          "Cocina a fuego medio por media hora o hasta que los vegetales se ablanden.",
          "De último, agrega el cilantro, sirve y disfruta."
        ]
      },
      {
        id: "crema-brocoli",
        name: "Crema de Brócoli y Acelgas",
        time: "35 min",
        servings: "2 porciones",
        calories: "256 cal/porción",
        ingredients: [
          "1 cucharada de aceite de oliva",
          "1 diente de ajo machacado",
          "½ cebolla picada",
          "1 cabeza mediana de brócoli en brotes",
          "2½ tazas de agua o caldo de vegetales",
          "¼ cucharada de sal",
          "¼ cucharada de pimienta negra",
          "¼ cucharada de tomillo seco",
          "1 taza de hojas de acelgas frescas",
          "Jugo de ½ limón"
        ],
        preparation: [
          "En una olla mediana coloca aceite de oliva y sofríe la cebolla picada hasta marchitar.",
          "Agrega el ajo machacado y sofríe 1 minuto.",
          "Agrega los brotes de brócoli y sofríe 4 minutos.",
          "Vierte el agua o caldo, sal, pimienta y tomillo. Tapa y cocina a fuego lento 8-10 minutos.",
          "Reposa 10 min. Vierte en licuadora con las acelgas y licúa.",
          "Sirve con jugo de limón."
        ]
      },
      {
        id: "crema-auyama",
        name: "Crema de Auyama",
        time: "20 min",
        servings: "2 porciones",
        calories: "160 cal/porción",
        ingredients: [
          "½ kg de auyama",
          "2 dientes de ajo picados",
          "½ taza de cebolla picada",
          "¼ taza de ajo porro picado",
          "2 tazas de consomé de pollo",
          "1 cucharada de aceite de oliva",
          "1 cdita de sal marina",
          "¼ cdita de pimienta molida"
        ],
        preparation: [
          "Corta la auyama en trozos grandes, aplica sal marina, envuelve en aluminio y hornea a 350° hasta ablandar.",
          "En una olla, sofríe ajo, cebolla y ajo porro en aceite de oliva 5 minutos.",
          "Agrega el consomé y hierve.",
          "Baja del fuego, reposa y licúa con la auyama asada.",
          "Sal y pimienta al gusto."
        ],
        tips: ["Esta receta sirve de referencia para preparar crema de papa, apio o cualquier otro tubérculo."]
      },
      {
        id: "sopa-pollo",
        name: "Sopa de Pollo con Vegetales",
        time: "30 min",
        servings: "2 porciones",
        calories: "190 cal/porción",
        ingredients: [
          "1 litro de agua",
          "160 g de pollo en trozos",
          "1 ajo porro finamente cortado",
          "1 cebolla grande",
          "2 dientes de ajo machacados",
          "¼ pimentón rojo",
          "2 ajíes dulces",
          "1 rama de celery",
          "1 rama de cebollín",
          "1 rama de cilantro",
          "1 rama de perejil",
          "140 g de auyama en cubos",
          "1 zanahoria en cubos",
          "2 cdas de aceite de oliva",
          "Sal y pimienta al gusto"
        ],
        preparation: [
          "Limpia el pollo y colócalos en una olla. Agrega la cebolla, ajo, ramas verdes y cocina a fuego medio una hora.",
          "Corta en dados el pimentón y ají dulce y agrégalos.",
          "Salpimenta y agrega las verduras picadas.",
          "Cocina suavemente hasta que estén tiernos.",
          "Rectifica sal y pimienta y sirve."
        ]
      }
    ]
  },
  {
    id: "pescados",
    number: 2,
    title: "Pescados y Mariscos",
    subtitle: "Frescos y llenos de omega-3",
    image: CHAPTER_IMAGES.pescados,
    color: "#2E86AB",
    recipes: [
      {
        id: "salmon-capresa",
        name: "Salmón con Ensalada Capresa",
        time: "25 min",
        servings: "1 porción",
        calories: "350 cal/porción",
        ingredients: [
          "1 filete de salmón",
          "1 cda de mezcla de especias ahumadas",
          "1 tomate en rebanadas",
          "2 cdas de albahaca picada",
          "2 cdas de aceite de oliva",
          "Queso de cabra o mozzarella",
          "Sal y pimienta al gusto"
        ],
        preparation: [
          "Condimenta el salmón con especias ahumadas, sal y pimienta.",
          "Cocínalo en sartén de teflón con aceite de oliva 5-10 minutos.",
          "Para la ensalada, coloca tomate, albahaca y queso, agrega aceite de oliva, sal y pimienta."
        ],
        tips: ["Puedes sustituir el salmón por jurel, carite o atún."]
      },
      {
        id: "barcos-berenjena",
        name: "Barcos de Berenjena con Atún y Tomate",
        time: "30 min",
        servings: "2 porciones",
        calories: "420 cal/porción",
        ingredients: [
          "2 berenjenas frescas",
          "1 lata de atún en agua o aceite de oliva",
          "2 tomates en cuadros",
          "1 cda de aceite de oliva",
          "1 cdita de sal",
          "1 ramita de albahaca",
          "1 cdita de pimienta",
          "Jugo de ½ limón",
          "1 ramita de perejil"
        ],
        preparation: [
          "Corta la berenjena en mitades, ponle sal para soltar el líquido amargo.",
          "Hornéalas con pequeños cortes.",
          "Para el relleno: sofríe tomate con aceite, albahaca, limón, pimienta y sal. Añade el atún.",
          "Saca la pulpa de la berenjena e incorpórala al relleno.",
          "Mezcla y rellena la berenjena. Sirve con perejil."
        ],
        tips: ["Puedes sustituir el atún por pollo o carne molida."]
      },
      {
        id: "pasta-arroz-camarones",
        name: "Pasta de Arroz con Camarones, Coco, Jengibre y Cúrcuma",
        time: "30 min",
        servings: "4 porciones",
        calories: "664 cal/porción",
        ingredients: [
          "½ kilo de vermicelli de arroz",
          "½ kilo de camarones",
          "2 cdas de aceite de coco virgen",
          "1 cebolla pequeña en julianas",
          "4 dientes de ajo picados",
          "Jengibre pelado y molido",
          "1 cda de cúrcuma en polvo",
          "1 taza de leche de coco sin azúcar",
          "Sal rosada y pimienta al gusto",
          "2 cdas de miel",
          "1 cda de salsa de pescado",
          "Perejil picado",
          "Hojuelas tostadas de coco"
        ],
        preparation: [
          "Calienta aceite de coco en sartén antiadherente. Cocina cebolla y ajo 3 min.",
          "Agrega jengibre, cúrcuma y pimienta; cocina 1 min.",
          "Agrega leche de coco, miel y ¼ taza de agua. Hierve 5 min.",
          "En otro sartén, saltea los camarones en aceite de coco.",
          "Hierve agua con sal, coloca los vermicelli y retira del fuego tras 4 min.",
          "Escurre y sumerge en agua helada.",
          "Mezcla camarones con la salsa. Sirve con hojuelas de coco y perejil."
        ]
      },
      {
        id: "hamburguesas-camarones",
        name: "Hamburguesas de Camarones",
        time: "30 min",
        servings: "4 porciones",
        calories: "540 cal/porción",
        ingredients: [
          "½ kg de camarones pelados y desvenados",
          "1 huevo",
          "2 cdas de mantequilla líquida",
          "Jugo y ralladura de limón",
          "Aceite de sésamo",
          "Cebollín, ajo en polvo, paprika en polvo",
          "Ralladura de jengibre",
          "Sal y pimienta al gusto",
          "Pan integral (opcional), rúcula, cilantro, tomate, pimientos"
        ],
        preparation: [
          "Coloca sal a los camarones para que pierdan agua.",
          "Procesa la mitad en un procesador con mantequilla y huevo. La otra mitad déjalos en trozos.",
          "Sazona todo con aceite de sésamo, jugo y ralladura de limón, paprika, ajo en polvo, jengibre y cebollín.",
          "Mezcla bien, forma las hamburguesas en sartén antiadherente con aceite.",
          "Dora por ambos lados. Si deseas con pan integral, tuéstalo en el mismo sartén.",
          "Agrega rúcula, cilantro, tomate, pimientos y la salsa."
        ]
      },
      {
        id: "atun-aguacate-mango",
        name: "Atún Fresco con Aguacate y Mango",
        time: "25 min",
        servings: "2 porciones",
        calories: "360 cal/porción",
        ingredients: [
          "¼ de kilo de atún",
          "1 aguacate pequeño",
          "1 mango maduro",
          "⅓ de salsa de soya baja en sal",
          "4 cdas de aceite de sésamo tostado",
          "3 cditas de ajonjolí negro"
        ],
        preparation: [
          "Corta el atún, el aguacate y el mango en cuadritos.",
          "Mezcla con el aceite de sésamo y la salsa de soya.",
          "Rocía con semillas de ajonjolí negro."
        ]
      },
      {
        id: "hamburguesas-atun-garbanzos",
        name: "Hamburguesas de Atún y Garbanzos",
        time: "30 min",
        servings: "2 porciones",
        calories: "306 cal/porción",
        ingredients: [
          "1 lata mediana de atún en agua",
          "1 taza de garbanzos cocidos",
          "1 cda de harina de avena",
          "1 cda de cebollín picado",
          "1 clara de huevo",
          "1 cda de aceite de oliva",
          "Sal y pimienta al gusto"
        ],
        preparation: [
          "Mezcla todos los ingredientes para hacer una mezcla homogénea y moldear las hamburguesas.",
          "Colócalas en sartén de teflón con aceite en aerosol hasta dorar por ambas partes.",
          "Acompaña con una ensalada de tu preferencia."
        ]
      },
      {
        id: "tacos-pescado",
        name: "Tacos de Pescado a la Parrilla",
        time: "20 min",
        servings: "2 porciones",
        calories: "195 cal/porción",
        ingredients: [
          "300 g de pescado blanco (pargo)",
          "2 tortillas de maíz",
          "½ aguacate",
          "½ taza de repollo morado",
          "1 cebolla morada macerada en vinagre",
          "Jengibre, romero, cilantro, cebollín",
          "Aceite de oliva y de ajonjolí",
          "Piñones tostados",
          "Jugo de naranja, limón y mandarina",
          "Ajo en polvo, sal rosada, pimienta"
        ],
        preparation: [
          "Lava y limpia el pescado, agrégale cebolla, cebollín, jengibre, sal rosada y pimienta.",
          "Envuelve en aluminio y coloca a la parrilla o al horno.",
          "Hidrata el pargo con jugo de mandarina, naranja y limón.",
          "Corta el aguacate con cilantro, ajo en polvo, sal rosada y pimienta.",
          "Arma los tacos con el pargo, aguacate, repollo morado y cebolla morada.",
          "Rocía con piñones tostados."
        ]
      },
      {
        id: "camarones-risotto-coliflor",
        name: "Camarones con Risotto de Coliflor y Champiñones",
        time: "30 min",
        servings: "1 porción",
        calories: "123 cal/porción",
        ingredients: [
          "1 taza de arroz de coliflor",
          "2 cdas de cebolla morada",
          "1 taza de champiñones fileteados",
          "½ cda de aceite de oliva",
          "1 cda de vino blanco o espumante",
          "1 cda de queso pecorino o parmesano rallado",
          "Sal y pimienta al gusto",
          "5 camarones a la plancha"
        ],
        preparation: [
          "Corta la cebolla morada en cuadritos y filetea los hongos.",
          "Calienta la sartén a temperatura media-alta. Echa el aceite de oliva y vierte la cebolla morada.",
          "Sofríe 2 minutos. Incorpora los champiñones, revuelve y tapa.",
          "A los 3 minutos destapa y agrega el arroz de coliflor. Mezcla y añade el vino.",
          "Añade sal y pimienta al gusto. Apaga la hornilla y agrega el queso.",
          "Adorna con tocineta y perejil. Acompaña con camarones a la plancha."
        ]
      },
      {
        id: "camarones-arroz-integral",
        name: "Camarones con Arroz Integral y Hongos",
        time: "20 min",
        servings: "3 porciones",
        calories: "123 cal/porción",
        ingredients: [
          "1 taza de arroz integral",
          "2½ tazas de caldo de pollo",
          "1 cebolla morada pequeña en cuadritos",
          "1½ taza de hongos rebanados",
          "⅓ taza de cilantro cortadito",
          "1½ cda de aceite de oliva",
          "Sal al gusto",
          "Camarones salteados con vegetales y espárragos"
        ],
        preparation: [
          "Sofríe en aceite de oliva la cebolla con los hongos.",
          "Agrega el arroz, el caldo de pollo y cilantro.",
          "Revuelve y tapa. Cocina a fuego medio hasta que el arroz esté listo.",
          "Acompaña con camarones salteados con vegetales y espárragos."
        ]
      },
      {
        id: "camarones-pina-papitas",
        name: "Camarones con Piña y Papitas",
        time: "35 min",
        servings: "1 porción",
        calories: "478 cal/porción",
        ingredients: [
          "140 g de camarones",
          "130 g de piña",
          "130 g de papas",
          "Cebollín verde, perejil fresco, eneldo fresco",
          "Limón",
          "2 cdas de aceite de oliva",
          "Sal y pimienta"
        ],
        preparation: [
          "Corta las papas en dos partes, rocía con aceite de oliva y especias italianas.",
          "Cocina al horno hasta que estén blandas.",
          "Lava bien los camarones, coloca sal, pimienta y un poco de limón.",
          "Cocina en sartén con aceite de oliva hasta que estén rosados.",
          "Corta la piña en cuadritos y agrégala a los camarones.",
          "Sirve con las papitas al horno."
        ]
      },
      {
        id: "camarones-salsa-rabano",
        name: "Camarones a la Parrilla con Salsa de Rábano",
        time: "15 min",
        servings: "1 porción",
        calories: "160 cal/porción",
        ingredients: [
          "150 g de camarones crudos y limpios",
          "Sal al gusto",
          "Zumo de 1 limón",
          "Perejil y rábanos al gusto",
          "Salsa: 1½ taza de salsa de tomate, 3 cdas de coco rallado, ¼ cebolla, 1 cdita de jengibre, pimienta guayabita, edulcorante, zumo de 1 limón, 3 cdas de vinagre de arroz"
        ],
        preparation: [
          "Seca bien los camarones, coloca sal al gusto.",
          "Coloca a la parrilla hasta que cambien de color y estén rosados.",
          "Sirve con perejil, pedacitos de rábano y la salsa de rábano.",
          "Para la salsa: mezcla todos los ingredientes en un procesador o licuadora."
        ]
      },
      {
        id: "pinchos-camarones",
        name: "Pinchos de Camarones con Piña",
        time: "25 min",
        servings: "2 porciones",
        calories: "150 cal/porción",
        ingredients: [
          "240 g de camarones crudos con su concha",
          "150 g de piña fresca",
          "Limón",
          "Mix de curry",
          "Sal y pimienta al gusto",
          "Palitos para pinchos"
        ],
        preparation: [
          "Lava y limpia los camarones. Marina con jugo de limón, mix de curry, sal y pimienta al gusto.",
          "Corta la piña en trozos medianos y colócale un poco del mix de curry.",
          "Arma los pinchos alternando camarón y piña.",
          "Colócalos al grill o a la plancha y dora por ambos lados.",
          "Acompaña con cualquier ensalada."
        ]
      },
      {
        id: "poke-bowl",
        name: "Poke Bowl de Salmón y Atún",
        time: "45 min",
        servings: "2 porciones",
        calories: "640 cal/porción",
        ingredients: [
          "100 g de atún",
          "100 g de salmón",
          "100 g de cangrejo",
          "½ cebolla, 1 diente de ajo",
          "2 cdas de aceite de oliva",
          "Zanahoria rallada, rábano en rodajas, pepino",
          "200 g de aguacate",
          "80 g de maíz dulce",
          "Semillas de sésamo negras, wakame",
          "Aderezos: salsa de anguila, vinagre de arroz, aceite de sésamo, salsa teriyaki, sriracha"
        ],
        preparation: [
          "Coloca aceite de oliva con cebolla y ajo; dora hasta marchitar. Agrega la quínoa, revuelve y agrega 2½ tazas de agua; cocina hasta al dente.",
          "Corta en cuadritos el atún y salmón frescos. Desmenuza el cangrejo.",
          "Ralla la zanahoria, rebana todos los vegetales.",
          "Mezcla los aderezos con los ingredientes.",
          "Sirve en un bowl y agrega maíz y semillas de sésamo."
        ]
      },
      {
        id: "camarones-salsa-mani",
        name: "Camarones a la Plancha con Salsa de Maní",
        time: "20 min",
        servings: "2 porciones",
        calories: "270 cal/porción",
        ingredients: [
          "240 g de camarones",
          "Mostaza, curry, paprika en polvo",
          "Aceite de sésamo",
          "Sal rosada y pimienta",
          "Salsa: ¼ taza de crema de mantequilla de maní, ¼ taza de caldo de camarón, ½ taza de cebolla, 2 dientes de ajo, ½ ají picante"
        ],
        preparation: [
          "Seca bien los camarones. Mezcla mostaza, curry, paprika, aceite de sésamo, sal y pimienta.",
          "Marina los camarones unos minutos.",
          "Cocina en plancha bien caliente hasta que estén rosados.",
          "Para la salsa: sofríe ajo, cebolla y ají, coloca la crema de maní y el caldo en la licuadora.",
          "Agrega la salsa a los camarones."
        ]
      },
      {
        id: "salmon-ensalada-mazorca",
        name: "Salmón a la Plancha con Ensalada Fresca y Mazorca",
        time: "30 min",
        servings: "1 porción",
        calories: "580 cal/porción",
        ingredients: [
          "150 g de filete de salmón fresco",
          "1 cdita de aceite de sésamo",
          "1 cdita de salsa soya",
          "Lechuga o rúcula, ½ tomate, ½ zanahoria rallada, ½ rábano",
          "1 mazorca de maíz",
          "1 cda de aceite de oliva",
          "Eneldo fresco o seco",
          "Sal y pimienta al gusto"
        ],
        preparation: [
          "Adereza el filete de salmón con aceite de sésamo, salsa soya y eneldo, marina unos minutos.",
          "Cocina en sartén de teflón o plancha y dora por ambos lados.",
          "Mezcla ingredientes de la ensalada y agrega aderezo.",
          "Cocina las mazorcas de maíz y frota con mantequilla con ajo y sal al gusto."
        ]
      },
      {
        id: "risotto-brocoli-camarones",
        name: "Risotto de Brócoli con Camarones a la Plancha",
        time: "45 min",
        servings: "1 porción",
        calories: "412 cal/porción",
        ingredients: [
          "6 arbolitos de brócoli",
          "50 g de arroz Arborio",
          "1 cda de aceite de oliva",
          "200 cc de caldo de pollo o vegetales",
          "½ cebolla mediana, 1 diente de ajo",
          "2 cdas de ajo porro o puerro",
          "Sal y pimienta",
          "1 cdita de mantequilla fría sin sal",
          "20 g de queso parmesano rallado",
          "Camarones con mostaza, cúrcuma y paprika"
        ],
        preparation: [
          "Salpimenta los camarones, agrega mostaza, cúrcuma y paprika. Dóralos en la plancha.",
          "Lava el brócoli: corta las florecitas para decoración, filetea las ramas y corta el tallo en cubitos.",
          "Calienta el caldo. En una olla grande, dora en aceite de oliva la cebolla, ajo porro y ajo.",
          "Agrega el arroz y mezcla hasta que los granos estén brillantes.",
          "Agrega caldo cucharón a cucharón, incorporando el tallo de brócoli, luego las ramas.",
          "Cuando el arroz esté al dente, agrega queso parmesano y mantequilla fría.",
          "Bate enérgicamente para dar cremosidad. Sirve con las florecitas de brócoli."
        ]
      },
      {
        id: "camarones-salsa-tomate",
        name: "Camarones en Salsa de Tomate y Cebolla con Arroz Blanco",
        time: "20 min",
        servings: "2 porciones",
        calories: "340 cal/porción",
        ingredients: [
          "240 g de camarones",
          "220 g de arroz blanco cocido",
          "2 tomates",
          "1 cebolla",
          "1 manojo de perejil",
          "1 cda de aceite de oliva",
          "Sal y pimienta al gusto"
        ],
        preparation: [
          "Lava los camarones, limpia y pela.",
          "Pela y rebana cebolla, ajo, tomates y perejil en trozos finos.",
          "En una sartén con aceite de oliva a fuego medio, sofríe la cebolla y el ajo hasta transparentar.",
          "Agrega los tomates, incorpora el perejil, salpimenta y deja 10 minutos.",
          "Añade los camarones, revuelve y deja 5 minutos más hasta que estén rosáceos.",
          "Combina con arroz blanco."
        ]
      },
      {
        id: "camarones-quinoa",
        name: "Camarones a la Plancha y Piña con Quínoa a la Primavera",
        time: "25 min",
        servings: "1 porción",
        calories: "580 cal/porción",
        ingredients: [
          "150 g de camarones",
          "2 rebanadas de piña",
          "60 g de quínoa",
          "1 cda de aceite",
          "½ cebolla picada fina",
          "1 diente de ajo picado fino",
          "½ zanahoria en cubos",
          "½ pimentón rojo en cubos",
          "50 g de petit pois",
          "Sal al gusto"
        ],
        preparation: [
          "Calienta el aceite, agrega cebolla hasta transparentar.",
          "Agrega ajo, zanahoria y pimentón 5 minutos.",
          "Añade la quínoa y revuelve. Agrega agua, hierve y agrega petit pois.",
          "Baja el fuego, tapa y cocina 15 minutos. Reposa 3 minutos.",
          "Salpimenta los camarones con paprika y ajo, dóralos en sartén.",
          "Corta la piña y dórala. ¡Listo para servir!"
        ]
      },
      {
        id: "camarones-papa-gratinada",
        name: "Camarones a la Plancha, Papa Horneada Gratinada y Ensalada",
        time: "30 min",
        servings: "1 porción",
        calories: "534 cal/porción",
        ingredients: [
          "150 g de camarones",
          "1 papa mediana",
          "20 g de queso rallado",
          "1 cdita de mantequilla",
          "Lechuga, 1 tomate, 5 aceitunas",
          "Sal y pimienta al gusto",
          "1 cda de aceite de oliva",
          "Vinagre balsámico"
        ],
        preparation: [
          "Salpimenta los camarones, agrega paprika y ajo, dóralos en sartén.",
          "Asa la papa envuelta en aluminio en el horno 45 minutos a temperatura máxima.",
          "Al estar lista, haz un corte en forma de cruz, coloca queso, mantequilla, sal y pimienta.",
          "Hornea 15 minutos más para gratinar.",
          "Combina papa y camarones con ensalada de lechuga, tomate y aceitunas con aderezo balsámico."
        ]
      }
    ]
  },
  {
    id: "pollo",
    number: 3,
    title: "Pollo",
    subtitle: "Versátil y delicioso",
    image: CHAPTER_IMAGES.pollo,
    color: "#C44536",
    recipes: [
      {
        id: "wrap-pollo",
        name: "Wrap de Pollo con Vegetales",
        time: "30 min",
        servings: "1 porción",
        calories: "450 cal/porción",
        ingredients: [
          "1 pan de pita integral o fajita de harina integral",
          "1 taza de pechuga de pollo a la parrilla en tiras",
          "2 cdas de yogur bajo en grasa",
          "⅓ taza de apio picado",
          "½ tomate en rodajas",
          "¼ cebolla picada",
          "1 cdita de mostaza",
          "1 cda de salsa de tomate"
        ],
        preparation: [
          "Condimenta el pollo con aceite de oliva, sal y pimienta.",
          "Cocina en la parrilla 4 minutos por cada lado.",
          "Corta la pechuga en tiras o cubos. Calienta el pan de pita.",
          "Agrega pollo, yogur, apio, tomate, cebolla, mostaza y salsa de tomate.",
          "Enrolla con cuidado. Corta por la mitad y ¡a disfrutar!"
        ]
      },
      {
        id: "tortilla-pollo-aguacate",
        name: "Tortilla Integral de Pollo con Aguacate",
        time: "20 min",
        servings: "1 porción",
        calories: "322 cal/porción",
        ingredients: [
          "80 g de pollo",
          "1 cebolla morada en julianas",
          "Ajo",
          "⅓ taza de hongos",
          "3 rebanadas de aguacate",
          "2 hojas de lechugas mixtas",
          "Hierbas provenzales",
          "Reducción de vinagre balsámico",
          "Aceite de oliva"
        ],
        preparation: [
          "Corta el pollo en tiritas y sazona con hierbas.",
          "Sofríe la cebolla y ajo con aceite de oliva, agrega los hongos y luego el pollo.",
          "Calienta la tortilla, agrega el pollo con cebolla y hongos.",
          "Coloca lechugas mixtas, aguacate y un poquito de reducción de vinagre balsámico."
        ]
      },
      {
        id: "arepas-batata",
        name: "Arepas de Batata con Pollo",
        time: "25 min",
        servings: "1 porción",
        calories: "350 cal/porción",
        ingredients: [
          "Batatas",
          "Pollo guisado con tomate, cebolla y ajo",
          "Aguacate",
          "Queso rallado",
          "Sal y pimienta al gusto"
        ],
        preparation: [
          "Cocina la batata, retira la piel y las partes duras.",
          "Amasa el puré con sal y aceite vegetal, dale forma de arepa.",
          "Dora a la plancha por ambos lados y lleva al horno para tostar.",
          "Rellena con pollo guisado, aguacate y queso rallado."
        ]
      },
      {
        id: "pollo-aguacate",
        name: "Pollo con Aguacate",
        time: "30 min",
        servings: "4 porciones",
        calories: "330 cal/porción",
        ingredients: [
          "150 g de pechuga de pollo",
          "1 diente de ajo y cebolla cortados finamente",
          "Sal y pimienta al gusto",
          "2 cdas de aceite de oliva",
          "100 g de aguacate",
          "5 g de cilantro",
          "5 g de cebollín",
          "1 limón"
        ],
        preparation: [
          "Adoba el pollo con sal y pimienta.",
          "En un sartén con aceite de oliva, cocina el ajo y cebolla hasta marchitar, luego coloca el pollo para sellar, dorar y cocinar.",
          "Corta el aguacate en cubos, agrégale sal, aceite de oliva, cilantro, cebollín y jugo de limón.",
          "Mezcla con el pollo."
        ]
      },
      {
        id: "pollo-especias-italianas",
        name: "Pollo con Especias Italianas, Ensalada Caprese y Plátano",
        time: "30 min",
        servings: "1 porción",
        calories: "584 cal/porción",
        ingredients: [
          "130 g de pechuga de pollo (filete)",
          "130 g de plátano",
          "Rúcula, albahaca al gusto",
          "Tomate seco en aceite de oliva",
          "20 g de aceitunas negras rebanadas",
          "20 g de queso de cabra en crema",
          "Especias italianas, mostaza en polvo",
          "Aceite de oliva",
          "Reducción de vinagre balsámico",
          "Jugo de limón, sal y pimienta"
        ],
        preparation: [
          "Marina la pechuga con especias italianas, mostaza en polvo, aceite de oliva, sal y pimienta.",
          "Mezcla rúcula y albahaca previamente lavados, agrega aceitunas y queso de cabra.",
          "Agrega aderezo de vinagre balsámico."
        ]
      },
      {
        id: "pechuga-pina-arroz",
        name: "Pechuga de Pollo Asada con Piña sobre Arroz Primavera",
        time: "30 min",
        servings: "1 porción",
        calories: "584 cal/porción",
        ingredients: [
          "150 g de filete de pechuga de pollo",
          "2 rebanadas de piña",
          "60 g de arroz blanco",
          "1 cda de aceite",
          "½ cebolla picada fina",
          "1 diente de ajo picado fino",
          "½ zanahoria en cubos",
          "½ pimentón rojo en cubos",
          "50 g de petit pois",
          "Sal al gusto"
        ],
        preparation: [
          "Calienta el aceite, agrega cebolla hasta transparente.",
          "Agrega ajo, zanahoria y pimentón 5 minutos.",
          "Añade arroz y revuelve. Agrega agua, hierve y agrega petit pois.",
          "Baja el fuego, tapa y cocina 15 minutos.",
          "Salpimenta la pechuga y cocínala en el airfryer o sartén.",
          "Corta las rebanadas de piña y dóralas. Sirve todo junto."
        ]
      }
    ]
  },
  {
    id: "ensaladas",
    number: 4,
    title: "Ensaladas y Vegetales",
    subtitle: "Frescas y coloridas",
    image: CHAPTER_IMAGES.ensaladas,
    color: "#5B8C3E",
    recipes: [
      {
        id: "ensalada-mediterranea",
        name: "Ensalada Mediterránea",
        time: "35 min",
        servings: "4 porciones",
        calories: "402 cal/porción",
        ingredients: [
          "4 pechugas de pollo (opcional)",
          "¼ taza de aceite de oliva",
          "1 cda de sazonador italiano",
          "Jugo de ½ limón",
          "¼ taza de aceitunas negras",
          "½ taza de queso feta",
          "½ cebolla morada en rodajas",
          "1 lechuga romana",
          "Ralladura de limón, sal, pimienta",
          "Tomates cherry"
        ],
        preparation: [
          "Precalienta la parrilla y barniza con aceite de oliva.",
          "Salpimenta las pechugas y cocínalas 4 minutos por lado.",
          "En un bol grande mezcla aceite de oliva, sazonador italiano, jugo y ralladura de limón, sal y pimienta.",
          "Agrega aceitunas, queso, cebolla, tomate cherry y lechuga.",
          "Divide en 4 platos con las pechugas encima."
        ]
      },
      {
        id: "ensalada-pollo-asiatica",
        name: "Ensalada de Pollo Asiática",
        time: "30 min",
        servings: "4 porciones",
        calories: "372 cal/porción",
        ingredients: [
          "1 zanahoria grande pelada",
          "3 tazas de col morada",
          "3 tazas de lechuga romana",
          "1 pimentón rojo en rodajas finas",
          "2 cdas de albahaca tailandesa picada",
          "2 tazas de pollo asado en tiras finas",
          "½ taza de almendras tostadas picadas",
          "1 cda de semillas de sésamo tostado",
          "Aderezo: ¼ taza de aceite de maní, 2 cdas de salsa de soja, 2 cdas de vinagre de arroz, ½ cdita de stevia"
        ],
        preparation: [
          "Con un pelador de verduras quita la piel de la zanahoria y agrega a un tazón grande.",
          "Agrega col, lechuga, pimentón, albahaca, pollo, almendras y semillas de sésamo.",
          "Mezcla el aderezo por separado y vierte sobre la ensalada."
        ],
        tips: ["Puedes sustituir el pollo por atún a la parrilla o hacer sándwiches de pan integral."]
      },
      {
        id: "ensalada-frijoles",
        name: "Ensalada de Frijoles Estilo Mediterráneo",
        time: "15 min",
        servings: "4 porciones",
        calories: "200 cal/porción",
        ingredients: [
          "1 lata de garbanzos escurridos",
          "1 lata de frijoles rojos escurridos",
          "1 tomate picado",
          "½ cebolla roja picada",
          "Jugo de ½ limón",
          "1 cda de aceite de oliva extra virgen",
          "Sal al gusto"
        ],
        preparation: [
          "Mezcla los garbanzos con los frijoles rojos (escurridos y enjuagados), el tomate picado, la cebolla roja picada, el jugo de limón y el aceite de oliva extra virgen.",
          "Sal al gusto."
        ],
        tips: ["Los vegetales y las legumbres proporcionan casi la mitad de tus necesidades diarias de fibra."]
      },
      {
        id: "ensalada-palmito",
        name: "Ensalada de Palmito Mediterránea",
        time: "20 min",
        servings: "2 porciones",
        calories: "305 cal/porción",
        ingredients: [
          "1 taza de corazones de palmito enlatados",
          "1 taza de garbanzos bajos en sodio",
          "6 tomates cherry cortados a la mitad",
          "¼ de cebolla roja en rodajas",
          "½ taza de hojas de albahaca",
          "½ taza de corazones de alcachofa marinados",
          "1 cda de aceite de oliva",
          "1 cda de vinagre de vino tinto",
          "½ cdita de pimienta negra",
          "1 cda de queso feta (opcional)"
        ],
        preparation: [
          "Corta los corazones de palmito en trozos pequeños y añade a un bol con garbanzos, tomates, cebolla, albahaca y corazones de alcachofa.",
          "Haz una vinagreta con aceite, vinagre de vino tinto, agua, pimienta y queso feta.",
          "Vierte sobre la ensalada y mezcla suavemente."
        ],
        tips: ["Puedes hacerla vegana omitiendo el queso feta."]
      },
      {
        id: "ensalada-pepino-yogurt",
        name: "Ensalada de Pepino con Yogurt",
        time: "10 min",
        servings: "2 porciones",
        calories: "20 cal/porción",
        ingredients: [
          "½ kilo de pepino",
          "½ taza de yogurt griego descremado",
          "1 cdita de mostaza",
          "2 cditas de vinagre",
          "½ cda de stevia",
          "½ cda de eneldo, cebollín y perejil picados",
          "1 cdita de sal y pimienta"
        ],
        preparation: [
          "Pela los pepinos, córtalos por la mitad, elimina las semillas y córtalos en rebanadas finas.",
          "Agrega sal y coloca en colador 30 minutos.",
          "Mezcla yogurt, mostaza, vinagre y stevia.",
          "Agrega los pepinos y las hierbas. Refrigera 1 hora."
        ]
      },
      {
        id: "ensalada-capresa",
        name: "Ensalada Capresa",
        time: "15 min",
        servings: "3 porciones",
        calories: "327 cal/porción",
        ingredients: [
          "4 tomates grandes",
          "¼ kilo de queso mozzarella",
          "1 taza de albahaca",
          "⅓ taza de aceite de oliva",
          "Sal y pimienta al gusto"
        ],
        preparation: [
          "Corta los tomates en cuadritos bien lavados.",
          "Pica en cuadritos el queso mozzarella, agrega la albahaca lavada y finamente cortada.",
          "Mezcla el aceite de oliva, sal y pimienta."
        ]
      },
      {
        id: "ensalada-zanahorias-vainitas",
        name: "Ensalada de Zanahorias y Vainitas",
        time: "15 min",
        servings: "3 porciones",
        calories: "160 cal/porción",
        ingredients: [
          "120 g de vainitas",
          "150 g de zanahoria",
          "1 cebolla morada",
          "Vinagreta: ⅓ taza de aceite de oliva, 2 cdas de vinagre, 1 cda de mostaza, 2 cdas de stevia, sal y pimienta, 4 cdas de agua helada"
        ],
        preparation: [
          "Lava las vainitas, corta las puntas y pica en tiras. Hierve con agua y sal hasta ablandar; sumerge en agua helada.",
          "Las zanahorias: pela, pica en rebanadas delgadas y tiras. Hierve 4 minutos, sumerge en agua helada.",
          "Corta cebolla morada en julianas.",
          "Mezcla las vainitas, zanahorias y cebollas con la vinagreta. Refrigera 1 hora antes de servir."
        ]
      },
      {
        id: "ensalada-lechuga-toronja",
        name: "Ensalada de Lechuga con Toronja y Aguacate",
        time: "15 min",
        servings: "2 porciones",
        calories: "220 cal/porción",
        ingredients: [
          "Lechuga o col rizada",
          "Toronja",
          "Aguacate",
          "Almendras fileteadas tostadas",
          "Aceite de oliva",
          "Jugo de limón",
          "Sal y pimienta"
        ],
        preparation: [
          "Lava y seca bien las lechugas, utiliza solo las hojas eliminando las partes duras.",
          "Adereza con aceite de oliva y sal para impregnar las hojas.",
          "Extrae sin piel los gajos de toronja, corta el aguacate en daditos medianos.",
          "Tuesta las almendras fileteadas.",
          "Mezcla todos los ingredientes y agrega un toque de pimienta."
        ]
      },
      {
        id: "ensalada-camarones",
        name: "Ensalada de Camarones",
        time: "20 min",
        servings: "5 porciones",
        calories: "220 cal/porción",
        ingredients: [
          "700 g de camarones hervidos",
          "1½ cda de aceite de oliva",
          "1½ cdita de ajo en polvo",
          "¾ cdita de comino y paprika",
          "Aguacate, 1 cebolla, 1½ tomate",
          "⅓ taza de cebollín, ¼ taza de cilantro",
          "Salsa: 2 cdas de mayonesa de aguacate, 4 cdas de yogurt griego, jugo de ½ limón, sriracha, paprika, sal"
        ],
        preparation: [
          "En un bol mezcla los camarones con paprika, comino, ajo en polvo, sal y pimienta.",
          "Calienta la sartén con aceite de oliva y dora los camarones de ambos lados.",
          "Sirve sobre una cama de arroz, quinoa o lechuga.",
          "Agrega tomate, cebolla, aguacate, cebollín y cilantro."
        ]
      },
      {
        id: "ensalada-quinoa-capresa",
        name: "Ensalada de Quinoa Capresa",
        time: "25 min",
        servings: "4 porciones",
        calories: "305 cal/porción",
        ingredients: [
          "1 taza de quinoa cocida en 2 tazas de agua o caldo de pollo",
          "Antipasto de tomates secos y hongos en aceite de oliva",
          "Hojas de albahaca picadas",
          "120 g de queso de cabra Gouda rebanado",
          "50 g de aceitunas negras (opcional)"
        ],
        preparation: [
          "Cocina la quinoa en 2 tazas de agua o caldo de pollo.",
          "Mezcla con el antipasto de tomate, hongos, albahaca picadita y aceitunas en mitades.",
          "Agrega la mezcla a la quinoa cocida y coloca queso de cabra en lonjas finitas al final."
        ]
      },
      {
        id: "tostadas-lentejas",
        name: "Tostadas de Lentejas con Rúcula, Tomate y Pepino",
        time: "30 min",
        servings: "4 porciones",
        calories: "405 cal/porción",
        ingredients: [
          "½ kg de lentejas (remojadas día anterior)",
          "6 tazas de caldo de verduras",
          "½ taza de papas en cuadritos",
          "½ taza de zanahoria en rebanadas finas",
          "1 cebolla entera y 1 en cuadritos",
          "2 dientes de ajo machacados",
          "1 rama de canela",
          "2 cdas de aceite de oliva",
          "Sal y pimienta al gusto",
          "Tostadas, rúcula, tomate y pepino"
        ],
        preparation: [
          "Coloca las lentejas en olla grande con caldo de verduras y una cebolla cortada en cuatro. Cocina 20 minutos o hasta ablandar.",
          "Prepara un sofrito con aceite, cebolla en cuadritos y ajo machacado hasta marchitar 5 minutos.",
          "Agrega el sofrito a las lentejas. Agrega papas, zanahorias y rama de canela.",
          "Sal y pimienta al gusto. Hierve unos minutos más para secar el líquido.",
          "Sirve las lentejas sobre tostaditas con rúcula, tomate y pepino."
        ]
      },
      {
        id: "ensalada-mango-remolacha",
        name: "Ensalada de Mango y Remolacha",
        time: "35 min",
        servings: "3 porciones",
        calories: "97 cal/porción",
        ingredients: [
          "¼ kilo de remolacha",
          "2 mangos grandes en dados",
          "½ cebolla morada en julianas",
          "Endivias, lechugas y berros",
          "Vinagreta: ¼ taza de vinagre blanco, 1 cda de mostaza Dijon, 1 cda de curry, ½ taza de aceite, ½ cdita de miel, sal y pimienta"
        ],
        preparation: [
          "Cocina la remolacha hasta ablandar, pélala y córtala en dados.",
          "En un bowl coloca la remolacha, agrega 3 cucharadas de la vinagreta y remueve bien.",
          "Deja macerar un rato, agrega la cebolla y revuelve.",
          "En una ensaladera coloca hojas de lechuga, encima las remolachas, cebolla y mango.",
          "Sirve con vinagreta aparte."
        ]
      }
    ]
  },
  {
    id: "miscelaneos",
    number: 5,
    title: "Misceláneos",
    subtitle: "Desayunos, snacks y bebidas",
    image: CHAPTER_IMAGES.miscelaneos,
    color: "#8B6DB0",
    recipes: [
      {
        id: "avena-auyama",
        name: "Avena de Auyama",
        time: "15 min",
        servings: "1 porción",
        calories: "200 cal/porción",
        ingredients: [
          "¾ taza de avena original",
          "1 cdita de semilla de chía seca",
          "Sal al gusto",
          "¾ taza de leche de almendras sin azúcar",
          "¾ taza de agua",
          "2 cdas de puré de auyama o calabaza",
          "½ cdita de extracto puro de vainilla",
          "¼ cdita de canela",
          "1 sobre de stevia"
        ],
        preparation: [
          "En un recipiente mezcla las semillas de chía y la avena seca.",
          "Agrega el agua, leche de almendras, puré de calabaza, vainilla, canela y sal.",
          "Hierve en el microondas 2.5 minutos.",
          "Deja reposar 5-10 minutos para espesar.",
          "Agrega jarabe de arce y nueces picadas si deseas."
        ],
        tips: ["Si prefieres no usar microondas, mezcla todo en una olla a fuego medio hasta que hierva, sin dejar de revolver."]
      },
      {
        id: "avena-cambur-chia",
        name: "Avena con Cambur, Chía, Kiwi",
        time: "15 min",
        servings: "1 porción",
        calories: "320 cal/porción",
        ingredients: [
          "¾ taza de leche (o leche de almendras/coco)",
          "½ taza de avena en hojuela",
          "2 cdas de chía",
          "1 sobre de stevia",
          "Canela al gusto",
          "1 cda de mantequilla de maní",
          "1 cambur",
          "½ kiwi"
        ],
        preparation: [
          "Mezcla la leche con la avena, la chía y la stevia.",
          "Deja reposar en la nevera mínimo 1 hora.",
          "Luego agrega de topping el cambur, el kiwi y la mantequilla de maní.",
          "Añade canela y listo. ¡A disfrutar!"
        ],
        tips: ["Puedes agregar cacao en polvo, proteína en polvo o chocolate sin azúcar."]
      },
      {
        id: "panquecas-avena",
        name: "Panquecas de Avena con Cambur, Fresa y Kiwi",
        time: "20 min",
        servings: "1 porción",
        calories: "~380 cal/porción",
        ingredients: [
          "2 huevos",
          "½ taza de avena en hojuelas",
          "½ unidad de cambur",
          "¼ cdita de vainilla",
          "¼ taza de leche descremada o agua",
          "1 pizca de canela",
          "½ cdita de polvo de hornear",
          "Decorar: fresas, kiwi, sirope sin azúcar"
        ],
        preparation: [
          "Licúa todos los ingredientes y coloca la mezcla en un sartén antiadherente.",
          "Vierte la mezcla y cocina por ambos lados.",
          "El momento perfecto para voltear es cuando aparecen los huequitos en la superficie."
        ]
      },
      {
        id: "panquecas-fit",
        name: "Panquecas Fit",
        time: "15 min",
        servings: "2 porciones",
        calories: "381 cal/porción",
        ingredients: [
          "1 huevo + 3 claras",
          "¼ taza de harina de coco",
          "¼ taza de harina de almendras",
          "2 cdas de cacao en polvo",
          "2 sobres de edulcorante",
          "Agua (si mezcla queda espesa)",
          "1 cambur pequeño (topping)",
          "1 cda de chocolate negro sin azúcar (topping)"
        ],
        preparation: [
          "Mezcla todos los ingredientes en la licuadora menos el cambur y el chocolate.",
          "Cocina la mezcla en una sartén (salen entre 4 y 5 panquecas).",
          "Colócale el cambur en rodajas y el chocolate picadito encima."
        ]
      },
      {
        id: "tostadas-francesas",
        name: "Tostadas Francesas",
        time: "15 min",
        servings: "1 porción",
        calories: "~280 cal/porción",
        ingredients: [
          "1 huevo + 2 claras",
          "2 lonjas de pan integral",
          "3 cdas de leche",
          "2 sobres de stevia",
          "1 cdita de canela",
          "1 cdita de vainilla"
        ],
        preparation: [
          "Bate los huevos, añade la leche, la stevia, la canela y la vainilla.",
          "Remoja una lonja de pan.",
          "Calienta la sartén a temperatura media. Coloca la lonja remojada y tapa.",
          "Deja 2-3 minutos de cada lado.",
          "Acompaña con medio cambur y sirope sin azúcar."
        ]
      },
      {
        id: "tortilla-capresa",
        name: "Tortilla de Huevo a la Capresa",
        time: "20 min",
        servings: "2 porciones",
        calories: "315 cal/porción",
        ingredients: [
          "4 huevos",
          "60 g de queso mozzarella",
          "Albahaca fresca",
          "Sal y pimienta",
          "2 cdas de aceite de oliva",
          "Tomates secos macerados con especias italianas"
        ],
        preparation: [
          "Bate los huevos con sal y pimienta.",
          "Coloca trocitos de tomates secos macerados con especias italianas.",
          "Agrega albahaca fresca picadita.",
          "Engrasa el sartén con aceite de oliva, coloca la mezcla, tapa y antes de voltear agrega el queso mozzarella para dorar de ambos lados.",
          "¡Lista para comer!"
        ]
      },
      {
        id: "sandwich-batata",
        name: "Sándwich de Batata con Pollo y Mozzarella",
        time: "30 min",
        servings: "2 porciones",
        calories: "620 cal/porción",
        ingredients: [
          "1 pechuga de pollo",
          "1 batata o papa grande",
          "½ tomate mediano",
          "½ calabacín",
          "4 oz de queso fresco mozzarella",
          "1 cda de mostaza",
          "1 oz de aceitunas sin hueso",
          "Pimentón cortado en julianas",
          "2 dientes de ajo",
          "1 cda de mezcla de especias ahumadas"
        ],
        preparation: [
          "Precalienta el horno a 200°C. Corta las papas o batatas en rebanadas de 1 cm, rocía con aceite de oliva y sazona.",
          "Asa en el horno 24-26 minutos o hasta dorar.",
          "Aparte, corta calabacín y tomate en rodajas finas.",
          "Desmecha el pollo cocinado con verduras, haz un sofrito con cebolla y ajo.",
          "Para armar: coloca mostaza en las tapas de batata, luego pollo desmechado, pimentón, aceitunas, tomate, calabacín y queso.",
          "Hornea nuevamente para que se derrita el queso."
        ]
      },
      {
        id: "sandwich-huevo-aguacate",
        name: "Sándwich de Huevo y Aguacate",
        time: "15 min",
        servings: "1 porción",
        calories: "380 cal/porción",
        ingredients: [
          "2 huevos cocidos pelados y cortados",
          "1 rebanada mediana de aguacate",
          "1 cda de jugo de limón fresco",
          "½ cdita de sal y pimienta",
          "2 rebanadas de pan integral",
          "1 tomate en rodajas finas",
          "1 taza de kale o brotes de alfalfa",
          "¼ taza de rábanos cortados finamente"
        ],
        preparation: [
          "Mezcla huevos, aguacate, jugo de limón, sal y pimienta en un bowl.",
          "Mezcla con un tenedor hasta integrar.",
          "Extiende la mezcla sobre el pan o muffins.",
          "Cubre con rodajas de tomate, kale o brotes de alfalfa y rábano.",
          "Cubre con la otra mitad del pan y sirve."
        ]
      },
      {
        id: "humus",
        name: "Crema de Garbanzos Casera (Humus)",
        time: "20 min",
        servings: "12-14 porciones",
        calories: "190 cal/porción",
        ingredients: [
          "1 taza de garbanzos",
          "½ cda de sal",
          "Tahini (pasta de ajonjolí)",
          "1 diente de ajo",
          "Pimienta o paprika",
          "Jugo de medio limón"
        ],
        preparation: [
          "Deja remojar los garbanzos en 4 tazas de agua durante la noche (12 horas).",
          "Al día siguiente, enjuaga y transfiere a una olla grande; cubre con agua y hierve.",
          "Reduce el fuego y cocina hasta que estén cocidos (aprox. 1 hora).",
          "Cuela los garbanzos y transfiérelos a un procesador con ½ taza de agua de cocción.",
          "Procesa hasta hacer un puré. Agrega sal, 4 cdas de tahini, 2 dientes de ajo, jugo de medio limón y paprika.",
          "Procesa hasta obtener un humus cremoso."
        ],
        tips: ["El tahini contiene suficiente grasa, así que no agregues aceite extra."]
      },
      {
        id: "delicias-platano",
        name: "Delicias de Plátano",
        time: "20 min",
        servings: "4 porciones",
        calories: "120 cal/porción",
        ingredients: [
          "1 plátano amarillo picado en cuadritos",
          "¼ pimentón rojo en cuadritos",
          "¼ cebolla blanca en cuadritos",
          "1 ají dulce en cuadritos",
          "¼ taza de cilantro",
          "Zumo de un limón",
          "2 cdas de mostaza"
        ],
        preparation: [
          "Coloca todos los ingredientes picados en una taza o bowl.",
          "Agrega el zumo de limón y la mostaza.",
          "Revuelve con cuidado y adorna con más cilantro.",
          "¡A disfrutar!"
        ]
      },
      {
        id: "mug-cake",
        name: "Mug Cake Delicioso",
        time: "15 min",
        servings: "2 porciones",
        calories: "320 cal/porción",
        ingredients: [
          "½ taza de harina de avena",
          "1 huevo entero",
          "2 cdas de miel",
          "¼ cda de cacao en polvo",
          "¼ de polvo para hornear",
          "Chispas de chocolate negro al 70%",
          "Nueces picadas"
        ],
        preparation: [
          "Mezcla todo en una taza de café grande (mug).",
          "Primero el líquido: huevo y miel; luego harina, cacao, polvo para hornear y chispas de chocolate.",
          "Microondas por 2 minutos.",
          "Si prefieres horno: 350°C por 10 a 15 minutos."
        ]
      },
      {
        id: "golosina-mora",
        name: "Golosina de Mora y Avena",
        time: "60 min",
        servings: "8-12 porciones",
        calories: "120 cal/porción",
        ingredients: [
          "2 tazas de avena",
          "½ taza de mantequilla de almendras",
          "2 cdas de stevia",
          "1 cdita de vainilla sin alcohol",
          "½ cdita de canela",
          "1 taza de moras o arándanos secos"
        ],
        preparation: [
          "En un tazón grande mezcla la avena, la mantequilla de almendras, la stevia, la vainilla y la canela.",
          "Añade las moras o arándanos hasta que estén distribuidos uniformemente.",
          "Refrigera durante 30-60 minutos o hasta que se solidifique.",
          "Moldea la mezcla en barras de 2 cm o bolitas y sirve.",
          "Puedes mantener en recipiente hermético en el refrigerador hasta una semana."
        ],
        tips: ["Un antojo de dulce no es ideal para un hígado graso, pero de vez en cuando te puedes dar un gusto como este."]
      },
      {
        id: "jugo-verde",
        name: "Jugo Verde Saludable",
        time: "8 min",
        servings: "1 porción",
        calories: "38 cal/porción",
        ingredients: [
          "Manzana o piña",
          "Celery (apio)",
          "Pepino",
          "Espinaca o perejil",
          "Limón al gusto",
          "Ralladura de cúrcuma",
          "Media cdita de pimienta y jengibre",
          "Endulzante (opcional)"
        ],
        preparation: [
          "Lava bien las frutas y vegetales.",
          "Corta los ingredientes y empácalos en pequeñas bolsas plásticas por porción para la mañana.",
          "Colócalos todos en un extractor de jugos. Si usas licuadora, puedes colar.",
          "Agrega unas hojitas de menta para un toque de frescura."
        ],
        tips: ["Es un jugo súper energizante, rico en vitaminas, minerales y antioxidantes, détox y refuerza tu sistema inmune."]
      }
    ]
  }
];

export const recommendations = [
  "Las recetas de proteínas, sopas y ensaladas pueden ser utilizadas tanto en el almuerzo como en la cena. Muy importante cuidar las porciones.",
  "Combina tus macronutrientes: proteínas, vegetales y carbohidratos complejos (sólo almuerzo). Para la cena: sólo proteínas y vegetales; evita los carbohidratos si deseas perder peso.",
  "Cuenta tus calorías. Utiliza plato mediano: ½ plato de vegetales, ¼ de proteína y ¼ de carbohidratos.",
  "Recuerda consumir agua en ayunas y luego 6-8 vasos de agua al día. Agua hervida o potable segura.",
  "Lava bien tus vegetales y frutas que consumas con piel. Esto es fundamental para tu salud."
];

export const glossary = [
  { es: "Caldo de pollo", en: "Chicken Stock" },
  { es: "Papa", en: "Potato" },
  { es: "Zanahoria", en: "Carrot" },
  { es: "Calabaza / Auyama", en: "Pumpkin" },
  { es: "Apio / Celery", en: "Celery" },
  { es: "Vainitas", en: "Green Beans" },
  { es: "Cilantro", en: "Coriander" },
  { es: "Cebolla en rama", en: "Scallion" },
  { es: "Pimentón Rojo", en: "Red Peppers" },
  { es: "Ajo porro", en: "Leeks" },
  { es: "Aceite de oliva", en: "Olive oil" },
  { es: "Ajo", en: "Garlic" },
  { es: "Cebolla", en: "Onion" },
  { es: "Brócoli", en: "Broccoli" },
  { es: "Sal", en: "Salt" },
  { es: "Pimienta negra", en: "Black pepper" },
  { es: "Tomillo seco", en: "Dried Thyme" },
  { es: "Rúcula fresca", en: "Fresh arugula" },
  { es: "Limón", en: "Lemon" },
  { es: "Salmón", en: "Salmon" },
  { es: "Perejil", en: "Parsley" },
  { es: "Tomate", en: "Tomato" },
  { es: "Lechuga romana", en: "Romaine lettuce" },
  { es: "Pepino", en: "Cucumber" },
  { es: "Pollo", en: "Chicken" },
  { es: "Berenjenas", en: "Eggplant" },
  { es: "Albahaca", en: "Basil" },
  { es: "Pechuga de pollo", en: "Chicken breast" },
  { es: "Yogur bajo en grasa", en: "Low fat yogurt" },
  { es: "Mostaza", en: "Mustard" },
  { es: "Batatas", en: "Sweet potato" },
  { es: "Manzana", en: "Apple" },
  { es: "Repollo", en: "Cabbage" },
  { es: "Orégano", en: "Oregano" },
  { es: "Aceitunas negras", en: "Black olives" },
  { es: "Queso feta", en: "Feta cheese" },
  { es: "Cebolla Morada", en: "Red Onion" },
  { es: "Almendras fileteadas", en: "Sliced almonds" },
  { es: "Semillas de sésamo", en: "Sesame seeds" },
  { es: "Avena original", en: "Oatmeal" },
  { es: "Semilla de chía", en: "Dried chia seed" },
  { es: "Leche de almendras", en: "Almond milk" },
  { es: "Puré de auyama", en: "Pumpkin puree" },
  { es: "Vainilla", en: "Vanilla extract" },
  { es: "Canela molida", en: "Ground cinnamon" },
  { es: "Calabacín", en: "Zucchini" },
  { es: "Queso mozzarella", en: "Fresh mozzarella" },
  { es: "Mantequilla de almendras", en: "Almond butter" },
  { es: "Moras / arándanos secos", en: "Blackberries / dried cranberries" },
  { es: "Tahini", en: "Sesame paste" },
  { es: "Paprika", en: "Paprika" },
  { es: "Vermicelli de arroz", en: "Rice vermicelli" },
  { es: "Aceite de coco", en: "Coconut oil" },
  { es: "Leche de coco", en: "Coconut milk" },
  { es: "Cúrcuma", en: "Turmeric" },
  { es: "Jengibre", en: "Ginger root" },
  { es: "Atún", en: "Tuna" },
  { es: "Mango", en: "Mango" },
  { es: "Quinoa", en: "Quinoa" },
  { es: "Piña", en: "Pineapple" },
  { es: "Huevo", en: "Egg" },
  { es: "Cambur", en: "Banana" },
  { es: "Espinaca", en: "Spinach" },
  { es: "Aguacate", en: "Avocado" },
  { es: "Harina de coco", en: "Coconut flour" },
  { es: "Cacao en polvo", en: "Cocoa powder" }
];