// Hablify — o'quv kontenti (daraja testi, lug'at, grammatika, mocklar)
window.HB = {};

HB.LV = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
// Taxminiy o'quv soatlari (noldan shu darajagacha, jami)
HB.HOURS = { A0: 0, A1: 90, A2: 200, B1: 400, B2: 600, C1: 850, C2: 1150 };

// Daraja testi: har bir darajadan 4 ta savol. t: g = grammatika, v = lug'at, r = o'qish
HB.PLACE = {
  A1: [
    { q: 'Yo ___ estudiante.', o: ['soy', 'estoy', 'es', 'eres'], t: 'g' },
    { q: '«¿Cómo te llamas?» savoliga to\'g\'ri javob:', o: ['Me llamo Ana.', 'Tengo veinte años.', 'Soy de Madrid.', 'Estoy bien.'], t: 'r' },
    { q: '«La manzana» nima degani?', o: ['olma', 'non', 'suv', 'sut'], t: 'v' },
    { q: 'Nosotros ___ en Taskent.', o: ['vivimos', 'vivo', 'viven', 'vives'], t: 'g' }
  ],
  A2: [
    { q: 'Ayer yo ___ al cine con mis amigos.', o: ['fui', 'voy', 'iré', 'iba a'], t: 'g' },
    { q: 'A mí me ___ mucho las películas de terror.', o: ['gustan', 'gusta', 'gusto', 'gustamos'], t: 'g' },
    { q: 'Cuando era niño, ___ en el parque todos los días.', o: ['jugaba', 'jugué', 'juego', 'jugaré'], t: 'g' },
    { q: '«Hacer la compra» degani:', o: ['oziq-ovqat xarid qilish', 'uy qurish', 'xat yozish', 'ovqat pishirish'], t: 'v' }
  ],
  B1: [
    { q: 'Espero que mañana no ___.', o: ['llueva', 'llueve', 'lloverá', 'llovía'], t: 'g' },
    { q: 'Si tengo tiempo, te ___.', o: ['llamaré', 'llamaría', 'llamara', 'llamé'], t: 'g' },
    { q: 'Este regalo es ___ ti.', o: ['para', 'por', 'de', 'con'], t: 'g' },
    { q: 'E\'lon: «Se ruega no utilizar el ascensor en caso de incendio.» Ma\'nosi:', o: ['Yong\'in paytida liftdan foydalanmang', 'Lift ishlamayapti', 'Lift faqat yong\'inda ishlaydi', 'Liftda chekish mumkin emas'], t: 'r' }
  ],
  B2: [
    { q: 'Si ___ más dinero, viajaría por todo el mundo.', o: ['tuviera', 'tendría', 'tenga', 'tuve'], t: 'g' },
    { q: 'Me pidió que le ___ la verdad.', o: ['dijera', 'digo', 'diría', 'dice'], t: 'g' },
    { q: '«Echar de menos» degani:', o: ['sog\'inmoq', 'tashlab yubormoq', 'kam baholamoq', 'kechikmoq'], t: 'v' },
    { q: '«El nuevo plan ha suscitado una fuerte polémica.» «Suscitar» bu yerda:', o: ['keltirib chiqarmoq', 'to\'xtatmoq', 'yashirmoq', 'kamaytirmoq'], t: 'r' }
  ],
  C1: [
    { q: 'De ___ sabido, habría venido antes.', o: ['haberlo', 'haber', 'había', 'habiendo'], t: 'g' },
    { q: 'Por mucho que ___, no conseguirás convencerla.', o: ['insistas', 'insistes', 'insistirás', 'insistías'], t: 'g' },
    { q: '«Dar gato por liebre» iborasi nimani anglatadi?', o: ['aldamoq: sifatsiz narsani yaxshi deb berish', 'mushuk boqmoq', 'tez yugurmoq', 'sovg\'a qilmoq'], t: 'v' },
    { q: '«Lejos de mejorar, la situación se ha agravado.» Ma\'nosi:', o: ['Vaziyat yaxshilanmadi, aksincha yomonlashdi', 'Vaziyat biroz yaxshilandi', 'Vaziyat uzoqda qoldi', 'Vaziyat o\'zgarmadi'], t: 'r' }
  ],
  C2: [
    { q: 'No es que no quiera ayudarte, ___ no tengo tiempo.', o: ['es que', 'sino que', 'pero que', 'aunque'], t: 'g' },
    { q: '«Efímero» so\'ziga ma\'nosi eng yaqin so\'z:', o: ['fugaz', 'eterno', 'enorme', 'frágil'], t: 'v' },
    { q: 'Tanto si vienes como si no, la reunión ___ a las diez.', o: ['empezará', 'empiece', 'empezara', 'empezaría'], t: 'g' },
    { q: '«A buen entendedor, pocas palabras bastan» ma\'nosi:', o: ['Tushunadigan odamga ko\'p gap kerak emas', 'Chiroyli gapirish kerak', 'Kam gapirgan yaxshi', 'Tushunish juda qiyin'], t: 'r' }
  ]
};

// Grammatika akademiyasi katalogi: [id, o'zbekcha nom, ispancha nom].
// Mavzular kontenti grammar/<daraja>.js fayllarida (kerak bo'lganda yuklanadi).
HB.GCAT = {
  A1: [
    ['alfabeto', 'Alifbo va talaffuz', 'El alfabeto y la pronunciación'],
    ['genero-numero', 'Rod va son', 'Género y número'],
    ['articulos', 'Aniq va noaniq artikllar', 'Artículos determinados e indeterminados'],
    ['pronombres', 'Kishilik olmoshlari', 'Pronombres personales'],
    ['ser-estar', 'Ser va estar', 'Ser y estar'],
    ['tener-haber', 'Tener va haber (hay)', 'Tener y haber'],
    ['presente', 'Hozirgi zamon (presente)', 'El presente de indicativo'],
    ['irregulares', 'To\'g\'ri va noto\'g\'ri fe\'llar', 'Verbos regulares e irregulares'],
    ['reflexivos', 'Qaytim fe\'llar', 'Verbos reflexivos'],
    ['preposiciones', 'Asosiy predloglar', 'Preposiciones básicas'],
    ['demostrativos', 'Ko\'rsatish olmoshlari', 'Demostrativos'],
    ['posesivos', 'Egalik olmoshlari', 'Posesivos'],
    ['preguntas', 'Savol tuzish', 'La formación de preguntas'],
    ['estructura', 'Oddiy gap tuzilishi', 'La estructura básica de la oración'],
    ['gustar', 'Gustar va shunga o\'xshash fe\'llar', 'Gustar y verbos parecidos'],
    ['cuantificadores', 'Muy, mucho, poco va miqdor', 'Muy, mucho y otros cuantificadores'],
    ['numeros-hora', 'Sonlar, sana va soat', 'Los números, la fecha y la hora']
  ],
  A2: [
    ['perfecto', 'Pretérito perfecto (he hablado)', 'El pretérito perfecto'],
    ['indefinido', 'Pretérito indefinido (hablé)', 'El pretérito indefinido'],
    ['imperfecto', 'Pretérito imperfecto (hablaba)', 'El pretérito imperfecto'],
    ['futuro', 'Kelasi zamon', 'El futuro'],
    ['condicional', 'Shart mayli: asosiy qo\'llanish', 'El condicional: usos básicos'],
    ['pronombres-od-oi', 'To\'ldiruvchi olmoshlar (lo, le)', 'Pronombres de objeto directo e indirecto'],
    ['comparativos', 'Qiyosiy va orttirma daraja', 'Comparativos y superlativos'],
    ['por-para', 'Por va para', 'Por y para'],
    ['imperativo', 'Buyruq mayli', 'El imperativo'],
    ['gerundio', 'Gerundiy (estar + ‑ndo)', 'El gerundio'],
    ['relativos', 'Nisbiy olmoshlar (que, donde)', 'Pronombres relativos'],
    ['conjunciones', 'Asosiy bog\'lovchilar', 'Conjunciones frecuentes'],
    ['indefinidos', 'Noaniq so\'zlar: algo, alguien, nadie', 'Los indefinidos'],
    ['adverbios', 'Ravishlar, muddat va vaqt', 'Los adverbios y las expresiones de tiempo']
  ],
  B1: [
    ['subjuntivo-presente', 'Presente de subjuntivo', 'El presente de subjuntivo'],
    ['imperfecto-subjuntivo', 'Imperfecto de subjuntivo', 'El imperfecto de subjuntivo'],
    ['condicionales', 'Shart gaplar', 'Las oraciones condicionales'],
    ['pasiva', 'Majhul nisbat', 'La voz pasiva'],
    ['estilo-indirecto', 'Ko\'chirma gap', 'El estilo indirecto'],
    ['pronombres-combinados', 'Olmoshlar birikmasi (se lo)', 'La combinación de pronombres'],
    ['contraste-pasados', 'O\'tgan zamonlar farqi', 'El contraste de los pasados'],
    ['conectores', 'Bog\'lovchi vositalar (konnektorlar)', 'Los conectores del discurso'],
    ['perifrasis', 'Fe\'l perifrazalari', 'Las perífrasis verbales'],
    ['oraciones-complejas', 'Qo\'shma gap tuzish', 'La oración compuesta'],
    ['verbos-preposicion', 'Predlogli fe\'llar', 'Verbos con preposición'],
    ['articulo-lo', 'Neytral lo: lo bueno, lo que, lo de', 'El artículo neutro «lo»'],
    ['verbos-pronominales', 'Se bilan ma\'nosi o\'zgaradigan fe\'llar', 'Verbos pronominales']
  ],
  B2: [
    ['subjuntivo-usos', 'Subjunktiv: turli kontekstlar', 'Los usos del subjuntivo'],
    ['pluscuamperfecto-subj', 'Pluscuamperfecto de subjuntivo', 'El pluscuamperfecto de subjuntivo'],
    ['condicional-compuesto', 'Condicional compuesto', 'El condicional compuesto'],
    ['pasiva-avanzada', 'Murakkab majhul qurilmalar', 'La pasiva: construcciones avanzadas'],
    ['relativas-complejas', 'Murakkab nisbiy gaplar', 'Las oraciones de relativo complejas'],
    ['estilo-indirecto-avanzado', 'Ko\'chirma gap: murakkab holatlar', 'El estilo indirecto avanzado'],
    ['perifrasis-avanzadas', 'Modal perifrazalar va o\'zgarish fe\'llari', 'Las perífrasis modales y los verbos de cambio'],
    ['matices-tiempos', 'Zamonlarning ma\'no nozikliklari', 'Los matices de los tiempos verbales'],
    ['registro', 'Rasmiy va norasmiy uslub', 'El registro formal e informal'],
    ['estructuras-avanzadas', 'Murakkab gap qurilmalari', 'Las estructuras oracionales avanzadas'],
    ['ser-estar-avanzado', 'Ser va estar: nozik holatlar', 'Ser y estar: usos avanzados'],
    ['preposiciones-avanzadas', 'Predloglar: nozik holatlar', 'Preposiciones: usos avanzados']
  ],
  C1: [
    ['subjuntivo-avanzado', 'Subjunktivning murakkab qurilmalari', 'Las estructuras avanzadas de subjuntivo'],
    ['marcadores', 'Murakkab diskurs belgilari', 'Los marcadores discursivos avanzados'],
    ['condicionales-complejas', 'Murakkab shart qurilmalari', 'Las construcciones condicionales complejas'],
    ['construcciones-verbales', 'Murakkab fe\'l qurilmalari', 'Las construcciones verbales avanzadas'],
    ['sintaxis-academica', 'Akademik va badiiy sintaksis', 'La sintaxis académica y literaria'],
    ['formacion-palabras', 'So\'z yasalishi', 'Formación de palabras']
  ],
  C2: [
    ['variacion-estilistica', 'Uslubiy va sintaktik variatsiya', 'La variación estilística y sintáctica'],
    ['pragmatica', 'Pragmatika', 'La pragmática'],
    ['gramatica-idiomatica', 'Idiomatik grammatika', 'La gramática idiomática'],
    ['variedades', 'Ispan tilining mintaqaviy variantlari', 'Las variedades regionales del español'],
    ['matices-registro', 'Ma\'no va uslubning nozik farqlari', 'Los matices de significado y registro'],
    ['concordancia-dudas', 'Moslashuv va me\'yorning qiyin holatlari', 'Concordancia y dudas de la norma']
  ]
};
// Kontenti tayyor (tekshirilgan) darajalar
HB.GREADY = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
HB.G = {};
/* RCAT */
HB.RREADY = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
HB.RCAT = {"A1":[["mercado-oaxaca","dialogo","MX","En el mercado de Oaxaca",132,12],["semana-bogota","blog","CO","Mi semana en Bogotá",171,12],["pipo-ventana","cuento","UY","Pipo y la ventana",174,12],["comidas-espana","cultural","ES","Las comidas en España",160,12],["madina-madrid","entrevista","ES","Madina, de Samarcanda a Madrid",179,12],["biblioteca-barrio","noticia","AR","Una biblioteca nueva en el barrio",118,12],["plaza-cusco","dialogo","PE","¿Dónde está la Plaza de Armas?",129,12],["valparaiso-colores","cultural","CL","Valparaíso, ciudad de colores",136,12]],"A2":[["barcos-miraflores","cuento","PA","Los barcos de Miraflores",218,12],["tres-dias-cartagena","blog","CO","Tres días en Cartagena",223,12],["huerta-azotea","noticia","UY","Una huerta en la azotea de la escuela",183,12],["panadera-boedo","entrevista","AR","Graciela, panadera de Boedo",206,12],["centro-de-salud","dialogo","ES","En el centro de salud",181,12],["inti-raymi","cultural","PE","Inti Raymi, la Fiesta del Sol",208,12],["alhambra-granada","historico","ES","La Alhambra de Granada",216,12],["zunzuncito","cientifico","CU","El zunzuncito, el pájaro más pequeño del mundo",180,12]],"B1":[["carta-escondida","cuento","DO","La carta escondida",327,13],["perezosos-costa-rica","cientifico","CR","Perezosos: la vida en cámara lenta",336,13],["tejedora-atitlan","entrevista","GT","Los colores de San Juan: entrevista con una tejedora maya",322,13],["paraguay-bilingue","cultural","PY","Paraguay, un país con dos lenguas",284,13],["desierto-florido","noticia","CL","Atacama: el desierto se viste de colores",297,13],["traductores-idiomas","opinion","MX","¿Para qué aprender idiomas si existen los traductores?",316,13],["potosi-cerro-rico","historico","BO","Potosí, la ciudad de la montaña de plata",333,13],["tres-heroes","literario","CU","Tres héroes (fragmento)",380,13]],"B2":[["rey-burgues","literario","NI","El rey burgués (fragmento)",527,13],["relampago-catatumbo","cientifico","VE","El relámpago del Catatumbo",509,13],["garifunas-honduras","historico","HN","Los garífunas: el pueblo que llegó por el mar",453,13],["joya-de-ceren","academico","SV","Joya de Cerén: la vida cotidiana bajo la ceniza",445,13],["espanol-africano","editorial","GQ","Editorial: el español también es africano",401,13],["bomba-puerto-rico","entrevista","PR","«Es una conversación sin palabras»: entrevista con una maestra de bomba",473,13],["galapagos-sin-huella","blog","EC","Galápagos sin dejar huella: lo que aprendí en una semana",448,13],["elogio-aburrimiento","ensayo","AR","Elogio del aburrimiento",373,13]],"C1":[["alacran-fray-gomez","literario","PE","El alacrán de fray Gómez (fragmento)",646,14],["vuelva-usted-manana","opinion","ES","Vuelva usted mañana (fragmento)",642,14],["ajolote-xochimilco","cientifico","MX","El ajolote: el monstruo de agua que no quiere crecer",585,14],["realismo-magico","academico","HI","¿Qué es el realismo mágico? Historia de una etiqueta",651,14],["cielo-atacama","entrevista","CL","Mirar el cielo desde Atacama: entrevista con una astrónoma chilena",589,14],["mate-uruguay","cultural","UY","El mate, un ritual para compartir",631,14],["pasillo-que-faltaba","cuento","CO","El pasillo que faltaba",532,14],["manuscritos-aljamiados","historico","ES","Castellano con letras árabes: los manuscritos aljamiados",578,14]],"C2":[["samarcanda-clavijo","historico","ES","Samarcanda en 1404: la «Embajada a Tamorlán» (fragmento)",829,14],["molinos-quijote","literario","ES","La aventura de los molinos de viento (fragmento)",790,14],["respuesta-sor-filotea","ensayo","MX","Sor Juana y el deseo de saber: la «Respuesta a sor Filotea» (fragmento)",812,14],["bello-gramatica-prologo","academico","VE","Andrés Bello y la unidad del idioma: el prólogo de su «Gramática» (fragmento)",833,14],["glaciares-chacaltaya","cientifico","BO","La lección de Chacaltaya: los glaciares tropicales y el agua de los Andes",844,14],["canal-panama-agua","editorial","PA","Editorial: el agua que mueve los barcos es la misma que bebemos",715,14],["que-espanol-aprender","dialogo","PR","Mesa redonda: ¿qué español debe aprender un extranjero?",839,14],["chichiguas-de-marzo","cuento","DO","Las chichiguas de marzo",686,14]]};
/* /RCAT */
HB.R = {};

/* WCAT */
HB.WCAT = {"A1":{"n":1104,"t":{"comida":103,"estudio":94,"tiempo":55,"gramatica":53,"casa":53,"ocio":53,"naturaleza":44,"ciudad":42,"comunicacion":41,"cualidad":34,"familia":33,"cuerpo":32,"persona":30,"viaje":30,"ropa":27,"transporte":25,"dinero":24,"accion":23,"sentimiento":22,"sociedad":21,"objeto":17,"salud":13,"movimiento":12,"trabajo":12,"pensamiento":10,"ciencia":6,"ley":1}},"A2":{"n":2109,"t":{"ocio":150,"comida":141,"naturaleza":131,"cualidad":100,"estudio":99,"casa":93,"comunicacion":81,"sociedad":76,"salud":75,"trabajo":72,"viaje":67,"accion":65,"ciudad":62,"sentimiento":60,"transporte":54,"persona":50,"dinero":47,"ciencia":44,"ropa":42,"pensamiento":41,"objeto":36,"cuerpo":32,"tiempo":31,"gramatica":29,"familia":22,"movimiento":16,"ley":11}},"B1":{"n":3544,"t":{"naturaleza":281,"sociedad":256,"cualidad":246,"ocio":191,"accion":172,"trabajo":170,"salud":166,"estudio":160,"persona":152,"ciencia":141,"sentimiento":140,"comunicacion":121,"comida":107,"dinero":100,"pensamiento":99,"objeto":86,"ley":61,"casa":59,"viaje":58,"cuerpo":50,"transporte":49,"familia":42,"ciudad":32,"ropa":29,"tiempo":21,"gramatica":15,"movimiento":11}},"B2":{"n":3783,"t":{"cualidad":559,"sociedad":409,"accion":341,"naturaleza":283,"salud":212,"estudio":202,"ciencia":190,"persona":175,"trabajo":172,"ocio":160,"sentimiento":147,"dinero":138,"objeto":110,"pensamiento":107,"ley":97,"comunicacion":86,"comida":77,"casa":31,"movimiento":27,"tiempo":24,"cuerpo":23,"familia":23,"ropa":19,"transporte":17,"viaje":14,"ciudad":8,"gramatica":3}},"C1":{"n":3143,"t":{"cualidad":669,"sociedad":351,"accion":334,"pensamiento":158,"salud":156,"persona":140,"naturaleza":130,"estudio":125,"ocio":121,"ciencia":114,"sentimiento":112,"objeto":103,"ley":90,"dinero":84,"comunicacion":83,"trabajo":82,"comida":59,"tiempo":52,"movimiento":48,"casa":27,"transporte":25,"ciudad":14,"viaje":13,"familia":12,"cuerpo":11,"ropa":10}},"C2":{"n":998,"t":{"cualidad":306,"accion":101,"pensamiento":64,"sociedad":63,"ocio":46,"naturaleza":41,"salud":41,"comunicacion":41,"ciencia":32,"objeto":29,"ley":26,"estudio":26,"tiempo":26,"dinero":24,"comida":23,"sentimiento":21,"movimiento":21,"familia":13,"trabajo":13,"persona":10,"ciudad":8,"transporte":7,"viaje":6,"ropa":5,"cuerpo":4,"casa":1}}};
HB.W = {};
/* /WCAT */

// Mavzuli lug'at: [ispancha, o'zbekcha, misol]
HB.DECKS = [
  { id: 'saludos', n: 'Salomlashish', es: 'Saludos', lv: 'A1', w: [
    ['hola', 'salom', '¡Hola! ¿Qué tal?'], ['adiós', 'xayr', 'Adiós, hasta mañana.'], ['gracias', 'rahmat', 'Muchas gracias por todo.'], ['por favor', 'iltimos', 'Un café, por favor.'], ['perdón', 'kechirasiz', 'Perdón, ¿dónde está el baño?'], ['buenos días', 'xayrli tong', 'Buenos días, señora.'], ['buenas noches', 'xayrli tun', 'Buenas noches, que descanses.'], ['¿qué tal?', 'qalaysiz?', 'Hola, Ana, ¿qué tal?'], ['mucho gusto', 'tanishganimdan xursandman', 'Me llamo Luis. Mucho gusto.'], ['hasta luego', 'ko\'rishguncha', 'Hasta luego, chicos.'], ['de nada', 'arzimaydi', '—Gracias. —De nada.'], ['bienvenido', 'xush kelibsiz', 'Bienvenido a Madrid.']
  ] },
  { id: 'familia', n: 'Oila', es: 'La familia', lv: 'A1', w: [
    ['la madre', 'ona', 'Mi madre es profesora.'], ['el padre', 'ota', 'Mi padre trabaja mucho.'], ['el hermano', 'aka, uka', 'Tengo un hermano mayor.'], ['la hermana', 'opa, singil', 'Mi hermana vive en Samarcanda.'], ['el abuelo', 'bobo', 'Mi abuelo tiene ochenta años.'], ['la abuela', 'buvi', 'La abuela cocina muy bien.'], ['el hijo', 'o\'g\'il', 'Su hijo estudia Medicina.'], ['la hija', 'qiz (farzand)', 'Tienen una hija pequeña.'], ['el tío', 'amaki, tog\'a', 'Mi tío vive en el campo.'], ['la tía', 'amma, xola', 'Mi tía es muy simpática.'], ['el primo', 'amakivachcha', 'Mi primo juega al fútbol.'], ['los padres', 'ota-ona', 'Mis padres viven en Taskent.']
  ] },
  { id: 'comida', n: 'Ovqat va ichimlik', es: 'La comida', lv: 'A1', w: [
    ['el pan', 'non', 'Compro pan todas las mañanas.'], ['el agua', 'suv', 'Un vaso de agua, por favor.'], ['la manzana', 'olma', 'Me gustan las manzanas verdes.'], ['la carne', 'go\'sht', 'No como mucha carne.'], ['el pollo', 'tovuq', 'Hoy cenamos pollo con arroz.'], ['el arroz', 'guruch', 'El plov se hace con arroz.'], ['la leche', 'sut', 'Tomo café con leche.'], ['el queso', 'pishloq', 'Este queso es de España.'], ['el huevo', 'tuxum', 'Desayuno dos huevos.'], ['la verdura', 'sabzavot', 'Hay que comer más verdura.'], ['el té', 'choy', 'En Uzbekistán bebemos mucho té.'], ['la cena', 'kechki ovqat', 'La cena está lista.']
  ] },
  { id: 'casa', n: 'Uy', es: 'La casa', lv: 'A2', w: [
    ['la cocina', 'oshxona', 'La cocina es muy luminosa.'], ['el dormitorio', 'yotoqxona', 'Mi dormitorio es pequeño.'], ['el baño', 'hammom', 'El baño está al fondo.'], ['la ventana', 'deraza', 'Abre la ventana, por favor.'], ['la puerta', 'eshik', 'Cierra la puerta al salir.'], ['la mesa', 'stol', 'Las llaves están en la mesa.'], ['la silla', 'stul', 'Necesitamos dos sillas más.'], ['la cama', 'karavot', 'Esta cama es muy cómoda.'], ['el armario', 'shkaf', 'La ropa está en el armario.'], ['la nevera', 'muzlatkich', 'No queda leche en la nevera.'], ['el alquiler', 'ijara haqi', 'El alquiler es muy caro.'], ['el vecino', 'qo\'shni', 'Mi vecino es muy amable.']
  ] },
  { id: 'viajes', n: 'Shahar va sayohat', es: 'Ciudad y viajes', lv: 'A2', w: [
    ['el billete', 'chipta', 'Ya he comprado el billete.'], ['la estación', 'vokzal', 'La estación está cerca.'], ['el aeropuerto', 'aeroport', 'Vamos al aeropuerto en taxi.'], ['la maleta', 'chamadon', 'Mi maleta pesa mucho.'], ['el alojamiento', 'turar joy', 'Buscamos alojamiento barato.'], ['la calle', 'ko\'cha', 'Vivo en esta calle.'], ['el semáforo', 'svetofor', 'Gira en el semáforo.'], ['a la derecha', 'o\'ngga', 'El museo está a la derecha.'], ['a la izquierda', 'chapga', 'Gire a la izquierda.'], ['todo recto', 'to\'g\'riga', 'Siga todo recto.'], ['el andén', 'perron', 'El tren sale del andén tres.'], ['el retraso', 'kechikish', 'El vuelo tiene retraso.']
  ] },
  { id: 'trabajo', n: 'Ish va o\'qish', es: 'Trabajo y estudios', lv: 'B1', w: [
    ['la entrevista', 'suhbat (ishga)', 'Mañana tengo una entrevista.'], ['el sueldo', 'maosh', 'Me han subido el sueldo.'], ['el jefe', 'boshliq', 'Mi jefe es muy exigente.'], ['la empresa', 'kompaniya', 'Trabajo en una empresa pequeña.'], ['el currículum', 'rezyume', 'Envía tu currículum por correo.'], ['la reunión', 'yig\'ilish', 'La reunión empieza a las diez.'], ['la beca', 'stipendiya, grant', 'Consiguió una beca para estudiar.'], ['aprobar', 'imtihondan o\'tmoq', 'He aprobado el examen.'], ['suspender', 'imtihondan yiqilmoq', 'Suspendió Matemáticas.'], ['la asignatura', 'fan (o\'quv)', 'Mi asignatura favorita es Historia.'], ['el plazo', 'muddat', 'El plazo termina el viernes.'], ['jubilarse', 'nafaqaga chiqmoq', 'Mi padre se jubila este año.']
  ] },
  { id: 'salud', n: 'Sog\'liq', es: 'La salud', lv: 'B1', w: [
    ['el médico', 'shifokor', 'Tengo que ir al médico.'], ['la receta', 'retsept', 'El médico me dio una receta.'], ['el dolor', 'og\'riq', 'Tengo dolor de cabeza.'], ['la fiebre', 'isitma', 'El niño tiene fiebre.'], ['el resfriado', 'shamollash', 'Tengo un resfriado fuerte.'], ['la farmacia', 'dorixona', 'La farmacia abre a las nueve.'], ['la cita', 'qabul vaqti', 'Pedí cita para el lunes.'], ['toser', 'yo\'talmoq', 'Tose mucho por la noche.'], ['sano', 'sog\'lom', 'Lleva una vida muy sana.'], ['la vacuna', 'emlash, vaksina', 'Me pusieron la vacuna ayer.'], ['el seguro médico', 'tibbiy sug\'urta', '¿Tienes seguro médico?'], ['recuperarse', 'tuzalmoq', 'Ya me he recuperado.']
  ] },
  { id: 'emociones', n: 'His-tuyg\'ular', es: 'Emociones', lv: 'B1', w: [
    ['alegre', 'quvnoq', 'Es una persona muy alegre.'], ['triste', 'g\'amgin', 'Hoy estoy un poco triste.'], ['agobiado', 'siqilgan, toliqqan', 'Estoy agobiado con tanto trabajo.'], ['orgulloso', 'faxrlanadigan', 'Estoy orgulloso de ti.'], ['celoso', 'rashkchi', 'Su novio es muy celoso.'], ['tímido', 'uyatchan', 'De niño era muy tímido.'], ['harto', 'bezor, to\'ygan', 'Estoy harto del ruido.'], ['ilusionado', 'hayajonli, umidvor', 'Está ilusionada con el viaje.'], ['decepcionado', 'hafsalasi pir bo\'lgan', 'Me sentí decepcionado.'], ['echar de menos', 'sog\'inmoq', 'Echo de menos a mi familia.'], ['tener vergüenza', 'uyalmoq', 'Tengo vergüenza de hablar en público.'], ['tener ganas de', '...ni juda xohlamoq', 'Tengo ganas de verte.']
  ] },
  { id: 'medio', n: 'Atrof-muhit', es: 'Medio ambiente', lv: 'B2', w: [
    ['el medio ambiente', 'atrof-muhit', 'Hay que proteger el medio ambiente.'], ['el cambio climático', 'iqlim o\'zgarishi', 'El cambio climático nos afecta a todos.'], ['la contaminación', 'ifloslanish', 'La contaminación del aire es grave.'], ['reciclar', 'qayta ishlamoq', 'En casa reciclamos el plástico.'], ['los residuos', 'chiqindilar', 'Hay que reducir los residuos.'], ['la sequía', 'qurg\'oqchilik', 'La sequía afecta a la agricultura.'], ['la energía renovable', 'qayta tiklanuvchi energiya', 'La energía solar es renovable.'], ['el desperdicio', 'isrof', 'El desperdicio de comida es enorme.'], ['la huella de carbono', 'uglerod izi', 'Volar aumenta tu huella de carbono.'], ['sostenible', 'barqaror', 'Buscamos un turismo sostenible.'], ['en peligro de extinción', 'yo\'qolib ketish xavfida', 'El lince estuvo en peligro de extinción.'], ['el incendio forestal', 'o\'rmon yong\'ini', 'El incendio forestal duró tres días.']
  ] },
  { id: 'sociedad', n: 'Jamiyat va siyosat', es: 'Sociedad', lv: 'B2', w: [
    ['el gobierno', 'hukumat', 'El gobierno aprobó la reforma.'], ['las elecciones', 'saylov', 'Las elecciones son en mayo.'], ['la ley', 'qonun', 'La nueva ley entra en vigor hoy.'], ['el ciudadano', 'fuqaro', 'Todos los ciudadanos pueden votar.'], ['la desigualdad', 'tengsizlik', 'La desigualdad ha aumentado.'], ['el desempleo', 'ishsizlik', 'El desempleo juvenil es alto.'], ['la vivienda', 'uy-joy', 'El precio de la vivienda sube.'], ['la manifestación', 'namoyish', 'Hubo una manifestación en el centro.'], ['el ayuntamiento', 'shahar hokimiyati', 'El ayuntamiento cerró la calle.'], ['los impuestos', 'soliqlar', 'Los impuestos financian la sanidad.'], ['votar', 'ovoz bermoq', 'Mañana voy a votar.'], ['el derecho', 'huquq', 'La educación es un derecho.']
  ] },
  { id: 'tecno', n: 'Texnologiya va media', es: 'Tecnología', lv: 'B2', w: [
    ['la red social', 'ijtimoiy tarmoq', 'Paso demasiado tiempo en las redes sociales.'], ['la contraseña', 'parol', 'Cambia tu contraseña a menudo.'], ['descargar', 'yuklab olmoq', 'Descarga la aplicación gratis.'], ['la pantalla', 'ekran', 'La pantalla del móvil se rompió.'], ['el teletrabajo', 'masofaviy ish', 'El teletrabajo ahorra tiempo.'], ['la noticia', 'yangilik', '¿Has visto la noticia?'], ['el titular', 'sarlavha', 'El titular era engañoso.'], ['el bulo', 'yolg\'on xabar', 'Ese mensaje es un bulo.'], ['la inteligencia artificial', 'sun\'iy intellekt', 'La inteligencia artificial avanza rápido.'], ['la privacidad', 'maxfiylik', 'Me preocupa mi privacidad.'], ['el enlace', 'havola', 'Te envío el enlace.'], ['actualizar', 'yangilamoq', 'Actualiza el sistema.']
  ] },
  { id: 'conectores', n: 'Bog\'lovchilar', es: 'Conectores', lv: 'C1', w: [
    ['sin embargo', 'biroq', 'Es caro; sin embargo, merece la pena.'], ['no obstante', 'shunga qaramay', 'No obstante, hay que tener cuidado.'], ['por lo tanto', 'shuning uchun', 'Llovía; por lo tanto, nos quedamos.'], ['en cambio', 'aksincha', 'Él es tímido; ella, en cambio, no.'], ['a pesar de', '...ga qaramay', 'Salimos a pesar de la lluvia.'], ['es decir', 'ya\'ni', 'Llegó tarde, es decir, a las once.'], ['además', 'bundan tashqari', 'Además, es muy barato.'], ['en definitiva', 'xullas', 'En definitiva, fue un éxito.'], ['dado que', '...sababli', 'Dado que no vino, empezamos sin él.'], ['aun así', 'shunda ham', 'Estaba cansado y, aun así, siguió.'], ['por consiguiente', 'binobarin', 'Por consiguiente, se canceló el acto.'], ['mientras que', 'holbuki', 'Yo leo, mientras que él ve la tele.']
  ] },
  { id: 'modismos', n: 'Iboralar', es: 'Expresiones', lv: 'C1', w: [
    ['estar en las nubes', 'xayoli boshqa yerda bo\'lmoq', 'Hoy estás en las nubes.'], ['costar un ojo de la cara', 'juda qimmat bo\'lmoq', 'Ese coche cuesta un ojo de la cara.'], ['meter la pata', 'xato qilib qo\'ymoq', 'Metí la pata con mi jefe.'], ['tomar el pelo', 'hazillashib aldamoq', '¿Me estás tomando el pelo?'], ['no tener pelos en la lengua', 'gapni ochiq aytmoq', 'Mi abuela no tiene pelos en la lengua.'], ['ser pan comido', 'juda oson bo\'lmoq', 'El examen fue pan comido.'], ['estar hasta las narices', 'jonga tegmoq', 'Estoy hasta las narices de esperar.'], ['dar en el clavo', 'aynan topmoq', 'Has dado en el clavo.'], ['tirar la toalla', 'taslim bo\'lmoq', 'No tires la toalla ahora.'], ['ponerse las pilas', 'g\'ayratga kirmoq', 'Tengo que ponerme las pilas.'], ['echar una mano', 'yordam bermoq', '¿Me echas una mano?'], ['quedarse de piedra', 'hayratdan qotib qolmoq', 'Me quedé de piedra al verlo.']
  ] },
  { id: 'culto', n: 'Kitobiy lug\'at', es: 'Registro culto', lv: 'C2', w: [
    ['efímero', 'o\'tkinchi', 'La fama suele ser efímera.'], ['inherente', 'xos, ajralmas', 'El riesgo es inherente al negocio.'], ['paulatino', 'asta-sekin', 'Hubo un cambio paulatino.'], ['soslayar', 'chetlab o\'tmoq', 'No se puede soslayar el problema.'], ['ineludible', 'muqarrar', 'Es una cita ineludible.'], ['subsanar', 'tuzatmoq (xatoni)', 'Debemos subsanar el error.'], ['acuciante', 'shoshilinch, dolzarb', 'Es un problema acuciante.'], ['vislumbrar', 'xira ko\'rmoq, payqamoq', 'Ya se vislumbra una solución.'], ['perenne', 'doimiy', 'Su sonrisa perenne nos animaba.'], ['menoscabar', 'putur yetkazmoq', 'Eso menoscaba su credibilidad.'], ['dilucidar', 'oydinlashtirmoq', 'Hay que dilucidar los hechos.'], ['exiguo', 'juda oz', 'Recibió un sueldo exiguo.']
  ] }
];

// Mock imtihonlar. Savollarda birinchi variant — to'g'ri javob (ko'rsatishda aralashtiriladi).
// type: read | listen | gram | write | speak
HB.MOCKS = [
  {
    id: 'multilevel', name: 'Multilevel (qisqa)', sub: 'Qisqartirilgan sinov, 14 ta savol', scale: 'ml',
    about: 'O\'zbekistondagi milliy sertifikat Multi-level formatiga yaqinlashtirilgan qisqa mock. Natija 75 ballik shkalada: 38–50 B1, 51–64 B2, 65–75 C1.',
    secs: [
      { type: 'listen', title: 'Tinglab tushunish', min: 12, parts: [
        { audio: 'Buenos días. Les informamos de que, a partir del próximo lunes, la biblioteca municipal ampliará su horario: abrirá de ocho de la mañana a diez de la noche, también los sábados. Los domingos permanecerá cerrada.', qs: [
          { q: '¿Qué cambia a partir del lunes?', o: ['El horario de la biblioteca', 'La dirección de la biblioteca', 'El precio del carné', 'Las normas de préstamo'] },
          { q: '¿Cuándo está cerrada la biblioteca?', o: ['Los domingos', 'Los sábados', 'Los lunes', 'Por la noche'] }
        ] },
        { audio: '— Entonces, ¿por qué quiere trabajar con nosotros? — Bueno, llevo cinco años en el sector turístico y me gustaría dar un paso más. Además, hablo tres idiomas: español, inglés y ruso. — ¿Tiene disponibilidad para viajar? — Sí, sin ningún problema. De hecho, es una de las cosas que más me atraen del puesto.', qs: [
          { q: 'El candidato tiene experiencia en turismo.', o: ['Verdadero', 'Falso'] },
          { q: 'El candidato habla cuatro idiomas.', o: ['Falso', 'Verdadero'] },
          { q: 'Al candidato no le gusta viajar.', o: ['Falso', 'Verdadero'] }
        ] }
      ] },
      { type: 'read', title: 'O\'qish', min: 20, parts: [
        { text: 'El Camino de Santiago\n\nCada año, cientos de miles de personas recorren a pie alguna de las rutas que llevan a Santiago de Compostela, en Galicia. Aunque su origen es religioso, hoy en día los motivos de los peregrinos son muy variados: deporte, turismo cultural o simplemente el deseo de desconectar. El itinerario más popular es el Camino Francés, que parte de Saint-Jean-Pied-de-Port, en Francia, y tiene unos 800 kilómetros. Para obtener la «Compostela», el certificado oficial, es necesario haber recorrido al menos los últimos 100 kilómetros a pie o 200 en bicicleta.', note: 'Verdadero / Falso / No se dice', qs: [
          { q: 'Todos los peregrinos hacen el camino por motivos religiosos.', o: ['Falso', 'Verdadero', 'No se dice'] },
          { q: 'El Camino Francés empieza en Francia.', o: ['Verdadero', 'Falso', 'No se dice'] },
          { q: 'La mayoría de los peregrinos son jóvenes.', o: ['No se dice', 'Verdadero', 'Falso'] },
          { q: 'En bicicleta hay que recorrer más kilómetros para conseguir la Compostela.', o: ['Verdadero', 'Falso', 'No se dice'] },
          { q: 'El Camino Francés es la ruta más corta.', o: ['No se dice', 'Verdadero', 'Falso'] }
        ] },
        { text: 'La siesta\n\nContra lo que muchos creen, la mayoría de los españoles no duerme la siesta a diario. Según diversas encuestas, solo una minoría lo hace de forma habitual, en gran parte porque los horarios laborales y los largos trayectos en las grandes ciudades lo impiden. Sin embargo, la costumbre sigue muy viva en los pueblos y durante las vacaciones de verano, cuando el calor de las primeras horas de la tarde invita al descanso. Los médicos recomiendan que, si se duerme, no se superen los treinta minutos, para evitar despertarse aturdido.', qs: [
          { q: 'Según el texto...', o: ['pocos españoles duermen la siesta todos los días', 'todos los españoles duermen la siesta', 'la siesta está prohibida en el trabajo', 'la siesta es más común en las ciudades'] },
          { q: '¿Por qué muchos no duermen la siesta?', o: ['Por los horarios y los trayectos', 'Porque no les gusta', 'Por recomendación médica', 'Por el frío'] },
          { q: '¿Dónde sigue viva la costumbre?', o: ['En los pueblos y en vacaciones', 'En las oficinas', 'En las grandes ciudades', 'En invierno'] },
          { q: 'Los médicos aconsejan...', o: ['no dormir más de media hora', 'dormir dos horas', 'no dormir nunca', 'dormir por la mañana'] }
        ] }
      ] },
      { type: 'write', title: 'Yozish', min: 35, tasks: [
        { p: 'Tu amigo te escribe: «Quiero aprender español, pero no tengo tiempo. ¿Qué me recomiendas?» Respóndele con consejos prácticos.', lo: 60, hi: 80 },
        { p: 'Ensayo: Algunas personas piensan que estudiar en el extranjero es la mejor forma de aprender un idioma. ¿Estás de acuerdo? Da argumentos y ejemplos.', lo: 150, hi: 180 }
      ] },
      { type: 'speak', title: 'Gapirish', min: 8, tasks: [
        { p: '1-qism. Javob bering (har biriga 30 soniya): ¿Dónde vives? ¿Qué haces en tu tiempo libre? ¿Por qué estudias español?', prep: 0, talk: 90 },
        { p: '2-qism. Monolog (2 daqiqa): Habla de un viaje que recuerdas con cariño. ¿Adónde fuiste, con quién y por qué fue especial?', prep: 60, talk: 120 },
        { p: '3-qism. Munozara: ¿Viajar es la mejor forma de conocer otras culturas? Presenta ventajas e inconvenientes.', prep: 0, talk: 120 }
      ] }
    ]
  },
  {
    id: 'dele', name: 'DELE B2 (qisqa)', sub: 'Qisqartirilgan sinov', scale: 'dele',
    about: 'DELE B2 tuzilmasiga o\'xshash mock: 4 ta imtihon, har biri 25 ball. «Apto» uchun ikki guruhning har birida kamida 30 ball kerak: 1-guruh o\'qish + yozish, 2-guruh tinglash + gapirish.',
    secs: [
      { type: 'read', title: 'Comprensión de lectura', min: 25, parts: [
        { text: 'Bibliotecas de semillas\n\nEn los últimos años han surgido en muchos pueblos de España las llamadas bibliotecas de semillas. Su funcionamiento es sencillo: los usuarios se llevan semillas de variedades locales, las cultivan y, al final de la temporada, devuelven una parte de las semillas obtenidas. De este modo, se recuperan variedades tradicionales de tomates, judías o pimientos que estaban a punto de desaparecer, desplazadas por las semillas comerciales. Para sus impulsores, no se trata solo de una cuestión agrícola, sino también cultural: cada variedad encierra conocimientos transmitidos de generación en generación. Los críticos, en cambio, advierten de que sin un control sanitario adecuado estas iniciativas podrían propagar enfermedades entre los cultivos.', qs: [
          { q: '¿Cómo funcionan las bibliotecas de semillas?', o: ['Los usuarios devuelven parte de las semillas que obtienen', 'Se venden semillas comerciales', 'Solo se prestan libros de agricultura', 'Los agricultores compran semillas'] },
          { q: 'Las variedades tradicionales estaban en peligro por...', o: ['la competencia de las semillas comerciales', 'el cambio climático', 'la falta de agua', 'las enfermedades'] },
          { q: 'Para sus impulsores, la iniciativa tiene también un valor...', o: ['cultural', 'económico', 'turístico', 'deportivo'] },
          { q: 'Los críticos temen...', o: ['la propagación de enfermedades', 'la subida de precios', 'la pérdida de empleos', 'la contaminación del agua'] },
          { q: '«A punto de desaparecer» significa...', o: ['casi desaparecidas', 'ya desaparecidas', 'recién descubiertas', 'muy abundantes'] }
        ] },
        { text: 'Completa el texto\n\nQuerido Javier: Te escribo para contarte que por fin (1) ___ el trabajo en Lima. Cuando me lo dijeron, no me lo podía creer. Me pidieron que (2) ___ en enero, así que tengo muy poco tiempo. Si (3) ___ más tiempo, organizaría una fiesta de despedida, pero tendremos que celebrarlo (4) ___ vuelva en verano. Espero que (5) ___ a visitarme.', qs: [
          { q: '(1)', o: ['me han dado', 'me dieran', 'me darán', 'me den'] },
          { q: '(2)', o: ['empezara', 'empiezo', 'empezaré', 'empezar'] },
          { q: '(3)', o: ['tuviera', 'tengo', 'tendría', 'tenga'] },
          { q: '(4)', o: ['cuando', 'si', 'aunque', 'porque'] },
          { q: '(5)', o: ['vengas', 'vienes', 'vendrás', 'vinieras'] }
        ] }
      ] },
      { type: 'listen', title: 'Comprensión auditiva', min: 12, parts: [
        { audio: 'Hoy entrevistamos a Laura Gómez, que dejó su trabajo en un banco para abrir una librería en su pueblo. — Laura, ¿no te dio miedo? — Muchísimo. Pero llevaba años sintiendo que mi trabajo no tenía sentido. Al principio fue duro: el primer año apenas tuve beneficios. Ahora organizamos clubes de lectura y talleres para niños, y la librería se ha convertido en un punto de encuentro del pueblo.', qs: [
          { q: '¿Por qué dejó Laura el banco?', o: ['Sentía que su trabajo no tenía sentido', 'La despidieron', 'Ganaba poco', 'Se mudó a otra ciudad'] },
          { q: '¿Cómo fue el primer año?', o: ['Difícil: apenas ganó dinero', 'Un gran éxito', 'Muy tranquilo', 'No abrió la librería'] },
          { q: '¿Qué es hoy la librería?', o: ['Un punto de encuentro del pueblo', 'Una cadena de tiendas', 'Una biblioteca pública', 'Una escuela'] }
        ] },
        { audio: '— ¿Al final te mudas a las afueras? — Sí, los alquileres en el centro están por las nubes. Tardaré cuarenta minutos en llegar a la oficina, pero ganaré en calidad de vida: tendré jardín y mucha menos contaminación. — Pues yo no podría; me agobian los trayectos largos.', qs: [
          { q: '¿Por qué se muda?', o: ['El alquiler en el centro es muy caro', 'Quiere estar más cerca de la oficina', 'La han despedido', 'Va a comprar un piso en el centro'] },
          { q: '¿Qué opina su amigo?', o: ['No soportaría los trayectos largos', 'Le parece una idea excelente', 'También se va a mudar', 'Prefiere vivir en el campo'] }
        ] }
      ] },
      { type: 'write', title: 'Expresión e interacción escritas', min: 40, tasks: [
        { p: 'Escribe una carta al director de un periódico sobre la propuesta de cerrar el centro de tu ciudad a los coches. Expresa tu opinión, justifícala y propón alternativas.', lo: 150, hi: 180 }
      ] },
      { type: 'speak', title: 'Expresión e interacción orales', min: 10, tasks: [
        { p: 'Tarea 1. El ayuntamiento quiere reducir el consumo de plástico. Valora estas propuestas: prohibir las bolsas de plástico, poner fuentes de agua gratuitas, multar a los comercios que usen envases innecesarios. ¿Cuál te parece mejor y por qué?', prep: 60, talk: 180 },
        { p: 'Tarea 2. Describe una situación en la que tuviste que tomar una decisión difícil. ¿Qué pasó y qué aprendiste?', prep: 30, talk: 120 }
      ] }
    ]
  },
  {
    id: 'siele', name: 'SIELE', sub: '0–1000 ball, A1–C1', scale: 'siele',
    about: 'SIELE Global uslubida: vazifalar A1 dan C1 gacha qiyinlashib boradi. Har bir imtihon 250 ball, jami 1000. Darajalar taxminan: A2 250+, B1 400+, B2 550+, C1 700+.',
    secs: [
      { type: 'read', title: 'Comprensión de lectura', min: 20, parts: [
        { text: 'Anuncios\n\nA) CERRADO POR VACACIONES. Volvemos el 1 de septiembre.\n\nB) Se busca camarero/a con experiencia. Horario de tarde. Interesados, preguntar en la barra.', qs: [
          { q: 'Anuncio A: la tienda...', o: ['está cerrada hasta septiembre', 'cierra en septiembre', 'abre todos los días', 'ha cerrado para siempre'] },
          { q: 'Anuncio B: ofrecen un trabajo...', o: ['por la tarde', 'por la mañana', 'sin experiencia', 'en una tienda de ropa'] }
        ] },
        { text: 'La semana de cuatro días\n\nCada vez más empresas están probando la semana laboral de cuatro días. Los primeros resultados son alentadores: los empleados afirman sentirse menos estresados y la productividad, lejos de disminuir, se mantiene o incluso aumenta. Sin embargo, el modelo no es aplicable a todos los sectores. En la sanidad o el comercio, donde se requiere atención continua, reducir la jornada exigiría contratar a más personal, algo que muchas empresas no pueden permitirse.', qs: [
          { q: 'Los resultados iniciales son...', o: ['positivos', 'negativos', 'desconocidos', 'contradictorios'] },
          { q: 'Según el texto, la productividad...', o: ['no baja', 'baja mucho', 'desaparece', 'solo sube en la sanidad'] },
          { q: '¿Por qué no se aplica en todos los sectores?', o: ['Algunos necesitan atención continua', 'Los empleados no quieren', 'Es ilegal', 'Los sueldos bajarían'] }
        ] },
        { text: 'El lenguaje claro\n\nEn los últimos años ha cobrado fuerza el movimiento a favor del lenguaje claro en la Administración. Sus defensores sostienen que los textos jurídicos y administrativos, plagados de tecnicismos y oraciones interminables, vulneran el derecho de la ciudadanía a comprender aquello que le afecta. Sus detractores replican que la precisión jurídica exige, en ocasiones, una terminología especializada que no admite simplificaciones.', qs: [
          { q: 'Los defensores del lenguaje claro consideran que...', o: ['los ciudadanos tienen derecho a entender los textos oficiales', 'los tecnicismos son imprescindibles', 'la Administración ya escribe bien', 'hay que eliminar las leyes'] },
          { q: 'Los detractores argumentan que...', o: ['la precisión a veces requiere términos técnicos', 'los ciudadanos no leen', 'el lenguaje claro es caro', 'los textos ya son cortos'] }
        ] }
      ] },
      { type: 'listen', title: 'Comprensión auditiva', min: 12, parts: [
        { audio: '— Perdone, ¿para ir a la estación? — Siga recto hasta el semáforo y luego gire a la izquierda. Está a unos cinco minutos andando.', qs: [
          { q: '¿Dónde tiene que girar?', o: ['En el semáforo, a la izquierda', 'En la estación', 'En la plaza, a la derecha', 'No tiene que girar'] },
          { q: '¿Cuánto tarda en llegar?', o: ['Unos cinco minutos', 'Quince minutos', 'Media hora', 'Una hora'] }
        ] },
        { audio: 'Cada año, en los hogares se tiran a la basura toneladas de alimentos en buen estado. Para reducir este desperdicio, los expertos recomiendan planificar los menús semanales, hacer la lista de la compra y no dejarse llevar por las ofertas. También aconsejan aprovechar las sobras: con el pan duro, por ejemplo, se pueden preparar platos tradicionales como las torrijas o el gazpacho.', qs: [
          { q: 'El tema principal es...', o: ['el desperdicio de alimentos', 'las recetas tradicionales', 'las ofertas de los supermercados', 'la dieta mediterránea'] },
          { q: '¿Qué recomiendan los expertos?', o: ['Planificar los menús', 'Comprar más en oferta', 'Comer fuera de casa', 'Tirar el pan duro'] },
          { q: 'El pan duro sirve para...', o: ['preparar platos tradicionales', 'alimentar a los animales', 'nada', 'hacer pan nuevo'] }
        ] }
      ] },
      { type: 'write', title: 'Expresión e interacción escritas', min: 30, tasks: [
        { p: 'Una amiga va a visitar tu ciudad y te pide recomendaciones. Respóndele: qué lugares visitar, qué comer y qué evitar.', lo: 100, hi: 150 }
      ] },
      { type: 'speak', title: 'Expresión e interacción orales', min: 6, tasks: [
        { p: 'Habla durante dos minutos sobre tu rutina diaria. ¿Qué cambiarías si pudieras?', prep: 30, talk: 120 }
      ] }
    ]
  },
  {
    id: 'cefr-b1', name: 'CEFR B1', sub: 'Umumiy daraja tekshiruvi', scale: 'cefr', lv: 'B1',
    about: 'B1 darajasini tekshiruvchi umumiy CEFR mock: o\'qish, tinglash, grammatika, yozish va gapirish. 80% dan yuqori natija B1 mustahkam ekanini bildiradi.',
    secs: [
      { type: 'read', title: 'O\'qish', min: 12, parts: [
        { text: 'Querida Lucía:\n\n¡Por fin tengo tiempo para escribirte! Hace dos meses que vivo en Valencia y estoy encantada. Trabajo en una escuela de idiomas por las mañanas y por las tardes hago un curso de fotografía. El piso que he alquilado es pequeño, pero tiene una terraza enorme desde donde se ve el mar. Lo único malo es que mis vecinos hacen mucho ruido los fines de semana. El mes que viene mis padres vienen a visitarme y quiero enseñarles la ciudad. ¿Por qué no vienes tú también en verano? Podríamos ir juntas a la playa y probar la auténtica paella.\n\nEscríbeme pronto. Un abrazo,\nMarta', qs: [
          { q: '¿Cuánto tiempo lleva Marta en Valencia?', o: ['Dos meses', 'Dos años', 'Dos semanas', 'Un mes'] },
          { q: '¿Qué hace Marta por las tardes?', o: ['Un curso de fotografía', 'Trabaja en una escuela', 'Va a la playa', 'Enseña idiomas'] },
          { q: '¿Qué es lo negativo del piso?', o: ['El ruido de los vecinos', 'Es muy caro', 'No tiene terraza', 'Está lejos del mar'] },
          { q: '¿Quién visitará a Marta el mes que viene?', o: ['Sus padres', 'Lucía', 'Sus vecinos', 'Su profesor'] },
          { q: '¿Qué le propone Marta a Lucía?', o: ['Visitarla en verano', 'Estudiar fotografía', 'Alquilar un piso', 'Trabajar juntas'] }
        ] }
      ] },
      { type: 'listen', title: 'Tinglash', min: 8, parts: [
        { audio: 'Atención, señores pasajeros. El tren con destino a Barcelona, que tenía prevista su salida a las diez y cuarto, saldrá con un retraso de veinte minutos desde el andén número tres. Rogamos disculpen las molestias.', qs: [
          { q: '¿A qué hora saldrá el tren?', o: ['A las diez y treinta y cinco', 'A las diez y cuarto', 'A las diez y veinte', 'A las once menos cuarto'] },
          { q: '¿De qué andén sale?', o: ['Del tres', 'Del dos', 'Del diez', 'Del veinte'] }
        ] },
        { audio: '— Hola, Pablo, ¿vienes esta noche al concierto? — Me encantaría, pero tengo que terminar un informe para mañana. — ¡Qué pena! ¿Y el sábado? Vamos a hacer una cena en casa de Elena. — El sábado sí puedo. ¿Llevo algo? — Sí, trae el postre, si quieres.', qs: [
          { q: '¿Por qué no va Pablo al concierto?', o: ['Tiene que trabajar', 'Está enfermo', 'No le gusta la música', 'No tiene entrada'] },
          { q: '¿Dónde es la cena del sábado?', o: ['En casa de Elena', 'En un restaurante', 'En casa de Pablo', 'En el concierto'] },
          { q: '¿Qué va a llevar Pablo?', o: ['El postre', 'La bebida', 'El pan', 'Nada'] }
        ] }
      ] },
      { type: 'gram', title: 'Grammatika va lug\'at', min: 8, parts: [
        { qs: [
          { q: 'Cuando llegué a casa, mi hermano ya ___.', o: ['había cenado', 'ha cenado', 'cenará', 'cene'] },
          { q: 'Te lo diré cuando ___.', o: ['llegues', 'llegas', 'llegarás', 'llegaste'] },
          { q: 'Llevo tres años ___ español.', o: ['estudiando', 'estudiar', 'estudiado', 'estudio'] },
          { q: '¿Has estado ___ en México?', o: ['alguna vez', 'algún', 'ninguna', 'nada'] },
          { q: 'Es importante que todos ___ puntuales.', o: ['sean', 'son', 'serán', 'eran'] },
          { q: 'Gracias ___ tu ayuda.', o: ['por', 'para', 'de', 'con'] },
          { q: 'Si ___ hambre, come algo.', o: ['tienes', 'tengas', 'tuvieras', 'tendrías'] },
          { q: 'Me ___ la cabeza.', o: ['duele', 'duelen', 'dolo', 'duelo'] }
        ] }
      ] },
      { type: 'write', title: 'Yozish', min: 20, tasks: [
        { p: 'Escribe un correo a un amigo: cuéntale qué hiciste el fin de semana pasado y proponle un plan para el próximo.', lo: 80, hi: 120 }
      ] },
      { type: 'speak', title: 'Gapirish', min: 4, tasks: [
        { p: 'Describe tu ciudad. ¿Qué te gusta de ella y qué cambiarías?', prep: 60, talk: 120 }
      ] }
    ]
  },
  {
    id: 'cefr-c1', name: 'CEFR C1', sub: 'Yuqori daraja tekshiruvi', scale: 'cefr', lv: 'C1',
    about: 'C1 darajasini tekshiruvchi umumiy CEFR mock: murakkab matn, radio tinglash, «uso de la lengua», fikr-maqola va monolog.',
    secs: [
      { type: 'read', title: 'O\'qish', min: 15, parts: [
        { text: 'La paradoja de la hiperconexión\n\nNunca habíamos estado tan conectados y, sin embargo, numerosos estudios apuntan a que la sensación de soledad no deja de aumentar, sobre todo entre los jóvenes. Los expertos coinciden en que el problema no reside en la tecnología en sí, sino en el uso que hacemos de ella: las redes sociales tienden a sustituir el contacto cara a cara en lugar de complementarlo. A ello se suma la llamada «cultura de la comparación»: al exponernos constantemente a versiones idealizadas de la vida ajena, acabamos percibiendo la nuestra como insuficiente.\n\nNo obstante, sería injusto demonizar las plataformas digitales. Para muchas personas que viven lejos de sus seres queridos, o que pertenecen a colectivos minoritarios, internet constituye un auténtico salvavidas. La clave, según los psicólogos, estaría en «recuperar la intencionalidad»: decidir conscientemente para qué nos conectamos, en lugar de dejarnos arrastrar por la inercia del desplazamiento infinito.', qs: [
          { q: 'Según el texto, el origen del problema es...', o: ['el uso que se hace de la tecnología', 'la tecnología misma', 'la falta de estudios', 'la soledad de los mayores'] },
          { q: 'La «cultura de la comparación» provoca que...', o: ['valoremos menos nuestra propia vida', 'conozcamos mejor a los demás', 'usemos menos las redes', 'idealicemos el pasado'] },
          { q: '«Un auténtico salvavidas» sugiere que internet...', o: ['puede ser de gran ayuda', 'es peligroso', 'es un lujo', 'sustituye a la familia'] },
          { q: 'La postura del autor es...', o: ['matizada: critica ciertos usos sin demonizar las redes', 'totalmente contraria a las redes', 'totalmente favorable a las redes', 'indiferente'] },
          { q: '«Recuperar la intencionalidad» significa...', o: ['conectarse con un propósito consciente', 'desconectarse por completo', 'usar más plataformas', 'limitar el uso a una hora'] }
        ] }
      ] },
      { type: 'listen', title: 'Tinglash', min: 10, parts: [
        { audio: 'En el programa de hoy hablamos del teletrabajo. Si bien al principio se presentó como la panacea, con más flexibilidad y menos desplazamientos, cada vez son más las voces que alertan de sus efectos secundarios. Por un lado, la frontera entre la vida laboral y la personal se ha difuminado: muchos trabajadores reconocen que contestan correos a medianoche. Por otro, las empresas temen perder la cohesión de sus equipos. De ahí que el modelo que se está imponiendo sea el híbrido, que combina días presenciales con días en casa.', qs: [
          { q: 'Al principio, el teletrabajo se vio como...', o: ['una solución ideal', 'un problema grave', 'una moda pasajera', 'algo ilegal'] },
          { q: 'Uno de los efectos negativos mencionados es...', o: ['la confusión entre trabajo y vida personal', 'el aumento de los desplazamientos', 'la bajada de los sueldos', 'el exceso de reuniones'] },
          { q: '¿Qué modelo se está imponiendo?', o: ['El híbrido', 'El presencial', 'El teletrabajo total', 'Ninguno'] }
        ] },
        { audio: '— ¿Has leído la novela que te presté? — Sí, aunque me costó engancharme. Los primeros capítulos se me hicieron eternos. — Ya, a mí me pasó lo mismo, pero luego la trama da un giro tremendo. — Totalmente. Eso sí, el final me dejó un poco frío; esperaba algo más contundente.', qs: [
          { q: '¿Qué le pareció el principio de la novela?', o: ['Lento', 'Fascinante', 'Muy breve', 'No lo leyó'] },
          { q: '¿Y el final?', o: ['Le decepcionó un poco', 'Le pareció perfecto', 'Le hizo llorar', 'No lo entendió'] }
        ] }
      ] },
      { type: 'gram', title: 'Uso de la lengua', min: 8, parts: [
        { qs: [
          { q: 'Ojalá me lo ___ antes; ahora ya es tarde.', o: ['hubieras dicho', 'dijeras', 'has dicho', 'dirías'] },
          { q: '___ que se lo expliques, no lo entenderá.', o: ['Por más', 'Aunque más', 'Tanto', 'Sin embargo'] },
          { q: 'Se marchó sin que nadie se ___ cuenta.', o: ['diera', 'dio', 'daba', 'dará'] },
          { q: 'No es que sea difícil, ___ requiere paciencia.', o: ['sino que', 'pero', 'es que', 'aunque'] },
          { q: 'A medida que ___ los años, lo iremos entendiendo.', o: ['pasen', 'pasan', 'pasarán', 'pasaran'] },
          { q: 'Lo dijo como si ___ el jefe.', o: ['fuera', 'es', 'sea', 'será'] },
          { q: 'Esa es la razón por ___ dimití.', o: ['la cual', 'cual', 'que lo', 'quien'] },
          { q: '«Juan no contesta. Habrá salido.» Bu yerda «habrá salido»:', o: ['o\'tmishdagi taxmin', 'kelajakdagi reja', 'buyruq', 'shart'] }
        ] }
      ] },
      { type: 'write', title: 'Yozish', min: 35, tasks: [
        { p: 'Artículo de opinión: «¿Deberían prohibirse los móviles en los colegios?» Presenta argumentos a favor y en contra y defiende tu postura.', lo: 180, hi: 220 }
      ] },
      { type: 'speak', title: 'Gapirish', min: 5, tasks: [
        { p: 'Exposición: ¿El turismo masivo beneficia o perjudica a las ciudades? Ofrece ejemplos y propuestas concretas.', prep: 60, talk: 180 }
      ] }
    ]
  }
];

HB.SPEAK_RUBRIC = ['Ravonlik (to\'xtalishsiz gapirdimmi?)', 'Grammatik to\'g\'rilik', 'Lug\'at boyligi', 'Talaffuz', 'Vazifani to\'liq bajardimmi?'];
HB.WRITE_RUBRIC = ['Vazifa to\'liq bajarilgan', 'Matn tuzilishi va bog\'lovchilar', 'Grammatik to\'g\'rilik', 'Lug\'at xilma-xilligi'];

/* LCAT */
HB.LREADY = ['A1','A2','B1','B2','C1','C2'];
HB.LCAT = {"A1":[["presentaciones-medellin","dialogo","CO","El primer día de clase",9,8],["estacion-tren-sevilla","anuncio","ES","Anuncios en la estación",9,8],["mensaje-lucia","mensaje","AR","Un mensaje para Lucía",7,8],["tiempo-habana","noticia","CU","El tiempo en La Habana",8,8],["quesadillas-mexico","dialogo","MX","En el puesto de comida",9,8],["mi-dia-cusco","podcast","PE","Mi día en Cusco",9,8],["farmacia-santiago","dialogo","CL","En la farmacia",9,8],["supermercado-montevideo","anuncio","UY","Anuncios en el supermercado",8,8],["foto-familia-ponce","dialogo","PR","La foto de mi familia",14,8],["paseo-granada-nicaragua","podcast","NI","Un paseo por Granada",13,8]],"A2":[["habitacion-madrid","dialogo","ES","Buscando una habitación",10,8],["mensaje-oficina-bogota","mensaje","CO","Un cambio de reunión",7,8],["radio-buenos-aires","radio","AR","Agenda de fin de semana",8,8],["entrevista-bicicleta","entrevista","CR","Entrevista: en bicicleta al trabajo",8,8],["museo-larco","anuncio","PE","Visita al museo",9,8],["podcast-cocinar-santo-domingo","podcast","DO","Podcast: cocinar en casa",8,8],["noticia-huerto-quito","noticia","EC","Noticias: un huerto en el barrio",8,8],["consulta-medica-santiago","dialogo","CL","Pedir una cita",9,8],["vacaciones-bocas-toro","dialogo","PA","Las vacaciones de Paula",15,8],["infancia-abuela-sucre","entrevista","BO","Cuando la abuela era niña",16,8]],"B1":[["guia-antigua","entrevista","GT","Trabajar de guía en Antigua",10,8],["podcast-terere","podcast","PY","El tereré, una costumbre paraguaya",8,8],["maleta-aeropuerto","dialogo","ES","La maleta perdida",9,8],["noticia-taller-montevideo","noticia","UY","Un taller para arreglar en vez de tirar",9,8],["podcast-canciones-caracas","podcast","VE","Aprender idiomas con canciones",7,8],["fiesta-sorpresa-puebla","dialogo","MX","Una fiesta sorpresa",10,8],["charla-estudio-cordoba","conferencia","AR","Cómo estudiar sin agotarse",7,8],["teleferico-lapaz","anuncio","BO","Aviso en el teleférico",9,8],["malentendido-grupo","dialogo","ES","Un malentendido en el grupo",15,8],["voluntariado-tortugas","entrevista","CR","Una noche con las tortugas",18,8]],"B2":[["reunion-teletrabajo","dialogo","CL","Debate en la oficina: ¿teletrabajo?",10,8],["radio-agua-ciudad","radio","HN","Programa de radio: ahorrar agua en casa",9,8],["entrevista-ceramista","entrevista","SV","La ceramista que volvió a su pueblo",10,8],["noticia-bicicletas-guayaquil","noticia","EC","La ciudad amplía sus ciclovías",9,8],["podcast-memoria-sueno","podcast","ES","Por qué dormir ayuda a aprender",8,8],["mensaje-viaje-cancelado","mensaje","PE","Mensaje de voz: cambio de planes",9,8],["conferencia-lenguas","conferencia","MX","Las lenguas que desaparecen",8,8],["anuncio-biblioteca-habana","anuncio","CU","Avisos de la biblioteca de barrio",10,8],["radio-pisos-turisticos","radio","CO","¿Pisos para turistas o para vecinos?",13,8],["podcast-perdida-montana","podcast","AR","La noche que me perdí en la montaña",13,8]],"C1":[["conferencia-atencion","conferencia","ES","La atención en la era de las notificaciones",14,8],["entrevista-traductora","entrevista","CO","Traducir es elegir",13,8],["podcast-ciudad-caminable","podcast","AR","La ciudad a quince minutos",12,8],["radio-consumo-segunda-mano","radio","UY","El auge de la segunda mano",15,8],["noticia-biblioteca-semillas","noticia","PA","Un banco de semillas en manos vecinas",12,8],["dialogo-mudanza-campo","dialogo","MX","¿Irse a vivir al pueblo?",14,8],["conferencia-error","conferencia","PR","El valor de equivocarse en clase",12,8],["podcast-dinero-emociones","podcast","DO","Las emociones también pagan",14,8],["radio-maquinas-medicina","radio","CL","¿Le confiaría su diagnóstico a una máquina?",14,8],["podcast-impuntualidad","podcast","MX","Elogio y condena de la impuntualidad",13,8]],"C2":[["conferencia-ironia","conferencia","ES","La ironía, ese malentendido calculado",13,8],["entrevista-memoria-archivo","entrevista","CL","El archivo que recuerda mal",14,8],["podcast-progreso","podcast","AR","¿Qué llamamos progreso?",13,8],["dialogo-herencia-libros","dialogo","ES","La biblioteca del abuelo",14,8],["radio-lengua-inclusiva","radio","MX","¿Quién manda en una lengua?",13,8],["noticia-rio-voz","noticia","CO","El pueblo que quiere dar voz al río",12,8],["conferencia-silencio","conferencia","PE","Elogio del silencio incómodo",14,8],["podcast-museos-vacios","podcast","CU","Mirar un cuadro durante una hora",12,8],["entrevista-jueza-duda","entrevista","UY","El oficio de dudar",16,8],["dialogo-ensayo-teatro","dialogo","ES","Lo que no dice el texto",18,8]]};
/* /LCAT */

/* WRCAT */
HB.WRREADY = ["A1","A2","B1","B2","C1","C2"];
HB.WRCAT = {"A1":[["a1-1","Mis primeras frases","Oddiy gaplar: ega, fe'l va to'ldiruvchi","Простые предложения: подлежащее, глагол, дополнение","Simple sentences: subject, verb, object",25,45],["a1-2","Me presento","O'zingizni yangi guruhga tanishtirish","Представиться новой группе","Introducing yourself to a new group",35,60],["a1-3","Así es mi amigo","Odamning tashqi ko'rinishi va fe'l-atvori","Внешность и характер человека","A person's looks and character",40,65],["a1-4","Un día normal","Kun tartibi va soatlar","Распорядок дня и время","Daily routine and times",40,70],["a1-5","Un mensaje corto","Do'stga qisqa xabar va taklif","Короткое сообщение другу","A short message to a friend",25,50],["a1-6","Mi barrio","Mahallani tasvirlash: hay va estar","Описание района: hay и estar","Describing your neighbourhood: hay and estar",40,65]],"A2":[["a2-1","Un correo para pedir información","Kurs haqida elektron xat orqali ma'lumot so'rash","Письмо с запросом информации о курсе","An email asking about a course",60,90],["a2-2","Una invitación","Do'stlarni tug'ilgan kunga taklif qilish","Приглашение на день рождения","Inviting friends to a birthday",50,80],["a2-3","Una carta personal","Uzoqdagi do'stga yangiliklar haqida shaxsiy xat","Личное письмо другу о новостях","A personal letter with your news",70,100],["a2-4","Un viaje inolvidable","Bo'lib o'tgan voqea yoki safar haqida","Рассказ о поездке","Telling about a trip",70,110],["a2-5","Una historia corta","Kichik voqeani hikoya qilish","Короткий рассказ","A short story",70,110],["a2-6","Una nota para mi vecino","Iltimos va tushuntirish: qo'shniga xabar","Просьба с объяснением: записка соседу","A request with an explanation: note to a neighbour",45,75]],"B1":[["b1-1","Un correo informal con consejos","Do'stga maslahatli norasmiy xat","Неофициальное письмо с советами другу","An informal email giving a friend advice",100,150],["b1-2","Un correo formal de reclamación","Buyurtma yoki xizmat bo'yicha rasmiy shikoyat","Официальная жалоба по заказу","A formal complaint about an order",110,160],["b1-3","Mi opinión sobre los móviles en clase","Fikr bildirish va asoslash","Выражение и обоснование мнения","Giving and justifying an opinion",120,170],["b1-4","Un lugar especial","Joyni batafsil tasvirlash","Подробное описание места","Describing a place in detail",120,170],["b1-5","El día que me perdí","O'tgan voqeani bog'langan hikoya qilish","Связный рассказ о прошлом","A connected story about the past",130,180],["b1-6","Ventajas y desventajas del teletrabajo","Ikki tomonni taqqoslaydigan matn","Текст с плюсами и минусами","A pros and cons text",130,180]],"B2":[["b2-1","Ensayo argumentativo: la semana de cuatro días","Pozitsiyani dalil va e'tiroz bilan himoya qilish","Аргументированное эссе с контраргументом","An argumentative essay with a counterargument",180,250],["b2-2","Carta de presentación","Ish yoki stajirovkaga ariza xati","Сопроводительное письмо","A cover letter",150,220],["b2-3","Informe sobre el uso de la biblioteca","Rasmiy hisobot: ma'lumot, tahlil, tavsiyalar","Отчёт: данные, анализ, рекомендации","A report: findings, analysis, recommendations",160,240],["b2-4","Reseña de una película","Film, kitob yoki joyga taqriz","Рецензия на фильм","A film review",160,230],["b2-5","Texto académico: el aprendizaje de lenguas","Akademik uslubdagi qisqa matn","Краткий текст в академическом стиле","A short academic-style text",180,250],["b2-6","Propuesta al ayuntamiento","Shahar hokimligiga taklif","Предложение в муниципалитет","A proposal to the town hall",170,230]],"C1":[["c1-1","Argumentación avanzada: la ciudad sin coches","Murakkab argumentatsiya: cheklov, shart va e'tiroz","Сложная аргументация: уступки, условия, возражения","Advanced argumentation with concessions and conditions",230,320],["c1-2","Análisis crítico de una publicidad","Matn yoki reklamani tanqidiy tahlil qilish","Критический анализ рекламы","Critical analysis of an advertisement",220,300],["c1-3","Escritura académica: resumen y síntesis","Ikki qarashni xolis umumlashtirish","Нейтральный синтез двух позиций","A neutral synthesis of two positions",220,300],["c1-4","Informe complejo: evaluación de un programa","Dasturni baholash hisoboti: natija, sabab, xavf","Отчёт об оценке программы","A programme evaluation report",230,320],["c1-5","Organización del discurso: un discurso de apertura","Uzun matnni aniq tuzilish bilan boshqarish","Управление структурой выступления","Organising a long discourse: an opening speech",220,300],["c1-6","Recurso formal ante una decisión","Qarorga e'tiroz bildiradigan rasmiy ariza","Официальное обжалование решения","A formal appeal against a decision",220,300]],"C2":[["c2-1","Editorial: el derecho a desconectar","Tahririyat maqolasi: qat'iy, ammo nozik ovoz","Редакционная статья: твёрдая, но тонкая позиция","An editorial with a firm yet subtle voice",270,380],["c2-2","Variación estilística: tres registros","Bir voqeani uch uslubda qayta yozish","Один эпизод в трёх регистрах","One episode in three registers",240,360],["c2-3","Ensayo: la memoria en la era de la búsqueda","Erkin, ammo qat'iy tuzilgan esse","Свободное, но стройное эссе","A free yet tightly organised essay",270,400],["c2-4","Reseña crítica académica","Ilmiy kitobga taqriz: metod, hissa, zaifliklar","Академическая рецензия: метод, вклад, слабости","Academic book review: method, contribution, weaknesses",260,380],["c2-5","Crónica literaria de una ciudad","Adabiy reportaj: detal, ritm va ovoz","Литературный очерк: деталь, ритм, голос","A literary chronicle: detail, rhythm and voice",260,380],["c2-6","Discurso persuasivo: defender un parque","Ishontiruvchi nutq: mantiq, ishonch va his","Убеждающая речь: логика, доверие, эмоция","A persuasive speech: reason, credibility and feeling",240,360]]};
/* /WRCAT */

/* SPCAT */
HB.SPREADY = ["A1","A2","B1","B2","C1","C2"];
HB.SPCAT = {"A1":[["a1-1","pron","Vocales claras y primeras palabras","Beshta aniq unli va birinchi so'zlar","Пять чётких гласных и первые слова","Five clear vowels and first words"],["a1-2","conv","Nos conocemos","Tanishuv suhbati","Разговор-знакомство","Getting to know each other"],["a1-3","qa","Preguntas sobre mi día","Kundalik tartib haqida savol-javob","Вопросы о моём дне","Questions about your day"],["a1-4","pic","En el parque","Rasm tasviri: bog'da","Описание картинки: в парке","Picture description: in the park"],["a1-5","role","En la cafetería","Rolli o'yin: qahvaxonada","Ролевая игра: в кафе","Role-play: at the café"],["a1-6","pres","Me presento","Qisqa taqdimot: o'zim haqimda","Мини-презентация: о себе","Mini presentation: about me"],["a1-7","story","Un día de Leo","Oddiy hikoya: Leoning kuni","Простой рассказ: день Лео","A simple story: Leo's day"],["a1-8","prof","Primer día de trabajo","Ishdagi birinchi kun","Первый день на работе","First day at work"],["a1-9","test","Prueba oral A1","Og'zaki sinov: A1","Устный тест A1","A1 speaking test"]],"A2":[["a2-1","pron","R suave y rr fuerte","Yumshoq r va kuchli rr","Мягкая r и раскатистая rr","Soft r and strong rr"],["a2-2","conv","¿Qué tal el fin de semana?","Dam olish kunlari haqida suhbat","Беседа о выходных","Chatting about the weekend"],["a2-3","qa","Comparar y elegir","Solishtirish va tanlash","Сравнить и выбрать","Compare and choose"],["a2-4","pic","En el mercado","Rasm tasviri: bozorda","Описание картинки: на рынке","Picture description: at the market"],["a2-5","story","El viaje que salió mal","Hikoya: omadsiz sayohat","Рассказ: неудачная поездка","Story: the trip that went wrong"],["a2-6","role","En la consulta médica","Rolli o'yin: shifokor qabulida","Ролевая игра: у врача","Role-play: at the doctor's"],["a2-7","debate","¿Campo o ciudad?","Birinchi bahs: qishloqmi yoki shahar?","Первые дебаты: деревня или город?","First debate: country or city?"],["a2-8","interview","Una entrevista corta de trabajo","Yozgi ish uchun qisqa suhbat","Короткое собеседование на лето","A short summer-job interview"],["a2-9","test","Prueba oral A2","Og'zaki sinov: A2","Устный тест A2","A2 speaking test"]],"B1":[["b1-1","pron","La melodía de la frase","Gap ohangi va so'zlarni ulash","Мелодия фразы и слияние слов","Sentence melody and linking"],["b1-2","conv","Cambiar los planes","Rejani o'zgartirish","Перенос планов","Changing plans"],["b1-3","pic","Retrasos en la estación","Rasm tasviri va taxmin: vokzal","Описание и предположения: вокзал","Describe and speculate: the station"],["b1-4","story","El día que aprendí una lección","Hikoya: hayotiy saboq","Рассказ: жизненный урок","Story: a lesson learned"],["b1-5","role","Un piso de alquiler con problemas","Rolli o'yin: ijaradagi kvartira muammosi","Ролевая игра: проблемы в съёмной квартире","Role-play: trouble in a rented flat"],["b1-6","debate","¿Vivir sin redes sociales?","Bahs: ijtimoiy tarmoqlarsiz hayot","Дебаты: жизнь без соцсетей","Debate: life without social media"],["b1-7","pres","Un producto o una app que recomiendo","Taqdimot: tavsiya qiladigan ilova","Презентация: приложение, которое я советую","Presentation: an app I recommend"],["b1-8","interview","Entrevista para una beca","Stipendiya uchun suhbat","Собеседование на стипендию","Scholarship interview"],["b1-9","prof","Un cliente descontento","Ish suhbati: norozi mijoz","Деловой разговор: недовольный клиент","Work call: an unhappy customer"],["b1-10","test","Prueba oral B1","Og'zaki sinov: B1","Устный тест B1","B1 speaking test"]],"B2":[["b2-1","pron","Velocidad, énfasis y grupos de voz","Sur'at, urg'u va nafas guruhlari","Темп, акценты и речевые группы","Pace, emphasis and breath groups"],["b2-2","pic","Un gráfico sobre el ocio","Diagrammani og'zaki tahlil qilish","Устный анализ диаграммы","Talking through a chart"],["b2-3","story","Una decisión difícil","Hikoya: qiyin qaror","Рассказ: трудное решение","Story: a hard decision"],["b2-4","role","Negociar con el vecino de arriba","Rolli o'yin: yuqoridagi qo'shni bilan kelishuv","Ролевая игра: договориться с соседом сверху","Role-play: negotiating with the upstairs neighbour"],["b2-5","debate","La semana laboral de cuatro días","Bahs: to'rt kunlik ish haftasi","Дебаты: четырёхдневная рабочая неделя","Debate: the four-day working week"],["b2-6","pres","Una idea para mejorar mi barrio","Taqdimot: mahallam uchun g'oya","Презентация: идея для моего района","Pitch: an idea for my neighbourhood"],["b2-7","interview","Entrevista para un puesto de responsabilidad","Mas'uliyatli lavozimga suhbat","Собеседование на руководящую должность","Interview for a position of responsibility"],["b2-8","acad","¿Sirven los deberes?","Akademik muhokama: uy vazifasi kerakmi?","Академическая дискуссия: нужны ли домашние задания?","Seminar: does homework work?"],["b2-9","prof","Reunión de proyecto con retraso","Ish majlisi: loyiha kechikmoqda","Рабочее совещание: проект задерживается","Project meeting: running late"],["b2-10","test","Prueba oral B2","Og'zaki sinov: B2","Устный тест B2","B2 speaking test"]],"C1":[["c1-1","pron","Fonética del discurso formal","Rasmiy nutq talaffuzi","Фонетика официальной речи","Pronunciation for formal speech"],["c1-2","pic","Dos modelos de ciudad","Ikki tasvirni talqin qilish","Сопоставить и истолковать два изображения","Compare and interpret two images"],["c1-3","story","La historia que me contaron","Oilaviy rivoyat: hikoyachilik san'ati","Семейное предание: искусство рассказа","A family tale: the art of telling"],["c1-4","debate","¿Debe el arte tener límites?","Bahs: san'atda chegara bo'lishi kerakmi?","Дебаты: нужны ли искусству границы?","Debate: should art have limits?"],["c1-5","pres","Divulgar una idea compleja","Murakkab g'oyani sodda tushuntirish","Объяснить сложное просто","Explaining a complex idea simply"],["c1-6","interview","Entrevista en la radio","Radio intervyusi: siz mutaxassissiz","Интервью на радио: вы эксперт","Radio interview: you are the expert"],["c1-7","acad","¿Morirán las lenguas pequeñas?","Akademik muhokama: kichik tillar taqdiri","Академическая дискуссия: судьба малых языков","Seminar: will small languages die?"],["c1-8","prof","Dar malas noticias al equipo","Ish suhbati: jamoaga yomon xabar","Деловой разговор: плохие новости команде","Work talk: breaking bad news"],["c1-9","test","Prueba oral C1","Og'zaki sinov: C1","Устный тест C1","C1 speaking test"]],"C2":[["c2-1","pron","Prosodia, ironía y lectura expresiva","Prosodiya, kinoya va ifodali o'qish","Просодия, ирония и выразительное чтение","Prosody, irony and expressive reading"],["c2-2","pic","Leer una viñeta satírica","Satirik rasmni talqin qilish","Истолковать сатирический рисунок","Reading a satirical cartoon"],["c2-3","story","El narrador que miente un poco","Ishonchsiz hikoyachi","Ненадёжный рассказчик","The unreliable narrator"],["c2-4","debate","¿Es preferible una mentira que une?","Bahs: birlashtiruvchi yolg'on","Дебаты: ложь, которая объединяет","Debate: the lie that unites"],["c2-5","pres","Un discurso de homenaje","Hurmat nutqi","Речь в честь человека","A speech of tribute"],["c2-6","acad","Defensa de una tesis","Akademik himoya: tezisni himoya qilish","Защита диссертации","Defending a thesis"],["c2-7","prof","Mediar en una crisis","Ish suhbati: inqirozda vositachilik","Деловой разговор: медиация в кризисе","Mediating in a crisis"],["c2-8","qa","Preguntas sin respuesta fácil","Javobi oson bo'lmagan savollar","Вопросы без простого ответа","Questions with no easy answer"],["c2-9","test","Prueba oral C2","Og'zaki sinov: C2","Устный тест C2","C2 speaking test"]]};
/* /SPCAT */

/* ML */
HB.MOCKS.push(
  {"id":"multilevel-1","name":"Multilevel 1","sub":"To'liq format, 70 ta savol","scale":"ml","full":1,"lazy":"ML1","v":970267349,"about":"To'liq hajmli Multilevel mock: tinglash va o'qish 35 tadan savol, 3 ta yozish va 8 ta gapirish topshirig'i. Tuzilishi ingliz tili Multilevel imtihoni formatiga asoslangan, chunki ispan tili uchun rasmiy format tavsifini topmadik: haqiqiy imtihonda farqlar bo'lishi mumkin. Matn, savol va audiolarni Espanify yozgan. Ball taxminiy: 38–50 B1, 51–64 B2, 65–75 C1.","secs":[{"type":"listen","title":"Tinglash","es":"Comprensión auditiva","min":45,"n":35},{"type":"read","title":"O'qish","es":"Comprensión de lectura","min":60,"n":35},{"type":"write","title":"Yozish","es":"Expresión escrita","min":60,"n":3},{"type":"speak","title":"Gapirish","es":"Expresión oral","min":15,"n":8}]},
  {"id":"multilevel-2","name":"Multilevel 2","sub":"To'liq format, 70 ta savol","scale":"ml","full":1,"lazy":"ML2","v":2973336406,"about":"To'liq hajmli Multilevel mock: tinglash va o'qish 35 tadan savol, 3 ta yozish va 8 ta gapirish topshirig'i. Tuzilishi ingliz tili Multilevel imtihoni formatiga asoslangan, chunki ispan tili uchun rasmiy format tavsifini topmadik: haqiqiy imtihonda farqlar bo'lishi mumkin. Matn, savol va audiolarni Espanify yozgan. Ball taxminiy: 38–50 B1, 51–64 B2, 65–75 C1.","secs":[{"type":"listen","title":"Tinglash","es":"Comprensión auditiva","min":45,"n":35},{"type":"read","title":"O'qish","es":"Comprensión de lectura","min":60,"n":35},{"type":"write","title":"Yozish","es":"Expresión escrita","min":60,"n":3},{"type":"speak","title":"Gapirish","es":"Expresión oral","min":15,"n":8}]},
  {"id":"multilevel-3","name":"Multilevel 3","sub":"To'liq format, 70 ta savol","scale":"ml","full":1,"lazy":"ML3","v":2432495835,"about":"To'liq hajmli Multilevel mock: tinglash va o'qish 35 tadan savol, 3 ta yozish va 8 ta gapirish topshirig'i. Tuzilishi ingliz tili Multilevel imtihoni formatiga asoslangan, chunki ispan tili uchun rasmiy format tavsifini topmadik: haqiqiy imtihonda farqlar bo'lishi mumkin. Matn, savol va audiolarni Espanify yozgan. Ball taxminiy: 38–50 B1, 51–64 B2, 65–75 C1.","secs":[{"type":"listen","title":"Tinglash","es":"Comprensión auditiva","min":45,"n":35},{"type":"read","title":"O'qish","es":"Comprensión de lectura","min":60,"n":35},{"type":"write","title":"Yozish","es":"Expresión escrita","min":60,"n":3},{"type":"speak","title":"Gapirish","es":"Expresión oral","min":15,"n":8}]},
  {"id":"multilevel-4","name":"Multilevel 4","sub":"To'liq format, 70 ta savol","scale":"ml","full":1,"lazy":"ML4","v":432473952,"about":"To'liq hajmli Multilevel mock: tinglash va o'qish 35 tadan savol, 3 ta yozish va 8 ta gapirish topshirig'i. Tuzilishi ingliz tili Multilevel imtihoni formatiga asoslangan, chunki ispan tili uchun rasmiy format tavsifini topmadik: haqiqiy imtihonda farqlar bo'lishi mumkin. Matn, savol va audiolarni Espanify yozgan. Ball taxminiy: 38–50 B1, 51–64 B2, 65–75 C1.","secs":[{"type":"listen","title":"Tinglash","es":"Comprensión auditiva","min":45,"n":35},{"type":"read","title":"O'qish","es":"Comprensión de lectura","min":60,"n":35},{"type":"write","title":"Yozish","es":"Expresión escrita","min":60,"n":3},{"type":"speak","title":"Gapirish","es":"Expresión oral","min":15,"n":8}]},
  {"id":"multilevel-5","name":"Multilevel 5","sub":"To'liq format, 70 ta savol","scale":"ml","full":1,"lazy":"ML5","v":1707560061,"about":"To'liq hajmli Multilevel mock: tinglash va o'qish 35 tadan savol, 3 ta yozish va 8 ta gapirish topshirig'i. Tuzilishi ingliz tili Multilevel imtihoni formatiga asoslangan, chunki ispan tili uchun rasmiy format tavsifini topmadik: haqiqiy imtihonda farqlar bo'lishi mumkin. Matn, savol va audiolarni Espanify yozgan. Ball taxminiy: 38–50 B1, 51–64 B2, 65–75 C1.","secs":[{"type":"listen","title":"Tinglash","es":"Comprensión auditiva","min":45,"n":35},{"type":"read","title":"O'qish","es":"Comprensión de lectura","min":60,"n":35},{"type":"write","title":"Yozish","es":"Expresión escrita","min":60,"n":3},{"type":"speak","title":"Gapirish","es":"Expresión oral","min":15,"n":8}]}
);
/* /ML */

/* DELE */
HB.MOCKS.push(
  {"id":"dele-a1","name":"DELE A1","sub":"To'liq format, 50 ta savol","scale":"dele","lv":"A1","lazy":"A1","v":2884540420,"about":"DELE A1 imtihonining tareas tuzilmasi, savollar soni va vaqti bo'yicha to'liq mock. Matn, savol va audiolar Espanify tomonidan yozilgan, rasmiy imtihondan olinmagan. O'tish uchun har guruhda (o'qish + yozish, tinglash + gapirish) 50 balldan kamida 30 ball kerak.","secs":[{"type":"read","title":"O'qish","es":"Comprensión de lectura","min":45,"n":25},{"type":"listen","title":"Tinglash","es":"Comprensión auditiva","min":25,"n":25},{"type":"write","title":"Yozish","es":"Expresión e interacción escritas","min":25,"n":2},{"type":"speak","title":"Gapirish","es":"Expresión e interacción orales","min":20,"n":3}]},
  {"id":"dele-a2","name":"DELE A2","sub":"To'liq format, 50 ta savol","scale":"dele","lv":"A2","lazy":"A2","v":3796776030,"about":"DELE A2 imtihonining tareas tuzilmasi, savollar soni va vaqti bo'yicha to'liq mock. Matn, savol va audiolar Espanify tomonidan yozilgan, rasmiy imtihondan olinmagan. O'tish uchun har guruhda (o'qish + yozish, tinglash + gapirish) 50 balldan kamida 30 ball kerak.","secs":[{"type":"read","title":"O'qish","es":"Comprensión de lectura","min":60,"n":25},{"type":"listen","title":"Tinglash","es":"Comprensión auditiva","min":40,"n":25},{"type":"write","title":"Yozish","es":"Expresión e interacción escritas","min":45,"n":2},{"type":"speak","title":"Gapirish","es":"Expresión e interacción orales","min":24,"n":3}]},
  {"id":"dele-b1","name":"DELE B1","sub":"To'liq format, 60 ta savol","scale":"dele","lv":"B1","lazy":"B1","v":2010211764,"about":"DELE B1 imtihonining tareas tuzilmasi, savollar soni va vaqti bo'yicha to'liq mock. Matn, savol va audiolar Espanify tomonidan yozilgan, rasmiy imtihondan olinmagan. O'tish uchun har guruhda (o'qish + yozish, tinglash + gapirish) 50 balldan kamida 30 ball kerak.","secs":[{"type":"read","title":"O'qish","es":"Comprensión de lectura","min":70,"n":30},{"type":"listen","title":"Tinglash","es":"Comprensión auditiva","min":40,"n":30},{"type":"write","title":"Yozish","es":"Expresión e interacción escritas","min":60,"n":2},{"type":"speak","title":"Gapirish","es":"Expresión e interacción orales","min":23,"n":4}]},
  {"id":"dele-b2","name":"DELE B2","sub":"To'liq format, 66 ta savol","scale":"dele","lv":"B2","lazy":"B2","v":1633154734,"about":"DELE B2 imtihonining tareas tuzilmasi, savollar soni va vaqti bo'yicha to'liq mock. Matn, savol va audiolar Espanify tomonidan yozilgan, rasmiy imtihondan olinmagan. O'tish uchun har guruhda (o'qish + yozish, tinglash + gapirish) 50 balldan kamida 30 ball kerak.","secs":[{"type":"read","title":"O'qish","es":"Comprensión de lectura","min":70,"n":36},{"type":"listen","title":"Tinglash","es":"Comprensión auditiva","min":40,"n":30},{"type":"write","title":"Yozish","es":"Expresión e interacción escritas","min":80,"n":2},{"type":"speak","title":"Gapirish","es":"Expresión e interacción orales","min":40,"n":3}]},
  {"id":"dele-c1","name":"DELE C1","sub":"To'liq format, 70 ta savol","scale":"dele","lv":"C1","lazy":"C1","v":1133848413,"about":"DELE C1 imtihonining tareas tuzilmasi, savollar soni va vaqti bo'yicha to'liq mock. Matn, savol va audiolar Espanify tomonidan yozilgan, rasmiy imtihondan olinmagan. O'tish uchun har guruhda (o'qish + yozish, tinglash + gapirish) 50 balldan kamida 30 ball kerak.","secs":[{"type":"read","title":"O'qish","es":"Comprensión de lectura y uso de la lengua","min":90,"n":40},{"type":"listen","title":"Tinglash","es":"Comprensión auditiva y uso de la lengua","min":50,"n":30},{"type":"write","title":"Yozish","es":"Expresión, mediación e interacción escritas","min":80,"n":2},{"type":"speak","title":"Gapirish","es":"Expresión, mediación e interacción orales","min":40,"n":3}]},
  {"id":"dele-c2","name":"DELE C2","sub":"To'liq format, 52 ta savol","scale":"delec2","lv":"C2","lazy":"C2","v":1753757959,"about":"DELE C2 imtihonining tareas tuzilmasi, savollar soni va vaqti bo'yicha to'liq mock. Matn, savol va audiolar Espanify tomonidan yozilgan, rasmiy imtihondan olinmagan. O'tish uchun uch sinovning har birida 33,33 balldan kamida 20 ball kerak.","secs":[{"type":"read","title":"O'qish","es":"Uso de la lengua y comprensión de lectura (Prueba 1, tareas 1-3)","min":60,"n":26},{"type":"listen","title":"Tinglash","es":"Comprensión auditiva (Prueba 1, tareas 4-7)","min":45,"n":26},{"type":"write","title":"Yozish","es":"Expresión, mediación e interacción escritas (Prueba 2)","min":150,"n":3},{"type":"speak","title":"Gapirish","es":"Expresión, mediación e interacción orales (Prueba 3)","min":50,"n":3}]}
);
/* /DELE */

HB.APP_URL = 'https://espanify.uz/';
// Hisob serveri (Firebase). Bu kalit maxfiy emas: himoya auth/firestore.rules da. google: Web client ID, bo'lmasa Google tugmasi ko'rinmaydi
HB.FB = { key: 'AIzaSyCKQd4iGCZx_tBwiJeRdOGjsOAx_vuCCMQ', project: 'espanify', google: '842673607363-s7t08nmbhd45251dvp0a1n7feovri4ar.apps.googleusercontent.com', owner: 'Gb3djYZ4l1VfOstnUW4SA7BNomk1' };
// Tariflar (plans/): lock true bo'lsa bepul tarif cheklangan
HB.PL = { lock: true, bot: 'espanify_bot', api: 'https://espanify-eslatma.bigsardor.workers.dev/plan', ai: 'https://espanify-eslatma.bigsardor.workers.dev/ai' };
// Daraja qulfi (levels/): true bo'lsa darslar testdagi darajagacha ochiq, keyingisi daraja yakunlangach ochiladi
HB.LVLOCK = true;
