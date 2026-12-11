const IMG={co_trinidad:"assets/img/colombia/vasquez-trinidad-detalle.jpg",co_monja:"assets/img/colombia/lirio-de-bogota.jpg",co_santander:"assets/img/colombia/garcia-hevia-santander.jpg",orbis_inv:"assets/img/orbis_01_invitatio.jpg",orbis_sen:"assets/img/orbis_42_sensus.jpg",orbis_ani:"assets/img/orbis_43_anima.jpg",orbis_spe:"assets/img/orbis_79_specularia.jpg",orbis_lib:"assets/img/orbis_96_liber.jpg",orbis_lun:"assets/img/orbis_105_phases_lunae.jpg",c_bamiyan:"assets/img/c_bamiyan.jpg",c_malevich:"assets/img/c_malevich.jpg",c_abraham:"assets/img/c_abraham.jpg",c_sudario:"assets/img/c_sudario.jpg",nepomuceno:"assets/img/nepomuceno.jpg",nepolengua:"assets/img/nepolengua.jpg"};
const IMG_G={};if(typeof ORBIS!=="undefined"){for(const k in ORBIS.img){IMG[k]="assets/img/orbis/min/"+ORBIS.img[k].split("/").pop();/* miniaturas servidas desde el sitio (2026-12-08); la grande sigue en Hugging Face */IMG_G[k]=HF_BANCO+ORBIS.grande[k];}}
const P={
 /* cuerpo ominoso en el arte colombiano, de la Colonia a 2026 (2026-12-10) */
 co_trinidad:{"t": "obra", "n": "Símbolo de la Trinidad", "autor": "Gregorio Vásquez de Arce y Ceballos", "fecha": "siglo XVII", "gesto": "C", "gestoNota": "Se atacó una forma de la imagen por considerarla monstruosa, y el repinte la conservó debajo.", "fuente": "Óleo sobre tela. Museo Colonial, Bogotá. Historia del repinte: Reinoso Fonseca, capítulo “Símbolo de la Trinidad”, Universidad Internacional de Andalucía", "nota": "Un cuerpo con tres rostros. La Iglesia condenó esa forma y, a finales del siglo XVIII, los rostros laterales se cubrieron con pelo. Reaparecieron en la restauración de 1988.", "img": "co_trinidad", "cred": "Detalle. Gregorio Vásquez de Arce y Ceballos, Símbolo de la Trinidad, siglo XVII. Museo Colonial, Bogotá, vía Google Arts & Culture y Wikimedia Commons, dominio público", "alt": "Detalle de un busto con un rostro barbado de frente y otros dos rostros de perfil fundidos con él, sobre fondo dorado con un triángulo."},
 co_monja:{"t": "obra", "n": "El lirio de Bogotá", "autor": "Anónimo neogranadino", "fecha": "ca. 1730", "fuente": "Sor María Gertrudis Teresa de Santa Inés. Óleo sobre lienzo. Colección de Arte del Banco de la República, Bogotá (Guerrero et al., Nova et Vetera, 2020)", "nota": "Retrato de una monja muerta, coronada de flores para su velorio. La muerte se pinta como sueño y como boda.", "img": "co_monja", "cred": "Anónimo, Sor María Gertrudis Teresa de Santa Inés, “El lirio de Bogotá”, ca. 1730. Colección de Arte del Banco de la República, vía Universidad del Rosario. Obra en dominio público", "alt": "Monja muerta, acostada y con los ojos cerrados, con una corona alta de flores y más flores sobre el hábito; arriba, una cartela ovalada con texto."},
 co_santander:{"t": "obra", "n": "Muerte del general Santander", "autor": "Luis García Hevia", "fecha": "1841", "fuente": "Óleo sobre tela, 163,5 × 205 cm. Museo Nacional de Colombia, Bogotá, reg. 553", "nota": "El cuerpo del héroe, pálido y rodeado de testigos. La república hereda la escena del santo en su lecho de muerte.", "img": "co_santander", "cred": "Luis García Hevia, Muerte del general Santander, 1841. Museo Nacional de Colombia, vía Wikimedia Commons, dominio público", "alt": "Un hombre pálido agoniza en una cama de sábanas blancas, rodeado de hombres de traje oscuro y de un religioso que lo asiste."},
 co_arango:{"t": "obra", "n": "El tren de la muerte", "autor": "Débora Arango", "fecha": "ca. 1948", "fuente": "Acuarela sobre papel, 77 × 56 cm. Museo de Arte Moderno de Medellín, inv. 84", "nota": "Vagones cargados de cuerpos después del 9 de abril. Según el museo, la artista vio en Puerto Berrío cómo se llevaban a los presos amontonados en un tren."},
 co_obregon:{"t": "obra", "n": "Violencia", "autor": "Alejandro Obregón", "fecha": "1962", "fuente": "Óleo sobre tela, 155,5 × 187,5 cm. Colección de Arte del Banco de la República, Bogotá", "nota": "Una mujer embarazada y asesinada se confunde con la línea de las montañas. El paisaje es un cadáver."},
 co_caballero:{"t": "obra", "n": "Sin título", "autor": "Luis Caballero", "fecha": "1987", "fuente": "Litografía, 12,5 × 19,5 pulgadas. Colección del Banco Interamericano de Desarrollo, Washington", "nota": "Dos cuerpos enredados. No se sabe si es abrazo o agonía, ni si el que yace está vencido o agotado."},
 co_echavarria:{"t": "obra", "n": "Corte de florero", "autor": "Juan Manuel Echavarría", "fecha": "1997", "fuente": "Serie de 32 fotografías. En la imagen, Anthurium Mutilatum, 50 × 40 cm, colección del artista (post, MoMA, 2019)", "nota": "Parecen láminas de botánica y son huesos humanos. El título nombra una mutilación practicada en la Violencia."},
 co_diettes:{"t": "obra", "n": "Sudarios", "autor": "Erika Diettes", "fecha": "2011", "fuente": "Serie de 20 fotografías impresas sobre seda, 2,28 × 1,34 m cada una", "nota": "Mujeres de Antioquia retratadas mientras narran el asesinato de sus seres queridos, que tuvieron que presenciar. La artista ha colgado las sedas en iglesias."},
 co_leguizamo:{"t": "obra", "n": "Inquieta", "autor": "María Leguízamo", "fecha": "2026", "fuente": "Cápsulas de vidrio soplado con mezcla de sangres donadas. Exposición Cicatriz, curaduría de Juliana Steiner Fraser, Cámara de Comercio de Bogotá, sede Chapinero, 3 de julio a 22 de agosto de 2026", "nota": "Sangre donada por varias personas, mezclada hasta que ya no se sabe de quién es. La artista la piensa como una reliquia colectiva."},
 co_tapadas:{"t": "proyecto", "n": "Tapadas", "autor": "Leonel Castañeda Galeano", "fecha": "2026", "fuente": "Exposición en Espacio El Dorado, Bogotá, presentada por Sala Secuencia, 2026 (Bonart, 26 de septiembre de 2026). Incluye obras de años anteriores", "nota": "Figuras cubiertas que apenas dejan ver un ojo. Parte de las tapadas limeñas del virreinato: quien se oculta también mira."},
 cuerpo:{t:"termino",n:"Cuerpo",ref:"Centro del mapa 1",nota:"El cuerpo como lugar donde se cruzan el saber, el miedo y la imagen."},
 ominoso:{t:"termino",n:"Ominoso",ref:"Sigmund Freud, Das Unheimliche, 1919",nota:"Lo familiar que se vuelve extraño. Es la traducción de Unheimliche en la edición de Amorrortu (José L. Etcheverry); otras traducciones dicen “lo siniestro”."},
 monstruoso:{t:"termino",n:"Monstruoso",ref:"Umberto Eco, Historia de la fealdad, 2007",nota:"El cuerpo fuera de la norma: prodigio, advertencia, espectáculo."},
 abyecto:{t:"termino",n:"Abyecto",ref:"Julia Kristeva, Poderes de la perversión, 1980",nota:"Lo que el cuerpo expulsa y aun así lo constituye."},
 grotesco:{t:"termino",n:"Grotesco",ref:"Mijaíl Bajtín, La cultura popular en la Edad Media y en el Renacimiento",nota:"El cuerpo abierto, en mezcla y transformación."},
 mn5:{t:"obra",n:"Panel 5",autor:"Aby Warburg",fecha:"1929",fuente:"Atlas Mnemosyne, ed. Akal, 2010, pp. 39-40",nota:"“Magna Mater, ménade, Orfeo y Penteo”. Madre raptada, madre exterminadora, mujer furiosa. Lamentación por los muertos. Asida por la cabeza.",img:"mn5",cred:"Fotografía del panel (Warburg Institute) reproducida en la edición de Akal. Solo uso privado en este prototipo."},
 mn6:{t:"obra",n:"Panel 6",autor:"Aby Warburg",fecha:"1929",fuente:"Atlas Mnemosyne, ed. Akal, 2010, pp. 41-42",nota:"“Sacrificio y muerte del sacerdote”. Rapto de Proserpina, sacrificio de Políxena, muerte de Laocoonte. Conclamatio: el grito colectivo ante el muerto.",img:"mn6",cred:"Fotografía del panel (Warburg Institute) reproducida en la edición de Akal. Solo uso privado en este prototipo."},
 mn7:{t:"obra",n:"Panel 7",autor:"Aby Warburg",fecha:"1929",fuente:"Atlas Mnemosyne, ed. Akal, 2010, pp. 43-44",nota:"“Triunfo romano”. Arco de triunfo, Niké, el emperador como dios. Alzamiento sobre un escudo. Jinetes arrolladores. Asido por la cabeza.",img:"mn7",cred:"Fotografía del panel (Warburg Institute) reproducida en la edición de Akal. Solo uso privado en este prototipo."},
 mn40:{t:"obra",n:"Panel 40",autor:"Aby Warburg",fecha:"1929",fuente:"Atlas Mnemosyne, ed. Akal, 2010, pp. 87-88",nota:"“Irrupción del temperamento antiguo”. Matanza de los inocentes: ¿madre enfurecida? Warburg anota un exceso de fórmulas páticas.",img:"mn40",cred:"Fotografía del panel (Warburg Institute) reproducida en la edición de Akal. Solo uso privado en este prototipo."},
 mn41:{t:"obra",n:"Panel 41",autor:"Aby Warburg",fecha:"1929",fuente:"Atlas Mnemosyne, ed. Akal, 2010, pp. 89-90",nota:"“Pathos de la destrucción”. Sacrificio. La ninfa como bruja. Liberación de la expresión. Medea, muerte de Orfeo.",img:"mn41",cred:"Fotografía del panel (Warburg Institute) reproducida en la edición de Akal. Solo uso privado en este prototipo."},
 mn41a:{t:"obra",n:"Panel 41a",autor:"Aby Warburg",fecha:"1929",fuente:"Atlas Mnemosyne, ed. Akal, 2010, pp. 91-92",nota:"“Expresión del sufrimiento”. Muerte del sacerdote: Laocoonte, en códices, platos y esculturas del Renacimiento.",img:"mn41a",cred:"Fotografía del panel (Warburg Institute) reproducida en la edición de Akal. Solo uso privado en este prototipo."},
 mn42:{t:"obra",n:"Panel 42",autor:"Aby Warburg",fecha:"1929",fuente:"Atlas Mnemosyne, ed. Akal, 2010, pp. 93-94",nota:"“El sufrimiento en inversión energética”. Penteo, la ménade en la cruz. Lamentación fúnebre burguesa y heroizada. Muerte del Redentor. Sepultura.",img:"mn42",cred:"Fotografía del panel (Warburg Institute) reproducida en la edición de Akal. Solo uso privado en este prototipo."},
 mn46:{t:"obra",n:"Panel 46",autor:"Aby Warburg",fecha:"1929",fuente:"Atlas Mnemosyne, ed. Akal, 2010, pp. 101-102",nota:"“Ninfa”. La “Eilbringitte” en el círculo de Tornabuoni: la muchacha que entra corriendo. Domesticación.",img:"mn46",cred:"Fotografía del panel (Warburg Institute) reproducida en la edición de Akal. Solo uso privado en este prototipo."},
 mn47:{t:"obra",n:"Panel 47",autor:"Aby Warburg",fecha:"1929",fuente:"Atlas Mnemosyne, ed. Akal, 2010, pp. 103-104",nota:"“La ninfa, ángel custodio y cazadora de cabezas”. Transporte de la cabeza: Judit y Salomé. Tobías y el ángel como protección del niño.",img:"mn47",cred:"Fotografía del panel (Warburg Institute) reproducida en la edición de Akal. Solo uso privado en este prototipo."},
 mn57:{t:"obra",n:"Panel 57",autor:"Aby Warburg",fecha:"1929",fuente:"Atlas Mnemosyne, ed. Akal, 2010, pp. 121-122",nota:"“Fórmula pática de Durero”. Durero copia a Mantegna: Orfeo, Hércules, rapto de mujeres. Jinetes del Apocalipsis. Triunfo.",img:"mn57",cred:"Fotografía del panel (Warburg Institute) reproducida en la edición de Akal. Solo uso privado en este prototipo."},
 mn77:{t:"obra",n:"Panel 77",autor:"Aby Warburg",fecha:"1929",fuente:"Atlas Mnemosyne, ed. Akal, 2010, pp. 145-146",nota:"“Medea, publicidad y apoteosis inversa”. Delacroix, sellos, carteles. El monumento a Hindenburg como apoteosis inversa. Niké en la publicidad.",img:"mn77",cred:"Fotografía del panel (Warburg Institute) reproducida en la edición de Akal. Solo uso privado en este prototipo."},
 mn78:{t:"obra",n:"Panel 78",autor:"Aby Warburg",fecha:"1929",fuente:"Atlas Mnemosyne, ed. Akal, 2010, pp. 147-148",nota:"“Iglesia y Estado”. Pactos de Letrán, 11 de febrero de 1929: Mussolini y Pío XI. El poder religioso renuncia al poder secular.",img:"mn78",cred:"Fotografía del panel (Warburg Institute) reproducida en la edición de Akal. Solo uso privado en este prototipo."},
 mn79:{gesto:"B",gestoNota:"La hostia es imagen de lo que no se ve.",t:"obra",n:"Panel 79",autor:"Aby Warburg",fecha:"1929",fuente:"Atlas Mnemosyne, ed. Akal, 2010, pp. 149-150",nota:"“Misa. Comer a Dios”. Bolsena, Botticelli, la hostia sangrante, la transustanciación. Criminales italianos recibiendo la extremaunción.",img:"mn79",cred:"Fotografía del panel (Warburg Institute) reproducida en la edición de Akal. Solo uso privado en este prototipo."},
 sudario:{img:"c_sudario",cred:"Imagen de referencia: la Sábana Santa en el negativo de Secondo Pia, 1898 (no es el fotograma del incendio de 1997). Wikimedia Commons, dominio público",t:"obra",gesto:"D",gestoNota:"Parece un ataque y es un rescate. Latour lo pone como el iconoclash típico.",n:"Bomberos rompen la vitrina del Sudario",autor:"Fotograma de video",fecha:"1997",fuente:"Incendio de la catedral de Turín (Latour, 2002, p. 14)",nota:"Hombres con hachas golpean el vidrio blindado que protege el Sudario. No son vándalos: lo salvan del fuego."},
 pieta:{libre:1,t:"obra",gesto:"A",gestoNota:"Quien la decapitó creyó romper un ídolo; rompió una imagen que ya mostraba un cuerpo roto.",n:"Piedad decapitada",autor:"Anónimo",fecha:"siglo XV",fuente:"Musée Anne de Beaujeu, Moulins (Latour, 2002, p. 31)",nota:"A la Virgen le cortaron la cabeza y a Cristo le rompieron las piernas. Un ángel intacto sostiene la cabeza del muerto."},
 bamiyan:{img:"c_bamiyan",cred:"El Buda mayor de Bamiyán en 1963 y en 2008, tras la destrucción. UNESCO/A. Lezine y otros, Wikimedia Commons, CC BY-SA 3.0",t:"obra",gesto:"A",gestoNota:"“Son solo piedras”, dijo el mulá Omar. Si eran nada, ¿por qué destruirlos? Podría ser C.",n:"Destrucción de los Budas de Bamiyán",autor:"Talibanes",fecha:"2001",fuente:"Afganistán (Latour, 2002, p. 20)",nota:"Las estatuas del siglo VI dinamitadas en marzo de 2001. La reacción mundial mostró que las imágenes religiosas siguen despertando pasiones."},
 nonaora:{t:"obra",gesto:"E",gestoNota:"¿Irreverencia, provocación barata o imagen respetuosa del papa que sufre como Cristo? Latour deja las tres abiertas.",n:"La Nona Ora",autor:"Maurizio Cattelan",fecha:"1999",fuente:"Resina, pelo natural, piedra, alfombra",nota:"Juan Pablo II derribado por un meteorito."},
 malevich:{img:"c_malevich",cred:"Kazimir Malévich, Cuadrado negro, 1915, Galería Tretiakov. Wikimedia Commons, dominio público",t:"obra",gesto:"B",gestoNota:"Rompe la pintura representativa para abrir paso a otras imágenes.",n:"Cuadrado negro",autor:"Kazimir Malévich",fecha:"1915",fuente:"Óleo sobre lienzo, Galería Tretiakov",nota:"Latour lo pone entre los ejemplos de quienes rompen imágenes para que el flujo siga."},
 abraham:{img:"c_abraham",cred:"Abraham rompe los ídolos, ilustración de Sol Aronson. Wikimedia Commons, dominio público",t:"obra",gesto:"B",gestoNota:"¿El hijo avergüenza al padre por adorar ídolos, o el padre al hijo por no entender lo que hacen? Nadie lo sabe.",n:"Abraham y la tienda de ídolos de Téraj",autor:"Génesis Rabá 38:13 (sección Noaj)",fecha:"tradición rabínica",fuente:"Relato citado por Latour como origen de la exposición",nota:"El niño Abraham rompe los ídolos que vende su padre y deja el palo en manos del más grande."},
 cascada:{t:"termino",n:"Cascada de imágenes",ref:"Latour, 2002",nota:"Una imagen cuenta porque lleva a otra. Lo contrario es congelar: sacar una imagen del flujo. “No congelarás ninguna imagen”."},
 factiche:{t:"termino",n:"Factiche",ref:"Latour, 1996",nota:"Hecho y fetiche a la vez: algo fabricado que no está del todo bajo el control de quien lo hace."},
 pathos:{t:"termino",n:"Pathosformel",ref:"Aby Warburg",nota:"Fórmulas de gesto que reaparecen de una época a otra."},
 archivo:{t:"termino",n:"Archivo",ref:"Jacques Derrida, Mal de archivo, 1995",nota:"El archivo guarda y a la vez excluye: conserva lo que selecciona."},
 ausencia:{t:"termino",n:"Ausencia",ref:"Término del atlas",nota:"Lo que la imagen muestra por su falta."},
 montaje:{t:"termino",n:"Montaje",ref:"Walter Benjamin, Libro de los pasajes",nota:"Juntar fragmentos para que el sentido salte entre ellos."},
 iconoclashT:{t:"termino",n:"Iconoclash",ref:"Bruno Latour, 2002",nota:"Cuando no se sabe si un gesto sobre la imagen la destruye o la crea."},
 iconoclasia:{t:"termino",n:"Iconoclasia",ref:"Término histórico",nota:"La destrucción deliberada de imágenes por razones religiosas o políticas."},
 kelley:{t:"proyecto",n:"The Uncanny",autor:"Mike Kelley (curador)",fecha:"1993 · 2004",fuente:"Exposición: Sonsbeek 93, Arnhem; versión ampliada en Tate Liverpool",nota:"Un artista arma una exposición a partir del ensayo de Freud: muñecos, figuras de cera, cuerpos de utilería."},
 bellmer:{ver:"https://www.moma.org/collection/works/92609",museo:"el MoMA",der:"Hans Bellmer / ADAGP, París",t:"obra",n:"La Poupée",autor:"Hans Bellmer",fecha:"1934-1936",fuente:"Fotografías de una muñeca articulada. Ejemplares en el MoMA, Nueva York, y el Centre Pompidou, París. © ADAGP, París",nota:"El cuerpo desarmado y vuelto a montar."},
 "bellmer-art":{t:"obra",frag:"bellmer",n:"Fragmento: la articulación",autor:"Bellmer (detalle)",fecha:"1933-1935",fuente:"Recorte de la pieza madre",nota:"La rótula esférica como unidad mínima del cuerpo montado."},
 sherman:{t:"obra",n:"Sex Pictures",autor:"Cindy Sherman",fecha:"1992",fuente:"Serie fotográfica",nota:"Maniquíes y prótesis médicas en lugar del cuerpo de la artista."},
 mueck:{t:"obra",n:"Dead Dad",autor:"Ron Mueck",fecha:"1996-1997",fuente:"Escultura hiperrealista",nota:"El padre muerto, exacto en cada detalle y a escala reducida."},
 salcedo:{ver:"https://www.moma.org/collection/works/134303",museo:"el MoMA",t:"obra",n:"Atrabiliarios",autor:"Doris Salcedo",fecha:"1992-2004",fuente:"Instalación en varias versiones; una (1992-1993) en el MoMA, Nueva York, n.º 84.2010. © Doris Salcedo",nota:"Zapatos de personas desaparecidas tras una membrana de piel animal."},
 munoz:{gesto:"B",gestoNota:"La imagen aparece y desaparece; no deja que se congele.",t:"obra",n:"Aliento",autor:"Óscar Muñoz",fecha:"1995",fuente:"Espejos metálicos con retratos serigrafiados en grasa. © Óscar Muñoz",nota:"El rostro de un muerto aparece solo cuando el espectador echa su aliento."},
 "munoz-rostro":{t:"obra",frag:"munoz",n:"Fragmento: el rostro empañado",autor:"Muñoz (detalle)",fecha:"1995",fuente:"Recorte de la pieza madre",nota:"El instante en que el retrato aparece y empieza a borrarse."},
 abjectart:{t:"proyecto",n:"Abject Art",autor:"Whitney Museum (exposición colectiva)",fecha:"1993",fuente:"Abject Art: Repulsion and Desire in American Art",nota:"Una exposición que lleva la categoría de Kristeva al arte contemporáneo."},
 kiki:{t:"obra",n:"Tale",autor:"Kiki Smith",fecha:"1992",fuente:"Escultura",nota:"Un cuerpo que gatea y arrastra una cola de excremento."},
 margolles:{t:"obra",n:"Vaporización",autor:"Teresa Margolles",fecha:"2001",fuente:"Instalación",nota:"Una sala llena de vapor de agua usada en la morgue."},
 piccinini:{t:"obra",n:"The Young Family",autor:"Patricia Piccinini",fecha:"2002",fuente:"Escultura",nota:"Una criatura híbrida amamanta a sus crías. Ternura y extrañeza al mismo tiempo."},
 bourgeois:{t:"obra",n:"The Destruction of the Father",autor:"Louise Bourgeois",fecha:"1974",fuente:"Instalación",nota:"Una mesa de comida y formas orgánicas: la familia que devora al padre."},
 atlasdh:{ver:"https://recursos.museoreinasofia.es/descargas/Documento/2010-004-dossier-es.pdf",museo:"el dossier del Museo Reina Sofía",t:"proyecto",n:"Atlas ¿Cómo llevar el mundo a cuestas?",autor:"Georges Didi-Huberman (curador)",fecha:"2010-2011",fuente:"Exposición, Museo Reina Sofía, Madrid (2010-2011); luego en el ZKM de Karlsruhe y la Sammlung Falckenberg de Hamburgo (2011)",nota:"El atlas de Warburg como forma de exposición y de pensamiento. Reúne el Bilderatlas con artistas que montan imágenes en tablas o paneles, entre ellos el Atlas de Gerhard Richter."},
 iconoclash:{t:"proyecto",n:"Iconoclash (exposición)",autor:"Bruno Latour y Peter Weibel (curadores)",fecha:"2002",fuente:"Exposición, ZKM Karlsruhe",nota:"Imágenes en las que no se sabe si el gesto destruye o crea."},
 richter:{ver:"https://www.gerhard-richter.com/en/art/atlas",museo:"el sitio de Gerhard Richter",der:"Gerhard Richter",t:"obra",n:"Atlas",autor:"Gerhard Richter",fecha:"1962-",fuente:"Más de 800 paneles con fotografías de prensa y de álbum, recortes y bocetos. Städtische Galerie im Lenbachhaus, Múnich. Expuesto en “Atlas ¿Cómo llevar el mundo a cuestas?” (Didi-Huberman, Museo Reina Sofía, 2010-2011). © Gerhard Richter",nota:"Richter lo empezó en 1962 y lo sigue ampliando: un archivo de las imágenes de las que salen sus pinturas, ordenado en paneles sin una regla única. Es el caso más claro de un atlas que se sigue armando, como este."},
 atlasgroup:{t:"proyecto",n:"The Atlas Group",autor:"Walid Raad",fecha:"1989-2004",fuente:"Proyecto de archivo",nota:"Un archivo sobre las guerras del Líbano que mezcla documento y ficción."},
 renno:{gesto:"A",gestoNota:"Quita la fotografía y deja su descripción. ¿O es B, porque obliga a imaginarla?",t:"obra",n:"Arquivo Universal",autor:"Rosângela Rennó",fecha:"1992-",fuente:"Textos de prensa",nota:"Descripciones de fotografías tomadas de la prensa, sin las fotografías."},
 fx:{t:"proyecto",n:"Archivo F.X.",autor:"Pedro G. Romero",fecha:"1999-",fuente:"Archivo en línea · fxysudoble.org",nota:"Imágenes de la iconoclasia política anticlerical en España (1845-1945), ordenadas por un tesauro."},
 orbis:{libre:1,img:"orbis_inv",cred:"Comenio, Orbis Sensualium Pictus, trad. de Charles Hoole, Londres, 1659. Facsímil de Scolar Press (1970), digitalizado por Internet Archive. Dominio público.",t:"obra",n:"Orbis Sensualium Pictus",autor:"Jan Amos Comenio",fecha:"1658",fuente:"Libro ilustrado, Núremberg, 1658; edición latín-inglés de Charles Hoole, Londres, 1659. Dominio público",nota:"El primer libro de imágenes para enseñar: cada grabado numera las cosas y el texto las nombra. Un atlas del mundo sensible, ordenado para que la mirada aprenda.",ver:"https://archive.org/details/johamoscomeniior00come",museo:"Internet Archive"},
 mirada:{t:"termino",n:"Mirada",ref:"Comenio; Warburg; Didi-Huberman",nota:"Aprender a ver. La imagen como puerta del conocimiento y como dispositivo que ordena lo que se mira."},
 "orbis-invitatio":{t:"obra",frag:"orbis",n:"I. Invitatio: el maestro y el niño",autor:"Comenio (texto) · grabado anónimo",fecha:"1658",fuente:"Orbis Sensualium Pictus",nota:"“Ven, niño, aprende a ser sabio”. El libro empieza con dos figuras que miran el mundo juntas.",img:"orbis_inv",cred:"Comenio, Orbis Sensualium Pictus, trad. de Charles Hoole, Londres, 1659. Facsímil de Scolar Press (1970), digitalizado por Internet Archive. Dominio público."},
 "orbis-sensus":{t:"obra",frag:"orbis",n:"XLII. Los sentidos externos e internos",autor:"Comenio (texto) · grabado anónimo",fecha:"1658",fuente:"Orbis Sensualium Pictus",nota:"Ojo, oído, nariz, lengua y mano numerados alrededor de una cabeza con el cerebro a la vista.",img:"orbis_sen",cred:"Comenio, Orbis Sensualium Pictus, trad. de Charles Hoole, Londres, 1659. Facsímil de Scolar Press (1970), digitalizado por Internet Archive. Dominio público."},
 "orbis-anima":{t:"obra",frag:"orbis",n:"XLIII. El alma del hombre",autor:"Comenio (texto) · grabado anónimo",fecha:"1658",fuente:"Orbis Sensualium Pictus",nota:"El alma dibujada como un cuerpo de puntos sobre una tela: lo invisible enseñado con una imagen.",img:"orbis_ani",cred:"Comenio, Orbis Sensualium Pictus, trad. de Charles Hoole, Londres, 1659. Facsímil de Scolar Press (1970), digitalizado por Internet Archive. Dominio público."},
 "orbis-specularia":{t:"obra",frag:"orbis",n:"LXXIX. Espejos y lentes",autor:"Comenio (texto) · grabado anónimo",fecha:"1658",fuente:"Orbis Sensualium Pictus",nota:"Lentes, espejos y una cámara: la mirada se fabrica con instrumentos.",img:"orbis_spe",cred:"Comenio, Orbis Sensualium Pictus, trad. de Charles Hoole, Londres, 1659. Facsímil de Scolar Press (1970), digitalizado por Internet Archive. Dominio público."},
 "orbis-liber":{t:"obra",frag:"orbis",n:"XCVI. El libro",autor:"Comenio (texto) · grabado anónimo",fecha:"1658",fuente:"Orbis Sensualium Pictus",nota:"El libro abierto sobre un atril, con sus partes numeradas como un grabado.",img:"orbis_lib",cred:"Comenio, Orbis Sensualium Pictus, trad. de Charles Hoole, Londres, 1659. Facsímil de Scolar Press (1970), digitalizado por Internet Archive. Dominio público."},
 "orbis-luna":{t:"obra",frag:"orbis",n:"CV. Las fases de la luna",autor:"Comenio (texto) · grabado anónimo",fecha:"1658",fuente:"Orbis Sensualium Pictus",nota:"Ocho lunas en un círculo: el tiempo convertido en diagrama.",img:"orbis_lun",cred:"Comenio, Orbis Sensualium Pictus, trad. de Charles Hoole, Londres, 1659. Facsímil de Scolar Press (1970), digitalizado por Internet Archive. Dominio público."},
 warburgM:{img:"mn5",cred:"Imagen de referencia: Panel 5 del Bilderatlas, ed. Akal 2010",gesto:"B",gestoNota:"Ninguna imagen se queda sola: el atlas mueve de una a otra.",t:"proyecto",n:"Bilderatlas Mnemosyne",autor:"Aby Warburg",fecha:"1924-1929",fuente:"Paneles de tela negra con fotografías; inconcluso a su muerte",nota:"Warburg fotografiaba cada montaje de imágenes sobre tela negra; cada foto era una lámina, y el montaje podía rehacerse sin fin. “Dios anida en el detalle”."},
 ninfa:{t:"obra",frag:"warburgM",img:"mn46",n:"Fragmento: panel 46, la Ninfa",autor:"Aby Warburg",fecha:"1928-1929",fuente:"Panel del Bilderatlas (27 imágenes)",nota:"La figura femenina en movimiento. Para Agamben, ninguna de sus imágenes es el original ni una simple copia."},
 espectro:{t:"termino",n:"Espectro",ref:"Jacques Derrida, Espectros de Marx, 1993; Didi-Huberman, La imagen superviviente, 2002",nota:"La imagen vuelve como un fantasma: sobrevive a su soporte y regresa a destiempo. Derrida llama hantología al estudio de lo que asedia; en francés suena casi igual que ontologie."},
 vcontagions:{t:"proyecto",n:"Visual Contagions · Fantasmas",autor:"Béatrice Joyeux-Prunel y equipo, Universidad de Ginebra",fecha:"2022",fuente:"Exposición en línea con el Jeu de Paume, sección VII “Ghosts”",nota:"Rastrea imágenes que circulan en revistas cuando el original ya no está. Cada grupo de imágenes parecidas es, para ellos, el regreso de un fantasma; también el atlas de Warburg."},
 nachleben:{t:"termino",n:"Nachleben",ref:"Aby Warburg; Didi-Huberman, La imagen superviviente, 2002",nota:"Pervivencia: las formas del pasado regresan transformadas, a destiempo."},
 silencio:{t:"termino",n:"Silencio",ref:"Walter Benjamin, El origen del Trauerspiel alemán, 1928",nota:"En el barroco, el silencio es virtud y duelo; en la violencia, es imposición."},
 lengua:{t:"termino",n:"Lengua cercenada",ref:"Urueña Calderón, 2015",nota:"Pathosformel de la relación entre violencia y silencio: el órgano del habla transfigurado."},
 corbata:{gesto:"C",gestoNota:"Mutilar lo que el adversario considera suyo: el cuerpo como mensaje.",t:"termino",n:"Corte de corbata",ref:"Guzmán, Fals Borda y Umaña; Uribe, 2004",nota:"Práctica de mutilación de la Violencia bipartidista (años cincuenta), convertida en emblema de esa época."},
 nepomuceno:{gesto:"B",gestoNota:"La reliquia remite a otra cosa: al secreto guardado.",t:"obra",n:"San Juan Nepomuceno",autor:"Anónimo neogranadino",fecha:"siglo XVIII",fuente:"Referencia iconográfica: escultura colonial del Museo de Arte Colonial, Bogotá (Borja y Restrepo, 2010). La fotografía corresponde al retablo de la Catedral Primada de Bogotá.",nota:"El santo que guardó el secreto de confesión. Su lengua es emblema de la virtud del silencio.",img:"nepomuceno",cred:"Imagen de referencia: capilla de San Juan Nepomuceno, Catedral Primada de Bogotá. SajoR, 2022, Wikimedia Commons, CC BY-SA 4.0."},
 "nepo-lengua":{t:"obra",frag:"nepomuceno",n:"Fragmento: la lengua del santo",autor:"Anónimo neogranadino (detalle del retablo)",fecha:"siglo XVIII",fuente:"Recorte de la fotografía de referencia de la Catedral Primada de Bogotá; motivo estudiado en el Museo de Arte Colonial (Restrepo, 2006).",nota:"La lengua conservada como reliquia: el silencio guardado.",img:"nepolengua",cred:"Recorte de la foto de SajoR (Wikimedia Commons, CC BY-SA 4.0)."},
 violencia:{t:"proyecto",n:"La violencia en Colombia",autor:"Guzmán, Fals Borda y Umaña",fecha:"1962",fuente:"Estudio con archivo fotográfico (reed. 2005)",nota:"Describe los cortes de la Violencia. Tiene fotografías del corte de franela, no del de corbata."},
 sintoma:{t:"obra",n:"Síntoma",autor:"Rosemberg Sandoval",fecha:"1984",fuente:"Performance, Guayaquil",nota:"Escribe sobre el muro palabras como desaparición o muerte, usando como instrumento una lengua humana."},
 caudillo:{gesto:"E",gestoNota:"Irreverencia frente a la víctima y frente al verdugo. También podría leerse como C.",t:"obra",n:"Caudillo con lengua",autor:"Rosemberg Sandoval",fecha:"2000-2007",fuente:"Performance en una morgue; foto y video",nota:"El artista, vestido de negro, alude directamente al corte de corbata."},
 cerca:{t:"obra",n:"La cerca",autor:"Rubén Mendoza",fecha:"2004",fuente:"Cortometraje",nota:"El motivo reaparece en el cine colombiano.",img:"cerca",cred:"Fotograma de vimeo.com/39985046. Derechos del autor: solo uso privado en este prototipo."},
 hannibal:{gesto:"D",gestoNota:"La serie no busca profanar; la profanación ocurre por descuido.",t:"obra",n:"Hannibal",autor:"Serie de televisión",fecha:"2013",fuente:"Fotograma",nota:"El corte, sin su historia, vuelto espectáculo de una serie estadounidense."},
 espectaculo:{gesto:"D",gestoNota:"Quien se disfraza no quiere destruir nada, y sin embargo vacía la imagen de su historia.",t:"obra",n:"Maquillaje y tatuaje del corte",autor:"Anónimo",fecha:"s. f. (década de 2010)",fuente:"Imágenes en internet",nota:"El corte como disfraz o tatuaje: la imagen circula sin su referente."},
 uruena:{t:"proyecto",n:"El montaje en Warburg y Benjamin",autor:"Juan Felipe Urueña Calderón",fecha:"2015",fuente:"Tesis de maestría, Universidad del Rosario (dir. Adolfo Chaparro Amaya)",nota:"Arma el montaje de la lengua cercenada con los métodos de Warburg y Benjamin."},
 abyecta:{t:"proyecto",n:"Anatomía abyecta",autor:"Curaduría de Elver Chaparro",fecha:"por completar",fuente:"Archivo propio",nota:"Curaduría y exposición.",propio:true},
 manos:{t:"obra",n:"Ensamblaje",autor:"Proceso con estudiantes",fecha:"por completar",fuente:"Archivo propio",nota:"Manos que arman un cuerpo con objetos encontrados.",propio:true}
};
if(typeof ORBIS!=="undefined")Object.assign(P,ORBIS.p);
if(typeof ICZ!=="undefined"){Object.assign(P,ICZ.p);if(ICZ.img)Object.assign(IMG,ICZ.img);for(const k in (ICZ.extra||{}))if(P[k])Object.assign(P[k],ICZ.extra[k]);
  /* imágenes tomadas del catálogo Iconoclash (ZKM/MIT Press, 2002) como cita académica: 480 px como máximo, con página y crédito. Para retirar una, borrar su línea en iconoclash-catalogo.js (2026-12-10) */
  if(typeof ICZCAT!=="undefined")for(const k in ICZCAT){const d=P[k],c=ICZCAT[k];if(!d||d.img)continue;const key="cat_"+k;IMG[key]=c.src;Object.assign(d,{img:key,cita:!/^(Dominio|CC)/.test(c.lic||""),cred:c.cred,alt:c.alt||d.alt,lic:c.lic||(c.libre?"Dominio público · reproducción del catálogo Iconoclash":"Cita académica · © "+(c.der||"titulares de la obra")),ver:c.ver||"https://archive.org/details/iconoclash0000unse",museo:c.museo||"el catálogo Iconoclash (Internet Archive)"});}
  /* obras con derechos sin imagen: quedan como ficha de referencia, “pendiente de permiso”, hasta que lleguen las autorizaciones (2026-12-10) */
  for(const k in ICZ.p){const d=P[k];if(d.t==="obra"&&!d.img)d.pend=true;}}
/* ejemplo guiado de Panofsky (tablero Iconografía e iconología) */
IMG.prudencia="assets/img/panofsky/prudencia-obra.jpg";
IMG.tiz_autorretrato="assets/img/panofsky/tiziano-autorretrato-prado.jpg";
IMG.tiz_misericordia="assets/img/panofsky/tiziano-mater-misericordiae.jpg";
IMG.courbet_encuentro="assets/img/panofsky/courbet-encuentro.jpg";
IMG.leonardo_cena="assets/img/panofsky/leonardo-ultima-cena.jpg";
IMG.weyden_magos="assets/img/panofsky/weyden-magos-ala.jpg";
IMG.maffei_judit="assets/img/panofsky/maffei-judit.jpg";
IMG.johannes_hamburgo="assets/img/panofsky/johannesschussel-hamburgo.jpg";
IMG.oton3_naim="assets/img/panofsky/oton3-naim.jpg";
IMG.prudenza_va="assets/img/panofsky/prudenza-relieve-va.jpg";
IMG.collaert_sol="assets/img/panofsky/collaert-sol.jpg";
IMG.quellinus_friso="assets/img/panofsky/quellinus-friso-tricipitium.jpg";
P.tiz_autorretrato={t:"obra",n:"Autorretrato",autor:"Tiziano",fecha:"c. 1562",fuente:"Óleo sobre lienzo. Museo Nacional del Prado, Madrid. Panofsky (1979), cap. 4, fig. 44: el mismo perfil del anciano de la Alegoría de la Prudencia.",nota:"Prueba visual de la lectura iconológica: el pasado de la Alegoría tiene el rostro del propio Tiziano.",img:"tiz_autorretrato",libre:true,analisis:"prudencia",ver:"https://commons.wikimedia.org/wiki/File%3ATitian_-_Self-portrait_%28Museo_del_Prado%29.jpg",museo:"Wikimedia Commons",lic:"Dominio público · Museo del Prado, vía Wikimedia Commons",cred:"Dominio público: reproducción fotográfica fiel de una obra antigua (criterio PD-Art de Wikimedia Commons). Foto: Museo Nacional del Prado, vía Wikimedia Commons."};
P.tiz_misericordia={t:"obra",n:"Mater Misericordiae",autor:"Tiziano y taller",fecha:"c. 1573",fuente:"Óleo sobre lienzo. Galleria Palatina, Palazzo Pitti, Florencia. Panofsky (1979), cap. 4, fig. 45: junto al maestro aparece el mismo hombre del centro de la Alegoría, que Panofsky identifica con su hijo Orazio.",nota:"Segunda prueba de la lectura iconológica de la Alegoría de la Prudencia.",img:"tiz_misericordia",libre:true,analisis:"prudencia",ver:"https://commons.wikimedia.org/wiki/File%3ATiziano_Vecellio_e_aiuti_-_Madonna_della_Misericordia_-_484_-_Galleria_Palatina.jpg",museo:"Wikimedia Commons",lic:"Dominio público · vía Wikimedia Commons",cred:"Dominio público: reproducción fotográfica fiel de una obra antigua (criterio PD-Art de Wikimedia Commons). Archivo de Wikimedia Commons (fuente indicada allí: meisterdrucke.it)."};
P.courbet_encuentro={t:"obra",n:"El encuentro (Bonjour Monsieur Courbet)",autor:"Gustave Courbet",fecha:"1854",fuente:"Óleo sobre lienzo. Musée Fabre, Montpellier, 868.1.23. Ilustra el ejemplo del saludo con que Panofsky abre el cap. 1 de El significado en las artes visuales; la elección del cuadro es del Atlas, no del libro.",nota:"Ejemplo del libro analizado en los tres niveles de Panofsky: quitarse el sombrero como hecho, como saludo y como síntoma.",img:"courbet_encuentro",libre:true,analisis:"saludo",ver:"https://commons.wikimedia.org/wiki/File:Courbet_-_La_Rencontre_ou_Bonjour_M.Courbet,_1854,_868.1.23.jpg",museo:"Wikimedia Commons",lic:"Dominio público · Musée Fabre, Montpellier, vía Wikimedia Commons",cred:"Imagen en dominio público (pintura de 1854), procedente del Musée Fabre, Montpellier, vía Wikimedia Commons."};
P.leonardo_cena={t:"obra",n:"La Última Cena",autor:"Leonardo da Vinci",fecha:"c. 1495-1498",fuente:"Pintura mural (temple y óleo sobre yeso). Refectorio de Santa Maria delle Grazie, Milán. Panofsky (1979), cap. 1, pp. 49-50 y 54.",nota:"Ejemplo del libro analizado en los tres niveles de Panofsky: trece hombres a la mesa, la Última Cena y la pregunta por el Alto Renacimiento.",img:"leonardo_cena",libre:true,analisis:"ultima-cena",ver:"https://commons.wikimedia.org/wiki/File:Leonardo_da_Vinci_-_The_Last_Supper_high_res.jpg",museo:"Wikimedia Commons",lic:"Dominio público · vía Wikimedia Commons",cred:"Imagen en dominio público: reproducción fiel de una pintura del siglo XV (criterio PD-Art de Wikimedia Commons)."};
P.weyden_magos={t:"obra",n:"La visión de los Reyes Magos (tríptico Bladelin)",autor:"Rogier van der Weyden",fecha:"c. 1445-1450",fuente:"Ala derecha del tríptico Bladelin (retablo de Middelburg), óleo sobre tabla. Gemäldegalerie, Staatliche Museen zu Berlin. Panofsky (1979), cap. 1, p. 52, fig. 1.",nota:"Ejemplo del libro analizado en los tres niveles de Panofsky: un niño que flota en el cielo y por qué sabemos que es una aparición.",img:"weyden_magos",libre:true,analisis:"magos",ver:"https://commons.wikimedia.org/wiki/File:Rogier_van_der_Weyden_-_The_Middelburg_Altar_-_Google_Art_Project.jpg",museo:"Wikimedia Commons",lic:"Dominio público · Google Arts & Culture, vía Wikimedia Commons",cred:"Imagen en dominio público: reproducción fiel de una pintura del siglo XV (criterio PD-Art), de Google Arts & Culture vía Wikimedia Commons. Recorte del ala derecha hecho por el Atlas."};
P.maffei_judit={t:"obra",n:"Judit con la cabeza de Holofernes",autor:"Francesco Maffei",fecha:"c. 1648-1655",fuente:"Óleo sobre lienzo, 67,5 × 53 cm. Pinacoteca Comunale di Faenza, inv. 11 (colección Leonida Caldesi, adquirida en 1885). Es el cuadro que Panofsky analiza en el cap. 1, p. 55, fig. 3. La atribución a Maffei, propuesta por G. Fiocco (1929), fue discutida y la restituyó P. Rossi (1991).",nota:"Ejemplo del libro analizado en los tres niveles de Panofsky: ¿Salomé o Judit? La historia de los tipos decide.",img:"maffei_judit",libre:true,analisis:"judit",ver:"https://commons.wikimedia.org/wiki/File:Maffei_Judith.jpg",museo:"Pinacoteca Comunale di Faenza",lic:"CC BY-SA 4.0 · Bigoldnance, vía Wikimedia Commons",cred:"Imagen de Bigoldnance en Wikimedia Commons, con licencia CC BY-SA 4.0 (creativecommons.org/licenses/by-sa/4.0); recortes hechos por el Atlas. Es un detalle de baja resolución del cuadro de Faenza. Ficha del museo: pinacotecafaenza.it/en/opera/judith-with-the-head-of-holofernes/."};
P.johannes_hamburgo={t:"obra",n:"Cabeza de san Juan Bautista en una fuente (Johannesschüssel)",autor:"Anónimo alemán; fotografía de Wilhelm Weimar",fecha:"c. 1500 (relieve); 1897-1915 (fotografía)",fuente:"Relieve en madera con la cabeza del Bautista dentro de una fuente con inscripción, ángeles y símbolos de los evangelistas. Museum für Kunst und Gewerbe, Hamburgo. Es la pieza que Panofsky reproduce en el cap. 1, fig. 4. Imagen: negativo de vidrio de Wilhelm Weimar, MKG, P2017.3.2051.",nota:"Comparación para el análisis de la Judit de Maffei: la fuente con la cabeza del Bautista como imagen de devoción aislada.",img:"johannes_hamburgo",libre:true,analisis:"judit",ver:"https://www.mkg-hamburg.de/sammlung/objekt/johannesschussel-relief/P2017.3.2051/mkg-e00165026",museo:"Museum für Kunst und Gewerbe Hamburg",lic:"Dominio público · Museum für Kunst und Gewerbe Hamburg",cred:"Wilhelm Weimar, Johannesschüssel Relief, Museum für Kunst und Gewerbe Hamburg, Public Domain (Public Domain Mark 1.0)."};
P.oton3_naim={t:"obra",n:"Resurrección del joven de Naím",autor:"Escuela de Reichenau (Evangeliario de Otón III)",fecha:"c. 1000",fuente:"Miniatura del Evangeliario de Otón III, Bayerische Staatsbibliothek, Múnich, Clm 4453 (antes Cim. 58), fol. 155v. Panofsky (1979), cap. 1, p. 53, fig. 2.",nota:"Comparación para el análisis de los Reyes Magos de Van der Weyden: la ciudad de Naím flota sobre un fondo dorado sin ser una aparición.",img:"oton3_naim",libre:true,analisis:"magos",ver:"https://www.digitale-sammlungen.de/view/bsb00096593?page=66",museo:"Bayerische Staatsbibliothek",lic:"Dominio público (Public Domain Mark) · Bayerische Staatsbibliothek",cred:"Imagen de la Bayerische Staatsbibliothek, Múnich, marcada como dominio público (Public Domain Mark 1.0)."};
P.prudenza_va={t:"obra",n:"Prudencia (PRVDENZA)",autor:"Taller de Desiderio da Settignano (atribución del museo)",fecha:"finales del siglo XV",fuente:"Relieve en arenisca gris, Italia. Victoria and Albert Museum, Londres, 3004-1856. Panofsky (1979), cap. 4, fig. 29, lo da como escuela de Rossellino.",nota:"La Prudencia con tres rostros (viejo, maduro y joven) que miran al pasado, al presente y al futuro: el precedente directo de las tres cabezas humanas de Tiziano.",img:"prudenza_va",libre:true,analisis:"prudencia",ver:"https://collections.vam.ac.uk/item/O154719/",museo:"Victoria and Albert Museum",lic:"© Victoria and Albert Museum, Londres · uso no comercial",cred:"Imagen © Victoria and Albert Museum, Londres. Reproducida bajo las condiciones del museo para uso educativo y no comercial en línea (768 px como máximo, 5 años desde diciembre de 2026); no se permite su reutilización comercial."};
P.collaert_sol={t:"obra",n:"Sol (Apolo)",autor:"Jan Collaert II, a partir de Jan van der Straet (Stradanus)",fecha:"c. 1587",fuente:"Grabado, editado por Philips Galle. British Museum, Londres, 1957,0413.31. Panofsky (1979), cap. 4, fig. 42.",nota:"Apolo-Sol con el monstruo de tres cabezas a sus pies: la tradición renacentista del compañero de Serapis.",img:"collaert_sol",libre:true,analisis:"prudencia",ver:"https://commons.wikimedia.org/wiki/File%3ASol_%28BM_1957%2C0413.31%29.jpg",museo:"Wikimedia Commons",lic:"Dominio público · British Museum, vía Wikimedia Commons",cred:"Dominio público (grabado del siglo XVI). Imagen del British Museum, vía Wikimedia Commons."};
P.quellinus_friso={t:"obra",n:"Alegoría del Buen Consejo (friso)",autor:"Hubert Quellinus, según Artus Quellinus el Viejo",fecha:"1663 (grabado)",fuente:"Grabado de Hubert Quellinus (1663) según el friso de Artus Quellinus el Viejo en la chimenea de la Vroedschapskamer, Ayuntamiento de Ámsterdam (hoy Palacio Real). Rijksmuseum, Ámsterdam, RP-P-AO-22-2Q-1. Panofsky (1979), cap. 4, fig. 43, reproduce el mismo friso según J. van Campen, Afbeelding van 't Stadt Huys van Amsterdam (1664-1668).",nota:"La cabeza triple de lobo, león y perro brota del acanto frente a una esfinge alada: el monstruo de Serapis convertido en emblema del Buen Consejo.",img:"quellinus_friso",libre:true,analisis:"prudencia",ver:"https://commons.wikimedia.org/wiki/File:Deel_van_fries_op_schouw_in_Vroedschapskamer_van_het_Stadhuis_op_de_Dam,_RP-P-AO-22-2Q-1.jpg",museo:"Wikimedia Commons",lic:"CC0 · Rijksmuseum, Ámsterdam",cred:"Dominio público, cedido con licencia CC0 por el Rijksmuseum, Ámsterdam, vía Wikimedia Commons."};
P.prudencia={t:"obra",n:"Alegoría de la Prudencia",autor:"Tiziano y taller",fecha:"c. 1550-1565",fuente:"Óleo sobre lienzo, 76,2 × 68,6 cm. National Gallery, Londres. Panofsky la analiza en El significado en las artes visuales (Alianza, 1979), cap. 4, fig. 28, y la fecha entre 1560 y 1570.",nota:"Obra analizada en los tres niveles de Panofsky. Su ficha de análisis muestra la lectura preiconográfica, iconográfica e iconológica una al lado de la otra.",img:"prudencia",libre:true,analisis:"prudencia",ver:"https://commons.wikimedia.org/wiki/File:Titian_-_Allegorie_der_Zeit.jpg",museo:"Wikimedia Commons",lic:"Dominio público · foto: National Gallery, Londres, vía Wikimedia Commons",cred:"Imagen en dominio público: reproducción fotográfica fiel de una pintura del siglo XVI (criterio PD-Art de Wikimedia Commons), tomada de la National Gallery, Londres, vía Wikimedia Commons. Los detalles son recortes de esa misma imagen. Las láminas del libro de Panofsky no se reproducen porque tienen derechos de la edición."};
Object.keys(P).forEach(k=>P[k].id=k);
const E=(arr)=>arr.map(([s,t,d,tipo,lit,nota])=>({source:s,target:t,dir:d,tipo,lit:!!lit,nota:nota||""}));
const MAPAS=[
 {id:"m1",nombre:"Cuerpo / ominoso",centro:"cuerpo",colombia:true,desc:"El cuerpo ominoso en el arte colombiano, de la Colonia a 2026. Si quitas “Solo arte colombiano”, aparecen las obras de otros lugares con las que dialoga.",
  nodos:["co_trinidad","co_monja","co_santander","co_arango","co_obregon","co_caballero","co_echavarria","co_diettes","co_leguizamo","co_tapadas","cuerpo","ominoso","monstruoso","abyecto","grotesco","pathos","kelley","bellmer","bellmer-art","sherman","mueck","salcedo","munoz","munoz-rostro","abjectart","kiki","margolles","piccinini","bourgeois","atlasdh","iconoclash","abyecta","manos"],
  enlaces:E([["co_trinidad", "monstruoso", "uni", "censura", 1, "La Iglesia llamó monstruosa a la Trinidad de tres rostros. ¿El monstruo está en la imagen o en quien la prohíbe?"],
   ["co_trinidad", "iconoclash", "bi", "repinte", 1, "Cubrir los rostros los borró y también los conservó."],
   ["co_trinidad", "co_tapadas", "bi", "rima", "", "Rostros cubiertos: unos por censura, otros por decisión propia."],
   ["co_monja", "ominoso", "uni", "ejemplo", "", "Parece dormida y está muerta."],
   ["co_monja", "co_santander", "bi", "retorno", "", "Del lecho de la santa al lecho del héroe."],
   ["co_monja", "co_leguizamo", "bi", "reliquia", "", "El cuerpo que se guarda para que siga actuando."],
   ["co_santander", "co_obregon", "bi", "retorno", "", "El mismo cuerpo tendido: rodeado de testigos en 1841, solo en 1962."],
   ["co_santander", "mueck", "bi", "rima", "", "El padre de la patria y el padre del artista, acostados y a la vista."],
   ["co_arango", "grotesco", "uni", "ejemplo", "", "Cuerpos revueltos, sin dueño ni contorno."],
   ["co_arango", "abyecto", "uni", "ejemplo"],
   ["co_obregon", "ominoso", "uni", "ejemplo", "", "El paisaje conocido resulta ser un cadáver."],
   ["co_echavarria", "co_obregon", "bi", "cita", "", "El ensayo publicado por el MoMA relaciona las flores de hueso con Violencia."],
   ["co_echavarria", "ominoso", "uni", "ejemplo", "", "La lámina escolar de botánica, hecha con huesos."],
   ["co_caballero", "pathos", "uni", "forma", "", "El gesto del descendimiento vuelve como abrazo."],
   ["co_caballero", "abyecto", "uni", "duda", 1, "¿Deseo o violencia?"],
   ["co_diettes", "pathos", "uni", "forma", "", "El rostro en el punto más alto del relato."],
   ["co_diettes", "salcedo", "bi", "rima", "", "El duelo de quienes quedan."],
   ["co_leguizamo", "abyecto", "uni", "duda", 1, "¿La sangre fuera del cuerpo es desecho o reliquia?"],
   ["co_tapadas", "ominoso", "uni", "ejemplo", "", "Algo cubierto nos mira."],
   ["cuerpo","ominoso","bi","tensión"],["cuerpo","monstruoso","bi","tensión"],["cuerpo","abyecto","bi","tensión"],["cuerpo","grotesco","bi","tensión"],["pathos","cuerpo","uni","forma"],
   ["kelley","ominoso","uni","nombra","","La exposición toma su título y su método del ensayo de Freud."],["bellmer","ominoso","uni","ejemplo"],["bellmer","sherman","uni","retorno","","Muñecos y prótesis: el cuerpo armado por piezas."],
   ["mueck","ominoso","uni","ejemplo","","Lo exacto a escala equivocada."],["sherman","abyecto","uni","duda",1,"¿Ominoso o abyecto?"],["sherman","grotesco","uni","ejemplo"],
   ["abjectart","abyecto","uni","nombra"],["kiki","abyecto","uni","ejemplo"],["margolles","abyecto","uni","duda",1,"¿El cuerpo ausente es abyección o duelo?"],
   ["salcedo","ominoso","uni","duda",1,"Lo familiar (un zapato) vuelto extraño por la ausencia."],["munoz","ominoso","uni","ejemplo"],
   ["munoz-rostro","salcedo","bi","rima",1,"Presencia por ausencia: dos obras colombianas sobre la desaparición."],
   ["piccinini","monstruoso","uni","ejemplo"],["bourgeois","monstruoso","uni","ejemplo"],["bourgeois","grotesco","uni","ejemplo"],
   ["atlasdh","pathos","uni","nombra"],["iconoclash","atlasdh","bi","montaje","","Dos exposiciones que son, a la vez, teoría."],["iconoclash","margolles","uni","duda",1,"¿Mostrar el rastro del cuerpo lo honra o lo profana?"],
   ["abyecta","abyecto","uni","nombra"],["abyecta","abjectart","bi","cita",1,"Una curaduría local frente a una canónica."],["bellmer-art","manos","bi","rima",1,"Armar un cuerpo por piezas, con noventa años de distancia."]])},
 {id:"m2",nombre:"Archivo / ausencia",centro:"archivo",desc:"",
  nodos:["archivo","ausencia","montaje","pathos","richter","atlasgroup","renno","salcedo","munoz","margolles","atlasdh","abyecta"],
  enlaces:E([["archivo","ausencia","bi","tensión"],["archivo","montaje","bi","tensión"],["montaje","pathos","bi","forma"],["atlasdh","montaje","uni","ejemplo"],["atlasdh","pathos","uni","nombra"],
   ["richter","archivo","uni","ejemplo"],["atlasdh","richter","uni","expone","","Didi-Huberman expone paneles del Atlas de Richter junto a los de Warburg: el archivo de un pintor como forma de conocimiento."],
   ["atlasgroup","archivo","uni","duda",1,"¿Documento o ficción?"],["renno","ausencia","uni","ejemplo","","La imagen falta; queda su descripción."],
   ["salcedo","ausencia","uni","ejemplo"],["munoz","ausencia","uni","ejemplo"],["munoz","salcedo","bi","rima",1,"Presencia por ausencia."],
   ["margolles","ausencia","uni","duda",1,"¿Rastro o borradura?"],["abyecta","archivo","uni","ejemplo"]])},
 {id:"m3",nombre:"Iconoclash",centro:"iconoclashT",
  desc:"Montaje armado con los casos que Bruno Latour usa en el ensayo que abre el catálogo de Iconoclash (ZKM, 2002). En cada uno no se sabe si el gesto destruye o construye. Cada pieza lleva una propuesta de gesto según la tipología de Latour, de la A a la E. En el centro, el concepto; alrededor, la cascada de imágenes que Latour opone a la imagen congelada.",
  nodos:["iconoclashT","iconoclash","iconoclasia","cascada","factiche","sudario","pieta","bamiyan","nonaora","malevich","abraham","warburgM","munoz","renno","fx"],
  enlaces:E([["iconoclash","iconoclashT","uni","nombra"],["iconoclashT","iconoclasia","bi","tensión","","Iconoclasia: se sabe qué se rompe y por qué. Iconoclash: no se sabe."],
   ["sudario","iconoclashT","uni","ejemplo",1,"¿Ataque o rescate? Sin más información no se puede saber."],
   ["pieta","iconoclashT","uni","duda",1,"¿Qué significa crucificar una imagen ya crucificada?"],
   ["bamiyan","iconoclasia","uni","ejemplo"],["bamiyan","iconoclashT","uni","duda",1,"Si eran solo piedras, ¿por qué hacía falta destruirlas?"],
   ["nonaora","iconoclashT","uni","duda",1,"La misma obra se lee distinto en Londres y en Varsovia."],
   ["abraham","iconoclash","uni","origen","","Latour lo presenta como el relato en el origen de la exposición."],
   ["abraham","factiche","uni","duda",1,"El padre sabe que hizo los ídolos con sus manos. ¿Eso los vuelve falsos?"],
   ["malevich","cascada","uni","ejemplo","","Romper una imagen para que vengan otras."],
   ["cascada","iconoclashT","bi","responde","","La salida de Latour a la guerra de imágenes."],
   ["warburgM","cascada","uni","practica","","El atlas de Warburg hace lo que pide Latour: pasar de una imagen a otra."],
   ["munoz","cascada","uni","rima","","El rostro aparece y se borra: no se deja congelar."],
   ["renno","iconoclasia","uni","duda",1,"Quitar la fotografía y dejar solo su descripción: ¿iconoclasia o memoria?"],
   ["fx","iconoclash","bi","cita",1,"Dos archivos de la destrucción: uno clasifica, el otro suspende el juicio."],
   ["factiche","iconoclashT","uni","precisa"]])},
 {id:"m4",nombre:"La lengua cercenada",centro:"lengua",ejercicio:true,
  desc:"Ejercicio 1, con el método de Aby Warburg. Toma el montaje que Juan Felipe Urueña (2015) arma a partir del Bilderatlas Mnemosyne y de Benjamin: la lengua cercenada como Pathosformel de la violencia y el silencio en Colombia, desde un santo colonial hasta una serie de televisión. Las imágenes son sensibles y se cargarían solo con contexto y permiso.",
  nodos:["lengua","silencio","pathos","nachleben","montaje","warburgM","ninfa","atlasdh","nepomuceno","nepo-lengua","corbata","violencia","sintoma","caudillo","cerca","hannibal","espectaculo","uruena","munoz","salcedo"],
  enlaces:E([["lengua","pathos","bi","forma"],["lengua","silencio","bi","tensión"],["nachleben","lengua","uni","pervivencia","","El motivo no desaparece: cambia de soporte y de sentido."],
   ["warburgM","pathos","uni","nombra"],["warburgM","nachleben","uni","nombra"],["warburgM","atlasdh","bi","retorno","","Didi-Huberman vuelve al Bilderatlas como forma de exposición."],
   ["uruena","lengua","uni","nombra"],["uruena","montaje","bi","método"],["uruena","warburgM","uni","método"],
   ["nepomuceno","silencio","uni","emblema","","La lengua como virtud: guardar el secreto."],["corbata","lengua","uni","origen"],["violencia","corbata","uni","documenta"],
   ["sintoma","lengua","uni","reconfigura","","La lengua deja de ser víctima y se vuelve instrumento de escritura."],["caudillo","corbata","uni","alude",1,"¿Denuncia o reproduce la escena?"],
   ["cerca","lengua","uni","ejemplo"],["hannibal","lengua","uni","duda",1,"¿Banaliza o recuerda?"],["espectaculo","corbata","uni","copia",1,"El corte como disfraz: la imagen sin su historia."],
   ["munoz","silencio","uni","rima","","El rostro que aparece y se calla."],["salcedo","silencio","uni","rima","","Los zapatos hablan por quien no está."]])},
 {id:"m6",nombre:"Orbis Sensualium Pictus: percepción, imagen y mirada",centro:"mirada",
  desc:"Montaje armado con seis grabados del Orbis Sensualium Pictus de Comenio (1658), el primer libro que enseñó el mundo con imágenes numeradas. Pregunta qué quiere decir aprender a mirar: los sentidos, el alma dibujada, los espejos, el libro y el tiempo puestos en imagen. Al lado, Warburg y el montaje, que usan el mismo gesto de reunir imágenes para pensar, pero no para fijar un orden sino para desordenarlo.",
  nodos:["mirada","orbis","orbis-invitatio","orbis-sensus","orbis-anima","orbis-specularia","orbis-liber","orbis-luna","warburgM","montaje","archivo"],
  enlaces:E([["orbis","mirada","uni","enseña","","El libro enseña a mirar antes que a leer."],["orbis-invitatio","mirada","uni","invita","","La primera imagen es una escena de mirar juntos."],
   ["orbis-sensus","mirada","uni","funda","","El ojo es el primero de los cinco sentidos."],["orbis-anima","orbis-sensus","bi","tensión",1,"¿Se puede enseñar lo invisible con una imagen? Comenio lo hace con puntos."],
   ["orbis-specularia","mirada","uni","fabrica","","Lentes y espejos: la mirada también es técnica."],["orbis-liber","montaje","bi","rima","","Las partes numeradas del libro, como piezas de un montaje."],
   ["orbis-luna","mirada","uni","diagrama","","El tiempo hecho figura."],["orbis","archivo","uni","ordena","","Un archivo del mundo: cada cosa numerada en su lugar."],
   ["orbis","warburgM","uni","antecedente","","Antes del Bilderatlas, el libro que enseña el mundo con imágenes."],
   ["warburgM","mirada","bi","tensión",1,"Comenio ordena para enseñar; Warburg monta para que la imagen desordene lo aprendido."],["montaje","orbis","uni","método"]])},
 {id:"m5",nombre:"Mnemosyne: fórmulas del pathos",centro:"pathos",ejercicio:true,
  desc:"Ejercicio 2, hecho con el propio atlas de Warburg. Reúne trece de los 63 paneles de la última versión del Bilderatlas Mnemosyne (1929), según la edición de Akal. Sigue una sola línea: el sacrificio, el lamento y la cabeza cortada en la Antigüedad; la ninfa que la transporta en el Renacimiento; y los paneles finales, donde la fórmula antigua reaparece en la prensa, la publicidad y la política de 1929. Las flechas entre paneles siguen las remisiones que el mismo Warburg anotó (“cfr. Panel 5”). Tres relaciones llevan a La lengua cercenada; dos de ellas están en tensión (línea punteada).",
  nodos:["pathos","nachleben","espectro","vcontagions","warburgM","richter","atlasdh","mn5","mn6","mn7","mn40","mn41","mn41a","mn42","mn46","mn47","mn57","mn77","mn78","mn79","lengua","corbata","nepomuceno","orbis"],
  enlaces:E([["orbis","warburgM","uni","antecedente","","Antes del Bilderatlas, el libro que enseña el mundo con imágenes numeradas."],["warburgM","richter","uni","retorno","","Benjamin Buchloh lee el Atlas de Richter como un “archivo anómico” que responde al Bilderatlas (October, n.º 88, 1999)."],["atlasdh","richter","uni","expone","","En la exposición de Didi-Huberman, los paneles de Richter conviven con los de Warburg."],["warburgM","atlasdh","bi","retorno","","Didi-Huberman vuelve al Bilderatlas como forma de exposición."],["warburgM","pathos","uni","nombra"],["warburgM","nachleben","uni","nombra"],
   ["nachleben","espectro","bi","regreso","","Lo que pervive no vuelve igual: vuelve como aparición."],
   ["vcontagions","espectro","uni","nombra","","Cada grupo de imágenes parecidas es el regreso de un fantasma."],
   ["vcontagions","warburgM","uni","asedia","","El Bilderatlas reaparece como fantasma en todo atlas de imágenes, incluido este."],
   ["mn79","espectro","uni","aparición","","El sacrificio antiguo sigue presente en la misa: un muerto que no termina de irse."],
   ["mn5","pathos","uni","fórmula"],["mn41","pathos","uni","fórmula"],["mn41a","pathos","uni","fórmula"],["mn57","pathos","uni","fórmula","","Warburg habla de la “fórmula pática de Durero”."],
   ["mn5","mn6","bi","remite","","Cada panel remite al otro: el Panel 5 anota [Panel 6] y el 6 anota [Panel 5]."],
   ["mn5","mn7","bi","gesto","","El mismo gesto, asir por la cabeza, en la ménade y en el triunfo romano."],
   ["mn41","mn5","uni","remite","","“Pathos de la destrucción [cfr. Panel 5]”: la ménade y Orfeo vuelven en el Renacimiento."],
   ["mn41a","mn6","uni","remite","","“Muerte del sacerdote [cfr. Panel 6]”: Laocoonte otra vez."],
   ["mn41a","mn42","uni","inversión","","Del grito al lamento: la misma energía cambia de signo."],
   ["mn40","mn41","uni","exceso","","La matanza de los inocentes como exceso de fórmulas páticas."],
   ["mn57","mn41","uni","copia","","Durero copia la muerte de Orfeo de Mantegna: la fórmula pasa al norte."],
   ["mn46","mn47","uni","se transforma","","La muchacha que entra corriendo se vuelve ángel custodio y cazadora de cabezas."],
   ["mn47","mn5","uni","hereda","","La cabeza cortada vuelve: Judit hereda el gesto de la ménade."],
   ["mn7","mn77","uni","invierte","","El triunfo antiguo reaparece invertido en el monumento a Hindenburg."],
   ["mn77","nachleben","uni","pervivencia","","La fórmula llega a los sellos, los carteles y la publicidad de 1929."],
   ["mn77","mn78","uni","presente"],["mn78","mn79","bi","poder","","Iglesia y Estado: el pacto de Letrán y la misa en el mismo año."],
   ["mn79","mn6","uni","sacrificio","","Comer a Dios: el sacrificio antiguo sobrevive en la eucaristía."],
   ["mn47","corbata","uni","cabeza",1,"La cabeza como trofeo, en el Renacimiento y en la Violencia colombiana. ¿Es la misma fórmula o una analogía que hay que discutir?"],
   ["mn79","nepomuceno","uni","reliquia","","La hostia sangrante y la lengua incorrupta: el cuerpo sagrado conservado como prueba."],
   ["mn41","lengua","uni","expresión",1,"Warburg ve en el sacrificio la liberación de la expresión; el corte de corbata busca lo contrario, callarla."]])}
];
if(typeof ORBIS!=="undefined")MAPAS.push({...ORBIS.lamina,radial:true,enlaces:E(ORBIS.lamina.enlaces)});
/* Iconoclash, ZKM 2002: el montaje se arma con las obras documentadas de la exposición (assets/js/iconoclash-zkm.js), agrupadas por área curatorial */
if(typeof ICZ!=="undefined"){const m3=MAPAS.find(m=>m.id==="m3");if(m3){m3.nombre=ICZ.nombre;m3.desc=ICZ.desc;m3.centro=ICZ.centro;m3.radial=true;
  const fuera=new Set(ICZ.fuera||[]);m3.nodos=[...new Set([ICZ.centro,...ICZ.hubs,...m3.nodos.filter(id=>!fuera.has(id)),...Object.keys(ICZ.p)])];
  m3.enlaces=[...m3.enlaces.filter(l=>!fuera.has(l.source)&&!fuera.has(l.target)),...E(ICZ.enlaces)];}}
const CRUCES=[
 {"de": ["e0", "co_monja"], "a": ["e2", "co_obregon"], "tipo": "yacente", "nota": "El cuerpo acostado de una mujer muerta: adornado en el convento, mutilado en el paisaje.", "texto": ["El lirio de Bogotá muestra a sor María Gertrudis Teresa de Santa Inés en su velorio. Lleva corona y flores, y parece dormir. El convento guardaba estos retratos como ejemplo para las monjas vivas.", "En Violencia, Obregón tiende a una mujer embarazada y asesinada hasta confundirla con las montañas. No hay flores ni cartela, y nadie la vela.", "Entre las dos hay más de doscientos años y una misma postura. La constelación pregunta qué le pasó a ese cuerpo cuando dejó de tener nombre. Es una lectura provisional."]},
 {"de": ["e0", "nepomuceno"], "a": ["e4", "co_leguizamo"], "tipo": "reliquia", "nota": "Del órgano de un santo a la sangre de muchos.", "texto": ["La lengua de San Juan Nepomuceno se guardó como reliquia: una parte del cuerpo que, según la tradición, no se corrompió.", "María Leguízamo parte de las reliquias de sangre y cambia la pregunta: qué pasa si la sangre no es de un santo, sino de varias personas que la donan. Al mezclarse, ya no se sabe de quién es.", "La línea une dos maneras de confiar en la materia del cuerpo. En una hay un nombre y un milagro; en la otra, una reunión."]},
 {"de": ["e1", "corbata"], "a": ["e3", "co_echavarria"], "tipo": "corte", "lit": 1, "nota": "Dos cortes con nombre de prenda y de adorno: la corbata y el florero.", "texto": ["El corte de corbata y el corte de florero son nombres de mutilaciones de la Violencia. Los dos usan una palabra doméstica para decir algo insoportable.", "Echavarría toma ese nombre al pie de la letra y arma flores con huesos. La belleza de la lámina atrae primero; el reconocimiento llega después.", "Es una falla porque queda una duda abierta: si la flor permite mirar lo que el documento vuelve imposible de ver, o si lo suaviza."]},
 {de:["e0","nepomuceno"],a:["e1","mn79"],tipo:"reliquia",nota:"El cuerpo sagrado conservado como prueba: la lengua del santo y la hostia que sangra.",texto:["La lengua de San Juan Nepomuceno se guardó como reliquia: según la tradición, apareció incorrupta al abrir su tumba, y eso se tomó como prueba de su santidad. En la escultura colonial esa lengua es el centro del culto.","En el Panel 79, el último del atlas, Warburg reúne la misa, el milagro de Bolsena y la hostia sangrante. Lo llama comer a Dios. Allí el cuerpo sagrado también se vuelve prueba visible.","La constelación une dos formas de creer en la materia: un órgano que no se corrompe y un pan que sangra. Las dos ponen el cuerpo como evidencia, y las dos alimentan la lectura de la lengua en La lengua cercenada."]},
 {de:["e1","mn47"],a:["e4","caudillo"],tipo:"cabeza",lit:1,nota:"La parte del cuerpo exhibida como trofeo: Judit con la cabeza de Holofernes y el caudillo con la lengua al cuello.",texto:["En el Panel 47 Warburg muestra a la ninfa como cazadora de cabezas: Judit y Salomé llevan la cabeza cortada como trofeo. Es el transporte de la cabeza, un gesto que viene de la ménade antigua.","Rosemberg Sandoval se pone una lengua al cuello en una morgue. El órgano cortado vuelve a exhibirse, ahora sobre el cuerpo del artista.","Es una falla porque la relación está en disputa. La forma se parece, pero la violencia de la que habla Sandoval es real y cercana. Habría que preguntar si leerla con Warburg la ilumina o la estetiza."]},
 {de:["e4","iconoclashT"],a:["e3","munoz"],tipo:"tensión",lit:1,nota:"El retrato aparece con el aliento y se borra enseguida. ¿El gesto del espectador crea la imagen o la destruye?",texto:["Latour llama iconoclash al momento en que no sabemos si un gesto sobre una imagen la destruye o la hace aparecer. Aliento cabe exactamente ahí. En los espejos de Muñoz no hay nada a la vista hasta que alguien se acerca y respira sobre ellos. Entonces surge un rostro, que pertenece a una persona muerta, y en pocos segundos el vaho se evapora y el rostro se va.","La pregunta es quién hace la imagen. El espectador la trae con su cuerpo, pero también es él quien la deja ir: su aliento revela y borra en el mismo acto. No hay martillo ni censura, y sin embargo la imagen se pierde cada vez.","Puesta junto a la iconoclasia histórica, la obra invierte el gesto. Allí se ataca la imagen para que no quede; aquí la imagen solo existe mientras se está perdiendo. En el atlas, esta línea sirve para pensar las imágenes de duelo como imágenes en tensión: no se sabe si se conservan o se consumen al mirarlas."]},
 {de:["e1","fx"],a:["e3","kelley"],tipo:"método",nota:"Dos artistas que hacen de la exposición un archivo: uno de imágenes atacadas, otro de cuerpos que inquietan.",texto:["Pedro G. Romero y Mike Kelley llegan al archivo desde la práctica artística y no desde la institución. Romero reúne imágenes de la iconoclasia anticlerical en España y las ordena con un tesauro que parece de biblioteca, pero que es una pieza de arte. Kelley tomó el ensayo de Freud sobre lo ominoso y lo convirtió en exposición: muñecos, figuras de cera, objetos de utilería y cuerpos fabricados.","Lo que los une es el método. Ninguno ilustra una teoría; los dos montan materiales ajenos para que el lector o el visitante encuentre relaciones que nadie le explica. El orden del archivo se vuelve el argumento.","La línea cruza dos estratos alejados: el de la iconoclasia anticlerical en España y el del cuerpo en los años noventa. Sugiere que la imagen atacada y el cuerpo inquietante comparten algo: los dos son objetos que provocan un gesto, de destrucción o de rechazo, y ese gesto queda registrado."]},
 {de:["e2","atlasgroup"],a:["e3","sherman"],tipo:"tensión",lit:1,nota:"Ficción documental: el archivo inventado y el cuerpo fabricado con prótesis.",texto:["The Atlas Group, de Walid Raad, presenta documentos sobre las guerras del Líbano atribuidos a donantes y autores que en buena parte son inventados. El archivo tiene la forma de la prueba, pero no se deja usar como prueba. En las Sex Pictures, Cindy Sherman retira su propio cuerpo y pone en su lugar maniquíes y prótesis médicas.","En los dos casos lo fabricado se presenta con todos los signos de lo verdadero: el documento con su sello, el cuerpo con sus órganos. Lo inquietante es la duda sobre qué tipo de verdad pueden sostener.","Por eso la línea va marcada en tensión. Una lectura las pone del mismo lado, como críticas al realismo documental. Otra las separa: Raad trabaja sobre la memoria de una guerra, Sherman sobre la mirada que consume cuerpos. El atlas deja las dos lecturas abiertas."]},
 {de:["e4","ausencia"],a:["e3","mueck"],tipo:"tensión",nota:"Un cuerpo presente en cada detalle que señala una ausencia: el padre muerto.",texto:["Dead Dad es el cuerpo desnudo del padre de Ron Mueck, hecho a escala reducida y con un detalle extremo: piel, vello, uñas. Todo está presente, y sin embargo lo que la obra muestra es que él ya no está.","La relación con el término Ausencia es casi una paradoja. Muchas obras del montaje de archivo trabajan la falta quitando la imagen. Mueck hace lo contrario: completa la imagen hasta el último pelo, y la ausencia aparece justamente por ese exceso de presencia.","La línea propone leer el hiperrealismo como una forma de duelo. El parecido no consuela; deja más claro lo que se perdió."]},
 {de:["e1","iconoclasia"],a:["e3","renno"],tipo:"tensión",lit:1,nota:"Quitar la fotografía y dejar solo su descripción: ¿iconoclasia o memoria?",texto:["En Arquivo Universal, Rosângela Rennó reúne textos de prensa que describen fotografías y muestra solo los textos. Las imágenes no están. El lector las reconstruye con lo que lee, o no consigue hacerlo.","Desde el montaje de la iconoclasia, eso parece una supresión: se retira la imagen y se deja el rastro. Pero el gesto de Rennó busca recordar: muchas de esas fotografías nadie las volverá a ver y el texto es lo único que las sostiene.","Es una línea en tensión porque el mismo gesto, quitar la imagen, puede leerse como destrucción o como cuidado. En el atlas sirve para preguntarse qué tipo de memoria queda cuando el archivo guarda la descripción y pierde la fotografía."]},
 {de:["e1","bellmer"],a:["e4","manos"],tipo:"rima",nota:"Armar un cuerpo por piezas, con noventa años de distancia.",texto:["Bellmer fotografió en los años treinta una muñeca articulada que desarmaba y volvía a montar en posiciones imposibles. En el taller con estudiantes, unas manos arman un cuerpo con objetos encontrados. Entre una imagen y otra hay casi un siglo.","No es una influencia ni una cita. Es una constelación en el sentido de Benjamin: el gesto de los años treinta se vuelve legible desde el taller de hoy, y el taller se entiende mejor a la luz de Bellmer. El cuerpo como algo que se monta, no como algo dado.","La diferencia también cuenta. En Bellmer el montaje es privado, erótico y perturbador; en el taller es colectivo y pedagógico. La línea atraviesa todos los estratos y pregunta qué le pasa a una forma inquietante cuando se vuelve ejercicio de clase."]},
 {de:["e0","nepomuceno"],a:["e4","caudillo"],tipo:"inversión",nota:"La misma lengua expuesta: allí como virtud del silencio, aquí como silencio impuesto.",texto:["En la escultura colonial de San Juan Nepomuceno, la lengua es un emblema. El santo murió por no revelar un secreto de confesión, y su lengua quedó como signo de la virtud de callar.","Tres siglos después, Rosemberg Sandoval se pone una lengua al cuello en una morgue. La forma es parecida, pero el sentido se invierte: el silencio ya no se elige, lo impone la violencia.","Esta constelación muestra lo que Warburg llamaba Pathosformel: una fórmula de gesto que pervive y cambia de carga. La lengua expuesta atraviesa los estratos y en cada uno dice algo distinto sobre quién puede hablar."]},
 {de:["e1","corbata"],a:["e4","hannibal"],tipo:"espectáculo",lit:1,nota:"El corte sale de su historia y vuelve como imagen de entretenimiento.",texto:["El corte de corbata nombra una práctica concreta de la Violencia de los años cincuenta. En una serie de televisión estadounidense de 2013 reaparece una figura parecida, sin esa historia detrás.","Es una falla porque las lecturas chocan. Para unos, la circulación banaliza el horror y lo vuelve mercancía. Para otros, que la imagen vuelva prueba que el pathos no se ha cerrado.","Urueña propone no elegir entre lo irrepresentable y lo hiperrepresentable, sino preguntar cómo se muestra. El montaje deja ver esa distancia en lugar de ocultarla."]},
 {de:["e1","warburgM"],a:["e4","uruena"],tipo:"método",nota:"El atlas de Warburg se vuelve herramienta para pensar imágenes de la violencia en Colombia.",texto:["Warburg armó el Bilderatlas para seguir la pervivencia de formas antiguas en el Renacimiento y en la prensa de su tiempo. No pensaba en Colombia ni en la violencia de mediados del siglo XX.","Urueña toma el método, no el objeto: montar imágenes heterogéneas para que la relación aparezca entre ellas, sin reducirlas a una historia lineal. Lo cruza con la imagen dialéctica de Benjamin, que solo se lee desde un ahora.","Para el atlas, esta línea es el modelo del ejercicio: cada montaje nuevo debería poder explicar qué toma de Warburg, qué de Benjamin y desde qué presente se lee."]},
 {de:["e1","corbata"],a:["e2","sintoma"],tipo:"escritura",nota:"De la lengua silenciada a la lengua que escribe sobre el muro.",texto:["En el corte de corbata la lengua es el blanco de la violencia. En Síntoma (1984), Sandoval la usa para escribir palabras como desaparición y muerte sobre la pared de un museo.","La lengua pasa de ser silenciada a producir texto, aunque sea con un gesto extremo. El artista recuerda que el texto se iba borrando a medida que escribía, una palabra sobre otra.","La constelación conecta dos estratos cercanos y muestra cómo el arte reelabora una imagen de la violencia en vez de repetirla."]}
];
const ROM=["I","II","III","IV","V"];
const ESTRATOS=[
 {id:"e0",nombre:"hasta siglo XVIII",nodos:["co_trinidad","co_monja","abraham","pieta","nepomuceno","lengua","orbis","mirada"]},
 {id:"e1",nombre:"1845-1959",nodos:["co_arango","malevich","mn5","mn6","mn7","mn40","mn41","mn41a","mn42","mn46","mn47","mn57","mn77","mn78","mn79","ominoso","pathos","montaje","iconoclasia","bellmer","fx","warburgM","nachleben","silencio","corbata","lengua"]},
 {id:"e2",nombre:"1960-1989",nodos:["co_obregon","co_caballero","grotesco","richter","bourgeois","abyecto","atlasgroup","violencia","sintoma","lengua"]},
 {id:"e3",nombre:"1990-1999",nodos:["co_echavarria","espectro","sudario","nonaora","factiche","archivo","sherman","kiki","salcedo","renno","kelley","abjectart","munoz","mueck","fx"]},
 {id:"e4",nombre:"2000-hoy",nodos:["co_diettes","co_leguizamo","co_tapadas","vcontagions","bamiyan","cuerpo","ausencia","iconoclashT","iconoclash","cascada","margolles","piccinini","monstruoso","atlasdh","abyecta","manos","kelley","richter","lengua","caudillo","cerca","hannibal","espectaculo","uruena"]}];
/* piezas de archivo propio: ocultas por ahora */
const OCULTOS=new Set(Object.keys(P).filter(k=>P[k].propio));
MAPAS.forEach(m=>{m.nodos=m.nodos.filter(id=>!OCULTOS.has(id));m.enlaces=m.enlaces.filter(l=>!OCULTOS.has(l.source)&&!OCULTOS.has(l.target));});
ESTRATOS.forEach(e=>{e.nodos=e.nodos.filter(id=>!OCULTOS.has(id));});
for(let i=CRUCES.length-1;i>=0;i--){if(OCULTOS.has(CRUCES[i].de[1])||OCULTOS.has(CRUCES[i].a[1]))CRUCES.splice(i,1);}
/* obras con derechos reproducidas como cita académica: 480 px como máximo, con crédito y enlace a la fuente. Permisos por solicitar (2026-12-10).
   Para retirar una, basta borrar su línea y el archivo de assets/img/cita/. La lámina descargable las muestra con su crédito al pie. */
const CITA={
 "co_arango":{"der": "Débora Arango / Museo de Arte Moderno de Medellín", "cred": "Débora Arango, El tren de la muerte, ca. 1948, acuarela sobre papel. Colección Museo de Arte Moderno de Medellín, inv. 84. © Titulares de los derechos de Débora Arango", "ver": "https://www.elmamm.org/coleccion-mamm/obra/el-tren-de-la-muerte/", "museo": "el MAMM", "alt": "Acuarela de un tren bajo una columna de humo, con cuerpos amontonados en un vagón abierto y huellas de manos en la puerta.", "src": "assets/img/cita/arango-tren-muerte.jpg"},
 "co_obregon":{"der": "Titulares de los derechos de Alejandro Obregón", "cred": "Alejandro Obregón, Violencia, 1962, óleo sobre tela. Colección de Arte del Banco de la República; imagen vía Google Arts & Culture (Museo de Arte Contemporáneo de Bogotá). © Titulares de los derechos de Alejandro Obregón", "ver": "https://artsandculture.google.com/asset/rQHWSUjDTqqDNA", "museo": "Google Arts & Culture", "alt": "Cuerpo de una mujer embarazada tendida boca arriba, en grises y negros, que forma el horizonte de un paisaje.", "src": "assets/img/cita/obregon-violencia.jpg"},
 "co_caballero":{"der": "Titulares de los derechos de Luis Caballero", "cred": "Luis Caballero, Sin título, 1987, litografía. Colección del Banco Interamericano de Desarrollo, Washington, vía Google Arts & Culture. © Titulares de los derechos de Luis Caballero", "ver": "https://artsandculture.google.com/asset/gQG1IPAABT5w4Q", "museo": "Google Arts & Culture", "alt": "Litografía en tinta rojiza de dos cuerpos desnudos entrelazados: uno tendido y otro inclinado sobre él.", "src": "assets/img/cita/caballero-sin-titulo-1987.jpg"},
 "co_echavarria":{"der": "Juan Manuel Echavarría", "cred": "Juan Manuel Echavarría, Anthurium Mutilatum, de la serie Corte de florero, 1997. Colección del artista, vía post, MoMA. © Juan Manuel Echavarría", "ver": "https://post.moma.org/?p=875", "museo": "post, del MoMA", "alt": "Huesos humanos dispuestos como un anturio sobre fondo blanco, a la manera de una lámina botánica.", "src": "assets/img/cita/echavarria-anthurium.jpg"},
 "co_diettes":{"der": "Erika Diettes", "cred": "Erika Diettes, Sudarios, 2011, vista en el Museo Iglesia de Santa Clara, Bogotá. Imagen: sitio web de la artista. © Erika Diettes", "ver": "https://www.erikadiettes.com/sudarios", "museo": "el sitio de Erika Diettes", "alt": "Retratos en blanco y negro de mujeres, impresos en telas grandes que cuelgan en la nave dorada de una iglesia colonial.", "src": "assets/img/cita/diettes-sudarios.jpg"},
 "co_leguizamo":{"der": "María Leguízamo", "cred": "María Leguízamo, Inquieta, 2026, vidrio soplado y sangres donadas. Imagen: sitio web de la artista. © María Leguízamo", "ver": "https://marialeguizamo.com/portfolio/inquieta-2/", "museo": "el sitio de María Leguízamo", "alt": "Tubo ondulado de vidrio lleno de sangre oscura, casi negra, apoyado sobre una superficie blanca.", "src": "assets/img/cita/leguizamo-inquieta.jpg"},
 "co_tapadas":{"der": "Leonel Castañeda Galeano", "cred": "Leonel Castañeda Galeano, imagen de la exposición Tapadas, Espacio El Dorado, Bogotá, 2026. Publicada por Bonart; fotógrafo y fecha de la pieza sin identificar. © Leonel Castañeda Galeano", "ver": "https://www.bonart.cat/en/n/47396/leonel-castaneda-examines-the-power-of-a-hidden-gaze", "museo": "Bonart", "alt": "Grupo de figuras colgadas y cubiertas con telas grises; en cada una solo asoma un ojo, sobre un fondo oscuro.", "src": "assets/img/cita/castaneda-tapadas.jpg"},
 "kelley":{"der": "Mike Kelley", "cred": "Mike Kelley, Harem #1, de la colección “The Harems” que acompañó la exposición en 2004 (no es una vista de sala). Foto: Lisa Rastl. Cortesía de Mike Kelley, vía SHIFT. © Mike Kelley", "ver": "https://www.tate.org.uk/whats-on/tate-liverpool/mike-kelley-uncanny", "museo": "Tate Liverpool", "alt": "Harem #1 de Mike Kelley: cuatro muñecos de goma con forma de león, rana, perro y vaca, sobre fondo negro.", "src": "assets/img/cita/kelley-harem-1.jpg"},
 "bellmer":{"der": "Hans Bellmer / ADAGP, París", "cred": "Hans Bellmer, La poupée, 1935, copia en gelatina de plata. SFMOMA, n.º 2003.146, donación fraccionada y prometida de Carla Emil y Rich Silverstein. © Artists Rights Society (ARS), Nueva York / ADAGP, París", "ver": "https://www.sfmoma.org/artwork/2003.146/", "museo": "el SFMOMA", "alt": "Fotografía en blanco y negro de una muñeca articulada, sin cabeza, armada con piezas de cuerpo y apoyada contra una escalera.", "src": "assets/img/cita/bellmer-poupee.jpg"},
 "sherman":{"der": "Cindy Sherman", "cred": "Cindy Sherman, Untitled #264, 1992, copia cromogénica. The Broad, Los Ángeles. © Cindy Sherman", "ver": "https://www.thebroad.org/art/cindy-sherman/untitled-264", "museo": "The Broad", "alt": "Figura recostada sobre telas moradas, armada con una máscara y prótesis médicas de pechos y sexo.", "src": "assets/img/cita/sherman-untitled-264.jpg"},
 "mueck":{"der": "Ron Mueck", "cred": "Ron Mueck, Dead Dad, 1996-1997. Imagen: galería Thaddaeus Ropac. © Ron Mueck", "ver": "https://ropac.net/artists/63-ron-mueck/works/12901/", "museo": "la galería Thaddaeus Ropac", "alt": "Escultura hiperrealista y pequeña de un hombre muerto, desnudo y acostado boca arriba sobre una base blanca.", "src": "assets/img/cita/mueck-dead-dad.jpg"},
 "salcedo":{"der": "Doris Salcedo", "cred": "Doris Salcedo, Atrabiliarios, 1992-1993. MoMA, Nueva York, donación de Marie-Josée y Henry R. Kravis; imagen vía Google Arts & Culture. © Doris Salcedo", "ver": "https://www.moma.org/collection/works/134303", "museo": "el MoMA", "alt": "Seis nichos en una pared blanca con zapatos que se ven borrosos tras una membrana de piel animal cosida al muro.", "src": "assets/img/cita/salcedo-atrabiliarios.jpg"},
 "munoz":{"der": "Óscar Muñoz", "cred": "Óscar Muñoz, Aliento, 1995, en la exposición Mirror Image, Iniva, Londres, 2008. Foto: Thierry Bal. Imagen: galería Sicardi Ayers Bacino. © Óscar Muñoz", "ver": "https://www.sicardi.com/artists/oscar-munoz", "museo": "la galería Sicardi Ayers Bacino", "alt": "Un hombre de perfil acerca la boca a un disco de metal pulido colgado en la pared y echa su aliento sobre él.", "src": "assets/img/cita/munoz-aliento.jpg"},
 "abjectart":{"der": "Whitney Museum of American Art", "cred": "Invitación impresa de Abject Art: Repulsion and Desire in American Art, Whitney Museum of American Art, 1993. Digitalización: Internet Archive. © Whitney Museum of American Art y titulares de la obra reproducida", "ver": "https://whitney.org/exhibitions/abject-art", "museo": "el Whitney Museum", "alt": "Pieza impresa de la exposición Abject Art: una silla con un bulto de formas blandas atadas, sobre una franja roja con el título.", "src": "assets/img/cita/abject-art-whitney.jpg"},
 "kiki":{"der": "Kiki Smith", "cred": "Kiki Smith, Tale, 1992, cera, pigmento y papel maché. Imagen: Media Center for Art History, Universidad de Columbia; fotógrafo sin identificar. © Kiki Smith", "ver": "https://projects.mcah.columbia.edu/courses/fa/htm/fa_ck_smith_k_1.htm", "museo": "la Universidad de Columbia", "alt": "Escultura de una mujer desnuda que gatea por el piso y deja detrás una larga cola oscura.", "src": "assets/img/cita/kiki-smith-tale.jpg"},
 "margolles":{"der": "Teresa Margolles", "cred": "Teresa Margolles, Vaporización, 2001-2018, versión del PAC Padiglione d’Arte Contemporanea, Milán, 2018. Foto: Rafael Burillo. Cortesía de la artista y James Cohan, Nueva York, vía Artdaily. © Teresa Margolles", "ver": "https://artdaily.cc/news/111277/James-Cohan-now-represents-Teresa-Margolles", "museo": "Artdaily", "alt": "Sala blanca llena de vapor denso donde apenas se distinguen dos siluetas.", "src": "assets/img/cita/margolles-vaporizacion.jpg"},
 "piccinini":{"der": "Patricia Piccinini", "cred": "Patricia Piccinini, The Young Family, 2002-2003. National Museum of Women in the Arts, Washington, donación de la colección Heather y Tony Podesta; imagen vía Google Arts & Culture. © Patricia Piccinini", "ver": "https://artsandculture.google.com/asset/the-young-family/hQFGEqnmYRqUxg", "museo": "Google Arts & Culture", "alt": "Escultura de una criatura entre humana y animal, acostada de lado, que amamanta a sus crías.", "src": "assets/img/cita/piccinini-young-family.jpg"},
 "bourgeois":{"der": "The Easton Foundation", "cred": "Louise Bourgeois, The Destruction of the Father, 1974. Glenstone Museum. Foto: Ron Amstutz. © The Easton Foundation / VAGA en Artists Rights Society (ARS), Nueva York", "ver": "https://www.glenstone.org/artworks/the-destruction-of-the-father", "museo": "Glenstone", "alt": "Nicho iluminado de rojo con una mesa cubierta de restos y rodeada de formas abultadas arriba y abajo.", "src": "assets/img/cita/bourgeois-destruction-father.jpg"},
 "atlasdh":{"der": "Museo Nacional Centro de Arte Reina Sofía", "cred": "Vista de sala de ATLAS ¿Cómo llevar el mundo a cuestas?, 2010. Museo Nacional Centro de Arte Reina Sofía, Madrid. © Museo Reina Sofía y titulares de las obras expuestas", "ver": "https://www.museoreinasofia.es/exposiciones/atlas-como-llevar-mundo-cuestas", "museo": "el Museo Reina Sofía", "alt": "Sala blanca con una mesa larga de láminas en el centro y filas de imágenes enmarcadas en las paredes.", "src": "assets/img/cita/atlas-reina-sofia.jpg"},
 "iconoclash":{"der": "ZKM Karlsruhe", "cred": "Cubierta del catálogo Iconoclash, B. Latour y P. Weibel (eds.), ZKM y MIT Press, 2002 (no es una vista de sala). © ZKM | Center for Art and Media Karlsruhe", "ver": "https://zkm.de/en/node/31735", "museo": "el ZKM", "alt": "Cubierta azul oscura del catálogo Iconoclash, con un trazo de luz vertical que corta el título.", "src": "assets/img/cita/iconoclash-catalogo.jpg"},
 "bellmer-art":{"der": "Hans Bellmer / ADAGP, París", "cred": "Detalle recortado. Hans Bellmer, La poupée, 1935, copia en gelatina de plata. SFMOMA, n.º 2003.146, donación fraccionada y prometida de Carla Emil y Rich Silverstein. © Artists Rights Society (ARS), Nueva York / ADAGP, París", "ver": "https://www.sfmoma.org/artwork/2003.146/", "museo": "el SFMOMA", "alt": "Detalle de la muñeca de Bellmer: la unión entre las piezas del cuerpo.", "src": "assets/img/cita/bellmer-poupee-detalle.jpg"},
 "munoz-rostro":{"der": "Óscar Muñoz", "cred": "Detalle recortado. Óscar Muñoz, Aliento, 1995, en la exposición Mirror Image, Iniva, Londres, 2008. Foto: Thierry Bal. Imagen: galería Sicardi Ayers Bacino. © Óscar Muñoz", "ver": "https://www.sicardi.com/artists/oscar-munoz", "museo": "la galería Sicardi Ayers Bacino", "alt": "Detalle del disco de metal de Aliento, con el reflejo y la marca del aliento.", "src": "assets/img/cita/munoz-aliento-detalle.jpg"}
};
Object.entries(CITA).forEach(([id,c])=>{const p=P[id];if(!p)return;const k="cita_"+id;IMG[k]=c.src;Object.assign(p,{cita:true,img:k,der:c.der,cred:c.cred,ver:c.ver,museo:c.museo,alt:c.alt,lic:"Cita académica · © "+c.der});});
/* imágenes sin licencia para publicar: se muestran como recuadro gris con su título hasta tener permiso */
const PENDIENTE_PERMISO=new Set(["mn5", "mn6", "mn7", "mn40", "mn41", "mn41a", "mn42", "mn46", "mn47", "mn57", "mn77", "mn78", "mn79", "cerca"]);
const TXT_PENDIENTE="Imagen pendiente de permiso";
Object.values(P).forEach(p=>{if(p.img&&PENDIENTE_PERMISO.has(p.img)){p.pend=p.img;delete p.img;p.cred=TXT_PENDIENTE+".";}});
/* texto alternativo curatorial (revisión de créditos) */
const ALT={"nepomuceno": "Retablo blanco y dorado de la capilla de San Juan Nepomuceno en la Catedral Primada de Bogotá, con la talla del santo en la hornacina central entre columnas azules y una fila de reclinatorios rojos delante. Abre el atlas como imagen del secreto guardado.", "nepolengua": "Recorte de la hornacina: la talla de San Juan Nepomuceno, de cuerpo entero y con vestiduras oscuras, bajo una venera dorada. Funciona como fragmento de la pieza madre en la constelación de la lengua.", "c_bamiyan": "Dos fotos lado a lado del nicho del Buda mayor de Bamiyán: a la izquierda la estatua en pie en 1963, a la derecha el nicho vacío en 2008. El hueco entre ambas es el gesto iconoclasta que el montaje pone en discusión.", "c_malevich": "Un cuadrado negro, con la superficie craquelada, sobre fondo blanco agrietado. En el montaje es el caso de quien destruye la pintura para abrir paso a otras imágenes.", "c_abraham": "Grabado en blanco y negro: un muchacho, junto a un hombre mayor, señala una hilera de ídolos de pie, uno con un palo, mientras a sus pies quedan figuras rotas en el suelo. Es el relato con que Latour abre Iconoclash.", "c_sudario": "Fotografía sepia del rostro de la Sábana Santa de Turín según el negativo de Secondo Pia, con una inscripción manuscrita al pie. Sirve como imagen de referencia del Sudario, no del incendio de 1997."};
Object.assign(ALT,{"prudencia": "Tres cabezas humanas de edades distintas, un anciano de perfil con gorro rojo, un hombre maduro de frente y un joven de perfil, sobre tres cabezas de lobo, león y perro, bajo un lema latino escrito en arco sobre fondo oscuro.", "tiz_autorretrato": "Autorretrato de Tiziano anciano, de perfil, con gorro negro, barba blanca y ropa oscura, sosteniendo un pincel.", "tiz_misericordia": "La Virgen de pie abre su manto sobre un grupo de fieles arrodillados; entre ellos, retratos de la familia de Tiziano.", "collaert_sol": "Grabado: Apolo como dios del Sol, de pie sobre un carro, con el monstruo de tres cabezas a sus pies.", "quellinus_friso": "Grabado de un friso: un niño entre follaje y una gran flor, una esfinge alada recostada y una cabeza triple de lobo, león y perro que brota del acanto.", "prudenza_va": "Relieve en piedra gris: un busto con tres rostros, de anciano, adulto y joven, sobre una cartela con la palabra PRVDENZA.", "courbet_encuentro": "Tres hombres se encuentran en un camino rural: dos caballeros, uno con el sombrero en la mano, saludan a un caminante con mochila y bastón que sostiene su sombrero con la cabeza alta; un perro entre ellos.", "leonardo_cena": "Trece hombres sentados del mismo lado de una mesa larga en una sala con tres ventanas; el del centro, solo y con los brazos abiertos, y los demás agrupados de tres en tres con gestos agitados.", "weyden_magos": "Tres reyes con ropas lujosas, uno arrodillado, miran hacia un niño rodeado de rayos dorados que flota en el cielo sobre un paisaje con una ciudad.", "maffei_judit": "Una joven sostiene una espada y una fuente con la cabeza cortada de un hombre con barba; detrás, dos figuras.", "johannes_hamburgo": "Fotografía antigua de un relieve tallado: la cabeza cortada de san Juan Bautista, con barba y cabello rizado, en el centro de una fuente redonda rodeada por una inscripción, con un ángel, un águila y otros animales en las esquinas.", "oton3_naim": "Miniatura sobre fondo dorado: Cristo y sus discípulos ante un féretro con un joven que se incorpora; arriba, una ciudad amurallada flota en el vacío."});
const altDe=p=>ALT[p.img]||p.alt||p.n;
window.ATLAS_ALT=altDe;
ESTRATOS.forEach(e=>{const st=new Set(e.nodos),vis=new Set();e.enlaces=MAPAS.flatMap(m=>m.enlaces).filter(l=>{const k=[l.source,l.target].sort().join("|");if(!st.has(l.source)||!st.has(l.target)||vis.has(k))return false;vis.add(k);return true;});});
const GRADO={};MAPAS.flatMap(m=>m.enlaces).forEach(l=>{GRADO[l.source]=(GRADO[l.source]||0)+1;GRADO[l.target]=(GRADO[l.target]||0)+1;});CRUCES.forEach(c=>{GRADO[c.de[1]]=(GRADO[c.de[1]]||0)+1;GRADO[c.a[1]]=(GRADO[c.a[1]]||0)+1;});
const AFLORA={};ESTRATOS.forEach((e,i)=>e.nodos.forEach(id=>(AFLORA[id]=AFLORA[id]||[]).push(i)));
const MAPA_DE={};MAPAS.forEach(m=>m.nodos.forEach(id=>(MAPA_DE[id]=MAPA_DE[id]||[]).push(m)));
const GESTOS={A:"A · contra todas las imágenes",B:"B · contra congelar, no contra las imágenes",C:"C · contra las imágenes del adversario",D:"D · rompe sin saberlo, por cuidar",E:"E · se burla de unos y otros"};
const TIPOS={termino:"Concepto",obra:"Obra",proyecto:"Exposición o proyecto"};
const esc=t=>String(t??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* ---------- formas de nodo (compartidas) ---------- */
function forma(sel,escala=1,tieneFrag=new Set()){
  sel.each(function(d){const s=d3.select(this);s.selectAll("*").remove();
    if(d.t==="termino"){const r=(d.centro?26:16)*escala;s.append("circle").attr("r",r).style("fill",d.centro?"var(--texto)":"var(--hoja)").style("stroke","var(--texto)").attr("stroke-width",1.2);}
    else if(d.t==="obra"){const w=(d.frag?26:38)*escala;s.append("rect").attr("x",-w/2).attr("y",-w*.38).attr("width",w).attr("height",w*.76).style("fill",d.img?`url(#p-${d.id}-${escala})`:"var(--panel)").style("stroke","var(--texto)").attr("stroke-width",1);}
    else{const r=16*escala;s.append("path").attr("d",`M0,${-r}L${r},0L0,${r}L${-r},0Z`).style("fill","var(--hoja)").style("stroke","var(--texto)");}
    if(tieneFrag.has(d.id)){s.append("circle").attr("r",27*escala).attr("fill","none").style("stroke","var(--tenue)").attr("stroke-dasharray","2 2");}
    s.append("text").attr("y",(d.centro?42:30)*escala).attr("text-anchor","middle").text(d.n).style("font-size",d.centro?"13px":null);
  });
}
function marcadores(svg,sufijo){
  const defs=svg.append("defs");
  [["fin","var(--texto)","M0,-4L8,0L0,4Z"],["ini","var(--texto)","M8,-4L0,0L8,4Z"],["finL","var(--litigio)","M0,-4L8,0L0,4Z"],["iniL","var(--litigio)","M8,-4L0,0L8,4Z"]].forEach(([id,c,p])=>{
    defs.append("marker").attr("id",id+sufijo).attr("viewBox","0 -5 8 10").attr("refX",id.startsWith("ini")?0:8).attr("refY",0).attr("markerWidth",7).attr("markerHeight",7).attr("orient","auto").append("path").attr("d",p).style("fill",c);});
}
function estiloEnlace(sel,sufijo){
  sel.style("stroke",l=>l.lit?"var(--litigio)":(l.contiene?"var(--tenue)":COLOR_T[l.source.t]||"var(--texto)")).attr("stroke-opacity",l=>l.contiene?.55:.6).attr("stroke-width",l=>l.contiene?.75:.95)
   .attr("stroke-dasharray",l=>l.lit?"5 4":null)
   .attr("marker-end",l=>l.contiene?null:(l.lit?`url(#finL${sufijo})`:`url(#fin${sufijo})`)).attr("marker-start",l=>l.dir==="bi"?(l.lit?`url(#iniL${sufijo})`:`url(#ini${sufijo})`):null);
}
const radio=n=>n.centro?30:(n.t==="termino"?20:(n.frag?16:24));
function borde(a,b,f=1){const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1;return [a.x+dx/d*radio(a)*f,a.y+dy/d*radio(a)*f,b.x-dx/d*radio(b)*f,b.y-dy/d*radio(b)*f];}
const idDe=v=>v.id||v;


const COLOR_T={termino:"#2a9d8f",obra:"#d9744f",proyecto:"#7a6ad8"};
const rDib=d=>d._R||rPunto(d);const rPunto=d=>d.centro?11:Math.min(9,3.2+Math.sqrt(GRADO[d.id]||1)*1.6)*(d.frag?.75:1);
function hashGiro(id){let h=0;for(const ch of id)h=(h*31+ch.charCodeAt(0))|0;return ((Math.abs(h)%9)-4)*.5;}
/* títulos largos en dos o tres líneas, para que no se corten en el borde; el nombre completo queda en la ficha */
function lineasTitulo(n){if(n.length<=24)return [n];const tope=Math.max(16,Math.min(28,Math.ceil(n.length/2)+3)),L=[""];
  n.split(" ").forEach(p=>{const u=L[L.length-1];if(u&&(u+" "+p).length>tope)L.push(p);else L[L.length-1]=u?u+" "+p:p;});
  return L.length>3?[L[0],L[1],L[2]+"…"]:L;}
function formaFoto(sel,k=1){sel.each(function(d){const s=d3.select(this);s.selectAll("*").remove();const c=COLOR_T[d.t]||"#888";
  s.classed("centro",!!d.centro).classed("es-termino",d.t==="termino");
  if(d.t==="termino"){const fs=(d.centro?14:11.5)*k,w=Math.max(40,d.n.length*fs*.56+18*k),h=(d.centro?28:21)*k;
    const f=s.append("g").attr("class","foto tag");
    f.append("rect").attr("x",-w/2).attr("y",-h/2).attr("width",w).attr("height",h).attr("rx",h/2).attr("fill",d.centro?"var(--texto)":"#ffffff").attr("stroke",c).attr("stroke-width",d.centro?0:1.2);
    f.append("text").attr("class","tagtxt").attr("y",fs*.36).attr("text-anchor","middle").style("font-size",fs+"px").style("fill",d.centro?"#ffffff":"var(--texto)").text(d.n);
    d._w=w/2;d._h=h/2;return;}
  const base=(d.frag?46:54+Math.min(30,(GRADO[d.id]||0)*3))*k,w=base,h=base*.82,b=0;
  const f=s.append("g").attr("class","foto");
  if(d.img&&IMG[d.img]){
    f.append("rect").attr("class","marco sin-marco").attr("x",-w/2).attr("y",-h/2).attr("width",w).attr("height",h).attr("rx",3).attr("fill","transparent").attr("stroke",d.t==="proyecto"?c:"none").attr("stroke-width",d.t==="proyecto"?4:0);
    f.append("image").attr("href",mini(IMG[d.img])).attr("x",-w/2).attr("y",-h/2).attr("width",w).attr("height",h).attr("preserveAspectRatio","xMidYMid slice");
  }else{
    f.append("rect").attr("class","marco").attr("x",-w/2).attr("y",-h/2).attr("width",w).attr("height",h).attr("rx",3).attr("fill","#edeff2").attr("stroke",d.t==="proyecto"?c:"none").attr("stroke-width",d.t==="proyecto"?1.2:0);
    const t=d.n.length>22?d.n.slice(0,20)+"…":d.n;f.append("text").attr("class","phtxt").attr("y",3).attr("text-anchor","middle").style("font-size",(10*k)+"px").style("fill","#5f5c57").text(t);
    if(d.pend)f.append("text").attr("class","phtxt").attr("y",3+10*k).attr("text-anchor","middle").style("font-size",(8*k)+"px").style("fill","#5f5c57").text("pendiente de permiso");
  }
  const cap=s.append("text").attr("class","cap").attr("y",h/2+13*k).attr("text-anchor","middle"),LT=lineasTitulo(d.n);if(d.co&&soloCo&&!d.frag&&d.fecha)LT.push(d.fecha);/* en el recorrido colombiano la fecha va a la vista */LT.forEach((t,i)=>cap.append("tspan").attr("x",0).attr("dy",i?"1.15em":0).text(t));d._lt=LT;
  d._w=w/2;d._h=h/2;});}
function lineaFoto(l){const a=l.source,b=l.target,dx=b.x-a.x,dy=b.y-a.y;
  const cut=(n,sg)=>{const hw=(n._w||14)+3,hh=(n._h||14)+3;const t=Math.min(Math.abs(dx)>1e-6?hw/Math.abs(dx):1e9,Math.abs(dy)>1e-6?hh/Math.abs(dy):1e9);return [n.x+sg*dx*t,n.y+sg*dy*t];};
  const [x1,y1]=cut(a,1),[x2,y2]=cut(b,-1),mx=(x1+x2)/2-(y2-y1)*.1,my=(y1+y2)/2+(x2-x1)*.1;
  return `M${x1},${y1}Q${mx},${my} ${x2},${y2}`;}
function formaPunto(sel){sel.each(function(d){const s=d3.select(this);s.selectAll("*").remove();const c=COLOR_T[d.t]||"#888",r=rPunto(d);
  s.classed("centro",!!d.centro);
  s.append("circle").attr("class","brillo").attr("r",r*2).attr("fill",c);
  if(d.img&&IMG[d.img]&&!d.centro){const R=Math.max(13,r*1.9);s.select(".brillo").attr("r",R*1.5);
    s.append("image").attr("href",mini(IMG[d.img])).attr("x",-R).attr("y",-R).attr("width",2*R).attr("height",2*R).attr("preserveAspectRatio","xMidYMid slice").attr("clip-path","url(#clip-redondo)");
    s.append("circle").attr("class","punto").attr("r",R).attr("fill","none").attr("stroke",c).attr("stroke-width",2);d._R=R;}
  else{s.append("circle").attr("class","punto").attr("r",r).attr("fill",d.centro?"var(--texto)":c).attr("stroke","var(--hoja)").attr("stroke-width",1.2);d._R=r;}
  s.append("text").attr("y",-d._R-7).attr("text-anchor","middle").text(d.n);});}
function lineaPunto(l){const a=l.source,b=l.target,dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,ra=rDib(a)+2,rb=rDib(b)+4;
  return `M${a.x+dx/d*ra},${a.y+dy/d*ra}L${b.x-dx/d*rb},${b.y-dy/d*rb}`;}
/* ---------- modo mapa ---------- */
["salcedo","munoz","munoz-rostro"].forEach(i=>{if(P[i])P[i].co=true;});Object.keys(P).forEach(i=>{if(i.startsWith("co_"))P[i].co=true;});
let soloCo=false;const entraCo=id=>P[id].co||P[id].t==="termino";
function ponerCo(on){soloCo=on;const b=document.getElementById("b-co");b.hidden=!mapa.colombia;b.setAttribute("aria-pressed",on);}
let mapa=MAPAS[0], abiertos=new Set(), soloLit=false, sel=null, modo="mapa";
let porAcomodar=null;
const svg=d3.select("#grafo"), W=()=>svg.node().clientWidth||800, H=()=>svg.node().clientHeight||600;
marcadores(svg,"");
const g=svg.append("g"); let encuadre=d3.zoomIdentity,animTok=0;const MOV=()=>!matchMedia("(prefers-reduced-motion: reduce)").matches;const zoom=d3.zoom().scaleExtent([.12,4]).clickDistance(8).on("zoom",e=>{if(e.sourceEvent)porAcomodar=null;moviendo();pintarZoom(e.transform,e.sourceEvent&&e.sourceEvent.type==="wheel");}); svg.call(zoom);
/* fluidez (2026-12-10): mientras el mapa se mueve se apagan sombras y reacciones al cursor; la rueda se desliza en vez de saltar */
let espMov,enMov=false;function moviendo(){if(!enMov){enMov=true;svg.classed("moviendo",true);}clearTimeout(espMov);espMov=setTimeout(()=>{enMov=false;svg.classed("moviendo",false);},160);}
let zVis=d3.zoomIdentity,zMeta=zVis,zCuadro=0,zT=0;
function pintarZoom(T,suave){zMeta=T;if(!suave||!MOV()){cancelAnimationFrame(zCuadro);zCuadro=0;zVis=T;g.attr("transform",T);return;}
  if(zCuadro)return;zT=performance.now();const paso=t=>{const f=1-Math.exp(-Math.max(8,t-zT)/45);zT=t;const k=zVis.k+(zMeta.k-zVis.k)*f,x=zVis.x+(zMeta.x-zVis.x)*f,y=zVis.y+(zMeta.y-zVis.y)*f;
    const fin=Math.abs(zMeta.x-x)<.3&&Math.abs(zMeta.y-y)<.3&&Math.abs(zMeta.k-k)<.0005;zVis=fin?zMeta:d3.zoomIdentity.translate(x,y).scale(k);g.attr("transform",zVis);moviendo();zCuadro=fin?0:requestAnimationFrame(paso);};
  zCuadro=requestAnimationFrame(paso);}
svg.append("defs").html('<clipPath id="clip-redondo" clipPathUnits="objectBoundingBox"><circle cx=".5" cy=".5" r=".5"/></clipPath>');const gS=g.append("g");{const rnd=d3.randomLcg(7);for(let i=0;i<140;i++)gS.append("circle").attr("class","estrella").attr("cx",rnd()*1400-200).attr("cy",rnd()*900-150).attr("r",rnd()*1.1+.2).attr("opacity",rnd()*.35+.08);}
const gL=g.append("g"), gN=g.append("g");
const sim=d3.forceSimulation().force("charge",d3.forceManyBody().strength(-520)).force("link",d3.forceLink().id(d=>d.id).distance(l=>l.contiene?60:130).strength(.5)).force("col",d3.forceCollide(d=>Math.hypot(d._w||14,d._h||14)*.85+(soloCo&&d.co?18:8))).force("x",d3.forceX(()=>W()/2).strength(.07)).force("y",d3.forceY(()=>H()/2).strength(.09));
const cache={};
function datosMapa(m){
  if(!cache[m.id]){const nodos=m.nodos.map(id=>({...P[id],centro:id===m.centro}));const L=m.enlaces.map(l=>({...l}));
    nodos.filter(n=>n.frag).forEach(n=>L.push({source:n.frag,target:n.id,dir:"uni",tipo:"contiene",contiene:true,lit:false,nota:"Fragmento"}));
    cache[m.id]={nodos,L,byId:Object.fromEntries(nodos.map(n=>[n.id,n])),tieneFrag:new Set(nodos.filter(n=>n.frag).map(n=>n.frag))};}
  return cache[m.id];
}
function visibles(){const D=datosMapa(mapa);const nodes=D.nodos.filter(n=>(!n.frag||abiertos.has(n.frag))&&(!soloCo||entraCo(n.id)));const ids=new Set(nodes.map(n=>n.id));
  let links=D.L.filter(l=>ids.has(idDe(l.source))&&ids.has(idDe(l.target)));if(soloLit)links=links.filter(l=>l.lit||l.contiene);return {nodes,links,D};}
let linkSel,nodeSel,nuevoMapa=true,aire=1;/* aire: cuánto más grande que el lienzo es el espacio del montaje cuando hay muchas piezas */
let tope=100;/* las piezas no quedan debajo de los botones */
function medirAire(n){const ct=document.querySelector("#modo-mapa .ctrl")?.getBoundingClientRect();tope=ct&&ct.height?Math.min(H()*.3,Math.max(100,ct.bottom-svg.node().getBoundingClientRect().top+42)):100;aire=Math.max(1,Math.sqrt(n*10300/(W()*H())));const k=1/aire;encuadre=d3.zoomIdentity.translate(W()/2*(1-k),H()/2*(1-k)).scale(k);}
/* lleva el concepto central al centro real del lienzo y mueve las demás piezas con él; devuelve cuánto se movió (2026-12-10) */
function alCentro(){const D=datosMapa(mapa),c=D.byId[mapa.centro];if(!c||c.x==null)return [0,0];const dx=W()/2-c.x,dy=H()/2-c.y;
  D.nodos.forEach(n=>{if(n.x==null)return;n.x+=dx;n.y+=dy;if(n.fx!=null){n.fx+=dx;n.fy+=dy;}});return [dx,dy];}
function recentrar(){if(!nodeSel||!svg.node().clientWidth)return;porAcomodar=null;
  if(mapa.radial){svg.transition().duration(MOV()?650:0).call(zoom.transform,encuadre);return;}
  medirAire(nodeSel.size());const T=d3.zoomTransform(svg.node()),[dx,dy]=alCentro();tick();
  svg.interrupt().call(zoom.transform,T.translate(-dx,-dy));/* el salto no se ve: se compensa y luego se desliza */
  svg.transition().duration(MOV()?650:0).call(zoom.transform,encuadre);sim.alpha(.2).restart();}
function dibujar(){
  const {nodes,links,D}=visibles(); const c=D.byId[mapa.centro]; if(c.x==null){c.fx=W()/2;c.fy=H()/2;}else if(nuevoMapa&&!mapa.radial)alCentro();
  linkSel=gL.selectAll("path").data(links,l=>idDe(l.source)+">"+idDe(l.target)).join("path").attr("class",l=>"enl"+(l.lit?" lit":"")).attr("marker-end",null);
  linkSel.selectAll("title").data(l=>[l]).join("title").text(l=>`${l.tipo}${l.nota?" · "+l.nota:""}`);
  nodeSel=gN.selectAll("g.nodo").data(nodes,d=>d.id).join(en=>{const e=en.append("g").attr("class","nodo").attr("tabindex",0).attr("role","button");
      e.each(function(d){if(d.frag&&d.x==null){const p=D.byId[d.frag];d.x=(p.x||W()/2)+20;d.y=(p.y||H()/2)+20;}});return e;})
    .call(formaFoto,1).attr("aria-label",d=>d.n).on("mouseenter",function(){if(enMov)return;const n=this;d3.select(n).raise();requestAnimationFrame(()=>n.classList.add("sobre"));/* la clase va un cuadro después de subir la pieza, para que la ampliación se anime (2026-12-10) */}).on("mouseleave",function(){this.classList.remove("sobre");})
    .on("click",(e,d)=>elegir(d.id)).on("keydown",(e,d)=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();elegir(d.id);}})
    .call(d3.drag().clickDistance(8).filter(e=>!(mapa.radial&&e.pointerType&&e.pointerType!=="mouse")&&!e.button)
      .on("start",(e,d)=>{if(mapa.radial){arrastreRadial.inicio(d);return;}if(!e.active)sim.alphaTarget(.22).restart();d.fx=d.x;d.fy=d.y;})
      .on("drag",(e,d)=>{if(mapa.radial){arrastreRadial.mover(d,e.x,e.y);return;}d.fx=e.x;d.fy=e.y;d.x=e.x;d.y=e.y;tick();})
      .on("end",(e,d)=>{if(mapa.radial){arrastreRadial.fin(d);return;}if(!e.active)sim.alphaTarget(0);}));
  svg.classed("denso",nodes.length>60);
  if(mapa.radial){sim.stop();sim.on("tick",null);layoutRadial(nodes,links);return;}
  medirAire(nodes.length);if(nuevoMapa)svg.call(zoom.transform,encuadre);
  nodes.forEach((n,i)=>{if(n.x==null&&!n.centro){const a=i*2.4;n.x=W()/2+Math.cos(a)*W()*.3;n.y=H()/2+Math.sin(a)*H()*.3;}});
  sim.nodes(nodes).on("tick",tick).on("end",()=>acomodar()); sim.force("link").links(links); sim.alpha(nuevoMapa?.85:.35).restart(); nuevoMapa=false; resaltar();
}
/* arrastre fluido en los montajes radiales (2026-12-10): al mover un grupo, sus piezas lo siguen con un leve retraso;
   al mover una pieza, sus vecinas se inclinan hacia ella y, al soltar, vuelven a su lugar. Solo se redibuja lo que se mueve */
const arrastreRadial=(()=>{let st=null,raf=0;
  const paso=()=>{raf=0;if(!st)return;let quieto=true;moviendo();
    st.mov.forEach(m=>{const tx=m.hx+st.dx*m.f,ty=m.hy+st.dy*m.f,ax=(tx-m.n.x)*.28,ay=(ty-m.n.y)*.28;
      if(Math.abs(ax)>.15||Math.abs(ay)>.15)quieto=false;m.n.x=m.n.fx=m.n.x+ax;m.n.y=m.n.fy=m.n.y+ay;});
    st.nSel.attr("transform",d=>`translate(${d.x},${d.y})`);st.lSel.attr("d",lineaFoto);
    if(!quieto||st.activo)raf=requestAnimationFrame(paso);else st=null;};
  const pedir=()=>{if(!raf)raf=requestAnimationFrame(paso);};
  return{
    inicio(d){if(st&&st.activo)return;cancelAnimationFrame(raf);raf=0;
      const {links}=visibles(),grupo=!!d._r&&!d.centro,mov=[],vistos=new Set([d.id]);
      links.forEach(l=>{const a=l.source,b=l.target;if(typeof a!=="object"||typeof b!=="object")return;
        let o=null;if(a.id===d.id)o=b;else if(b.id===d.id)o=a;if(!o||vistos.has(o.id)||o.centro)return;
        if(grupo){if(a.id===d.id){vistos.add(o.id);mov.push({n:o,hx:o.x,hy:o.y,f:1});}}
        else if(!o._r){vistos.add(o.id);mov.push({n:o,hx:o.x,hy:o.y,f:.22});}});
      const ids=new Set([...vistos]);
      st={d,activo:true,grupo,x0:d.x,y0:d.y,dx:0,dy:0,mov,
        nSel:nodeSel.filter(n=>ids.has(n.id)),lSel:linkSel.filter(l=>ids.has(idDe(l.source))||ids.has(idDe(l.target)))};},
    mover(d,x,y){if(!st||st.d!==d)return;d.x=d.fx=x;d.y=d.fy=y;st.dx=x-st.x0;st.dy=y-st.y0;pedir();},
    fin(d){if(!st||st.d!==d)return;st.activo=false;
      if(st.grupo)st.mov.forEach(m=>{m.hx+=st.dx;m.hy+=st.dy;});/* el grupo se queda donde se suelta, con sus piezas */
      st.dx=0;st.dy=0;pedir();/* las vecinas regresan a su sitio */}
  };})();
/* lámina grande: los conceptos en un óvalo alrededor del centro y sus piezas en anillos alrededor de cada concepto */
function layoutRadial(nodes,links){const cx=W()/2,cy=H()/2,by=Object.fromEntries(nodes.map(n=>[n.id,n]));
  links.forEach(l=>{if(typeof l.source!=="object")l.source=by[l.source]||l.source;if(typeof l.target!=="object")l.target=by[l.target]||l.target;});
  const hubs=nodes.some(n=>n.hub)?nodes.filter(n=>n.hub&&!n.centro):nodes.filter(n=>n.t==="termino"&&!n.centro);const RX=780,RY=540;
  /* en pantallas verticales los grupos se apilan en dos columnas, en el orden del libro, y no en una elipse horizontal (2026-12-09) */
  /* en montajes en árbol (como el Orbis), con muchos grupos o en pantalla vertical, los grupos van en rejilla, en el orden del libro; las columnas se eligen
     según la forma del lienzo para que todo quepa al mayor tamaño posible, en computadora o en celular (2026-12-09) */
  const CW=430,CH=420,arbol=links.length<=nodes.length*1.05,vert=arbol&&(hubs.length>=8||(H()>W()*1.05&&hubs.length>3));let cols=1;
  if(vert){let best=0;for(let k=1;k<=hubs.length;k++){const r=Math.ceil(hubs.length/k),s=Math.min(W()/(k*CW+140),H()/(r*CH+260));if(s>best){best=s;cols=k;}}
    if(H()>W()*1.05)cols=Math.min(2,hubs.length);}
  const filas=Math.ceil(hubs.length/cols);
  const c=nodes.find(n=>n.centro);c.x=c.fx=cx;c.y=c.fy=vert?0:cy;
  hubs.forEach((h,i)=>{const a=vert?-Math.PI/2:-Math.PI/2+i*2*Math.PI/hubs.length;
    if(vert){const f=Math.floor(i/cols),enFila=f<filas-1?cols:hubs.length-f*cols;h.x=h.fx=cx+(i%cols-(enFila-1)/2)*CW;h.y=h.fy=260+f*CH;}else{h.x=h.fx=cx+RX*Math.cos(a);h.y=h.fy=cy+RY*Math.sin(a);}h._a=a;
    const hijos=links.filter(l=>idDe(l.source)===h.id).map(l=>by[idDe(l.target)]).filter(Boolean);
    let k=0,ring=0;while(k<hijos.length){const r=88+ring*74,cap=Math.floor(2*Math.PI*r/66);
      const n=Math.min(cap,hijos.length-k);for(let j=0;j<n;j++){const b=a+Math.PI/2+j*2*Math.PI/n+(ring%2?Math.PI/n:0);const d=hijos[k+j];d.x=d.fx=h.x+r*Math.cos(b);d.y=d.fy=h.y+r*Math.sin(b);}
      k+=n;ring++;}h._r=88+Math.max(0,ring-1)*74;});
  nodes.filter(n=>n.x==null||isNaN(n.x)).forEach((n,i)=>{if(vert){n.x=n.fx=cx+(i+1)*150;n.y=n.fy=c.y;}else{n.x=n.fx=cx+(i-.5)*140;n.y=n.fy=cy+120;}});
  nuevoMapa=false;
  /* transiciones (2026-12-09): los grupos brotan desde el centro y las piezas desde su grupo; el encuadre se acerca con suavidad */
  const tok=++animTok,dur=MOV()?900:0;
  if(dur){const hubDe={};links.forEach(l=>{const a=by[idDe(l.source)],b=by[idDe(l.target)];if(a&&b&&hubs.includes(a))hubDe[b.id]=a;});
    nodes.forEach(n=>{n._tx=n.x;n._ty=n.y;const o=n.centro?n:hubs.includes(n)?c:(hubDe[n.id]||c);n._ox=o===n?n.x:(o._tx??o.x);n._oy=o===n?n.y:(o._ty??o.y);});
    nodes.forEach(n=>{n.x=n.fx=n._ox;n.y=n.fy=n._oy;});
    const t=d3.timer(el=>{if(tok!==animTok){t.stop();return;}moviendo();const p=Math.min(1,el/dur),e=d3.easeCubicOut(p);
      nodes.forEach(n=>{const q=n.centro||hubs.includes(n)?e:d3.easeCubicOut(Math.max(0,Math.min(1,(el-dur*.25)/(dur*.75))));n.x=n.fx=n._ox+(n._tx-n._ox)*q;n.y=n.fy=n._oy+(n._ty-n._oy)*q;});
      tick();if(p>=1&&el>=dur){nodes.forEach(n=>{n.x=n.fx=n._tx;n.y=n.fy=n._ty;});tick();t.stop();}});}
  tick();resaltar();
  const encuadrar=T=>{encuadre=T;(dur?svg.transition().duration(dur).ease(d3.easeCubicOut):svg).call(zoom.transform,T);};
  const xs=nodes.map(n=>n._tx??n.x),ys=nodes.map(n=>n._ty??n.y),x0=Math.min(...xs)-70,x1=Math.max(...xs)+70,y0=Math.min(...ys)-90,y1=Math.max(...ys)+95;
  if(vert){const pad=(document.querySelector("#lienzo .ctrl")?.offsetHeight||40)+18,alto=H()-pad,port=H()>W()*1.05;
    const k=Math.max(.12,Math.min(1,port?W()/(x1-x0):Math.min(W()/(x1-x0),alto/(y1-y0))));
    encuadrar(d3.zoomIdentity.translate(W()/2-k*(x0+x1)/2,pad-k*y0+(port?0:Math.max(0,(alto-k*(y1-y0))/2))).scale(k));return;}
  const k=Math.max(.12,Math.min(1,Math.min(W()/(x1-x0),H()/(y1-y0))));
  encuadrar(d3.zoomIdentity.translate(W()/2-k*(x0+x1)/2,H()/2-k*(y0+y1)/2).scale(k));}
/* al elegir un grupo en un montaje radial, el lienzo se acerca a él; el centro devuelve el encuadre completo (2026-12-09) */
function acercar(id){if(!mapa||!mapa.radial||!nodeSel)return;const n=nodeSel.data().find(d=>d.id===id);if(!n)return;
  const tr=MOV()?svg.transition().duration(650).ease(d3.easeCubicInOut):svg;
  if(n.centro){tr.call(zoom.transform,encuadre);return;}if(!n._r)return;
  const k=Math.max(.2,Math.min(1.6,Math.min(W(),H())/(2*n._r+200)));tr.call(zoom.transform,d3.zoomIdentity.translate(W()/2-k*n.x,H()/2-k*n.y).scale(k));}
/* la pieza elegida se ve entera: el mapa se desliza lo justo, sin cambiar el acercamiento. Si alguien mueve el mapa a mano, se respeta (2026-12-10) */
function acomodar(){const id=porAcomodar;if(!id||id!==sel||modo!=="mapa"||!nodeSel)return;const n=nodeSel.data().find(d=>d.id===id);if(!n||n.centro||n._r)return;
  const T=d3.zoomTransform(svg.node()),k=T.k,foto=n.t!=="termino",f=foto?1.9:1,lt=n._lt||[],m=10;
  const hw=Math.max(n._w*f,...lt.map(t=>t.length*3.2))*k+m,ar=n._h*f*k+m,ab=(foto?Math.max(n._h*f,n._h+66+(lt.length-1)*14):n._h)*k+m;
  let izq=0,der=W(),sup=(document.querySelector("#modo-mapa .ctrl")?.offsetTop||0)+(document.querySelector("#modo-mapa .ctrl")?.offsetHeight||40),inf=H();
  const c=document.getElementById("cons");
  if(c.classList.contains("hoja-movil")&&!c.classList.contains("hoja-plegada")){/* en celular, la hoja de la ficha tapa la parte de abajo */
    const r=svg.node().getBoundingClientRect(),hoja=innerHeight-57-document.getElementById("ficha").offsetHeight-r.top,cab=(document.querySelector("header")?.getBoundingClientRect().bottom||0)-r.top,pide=ar+ab;let s2=Math.max(sup,cab),i2=Math.min(inf,hoja);
    const falta=pide-(i2-s2);
    if(falta>0&&hoja-cab>=pide){const d=Math.ceil(hoja<inf?falta:-falta);scrollBy({top:d,behavior:MOV()?"smooth":"auto"});s2=Math.max(sup,cab+d);i2=Math.min(inf,hoja+d);}
    if(i2-s2>=pide-1){sup=s2;inf=i2;}}
  const x=T.applyX(n.x),y=T.applyY(n.y),ajuste=(p,a,b,lo,hi)=>a+b>hi-lo?(lo+hi+a-b)/2-p:Math.max(lo+a,Math.min(hi-b,p))-p;
  const dx=ajuste(x,hw,hw,izq,der),dy=ajuste(y,ar,ab,sup,inf);if(Math.hypot(dx,dy)<1)return;
  (MOV()?svg.transition().duration(450).ease(d3.easeCubicOut):svg).call(zoom.transform,d3.zoomIdentity.translate(T.x+dx,T.y+dy).scale(k));}
function tick(){const w=W(),ex=w*(aire-1)/2,ey=H()*(aire-1)/2;if(!mapa.radial)nodeSel.each(d=>{d.x=Math.max(90-ex,Math.min(w+ex-90,d.x));d.y=Math.max(tope-ey,Math.min(H()+ey-78,d.y));});
  linkSel.attr("d",lineaFoto);
  nodeSel.attr("transform",d=>`translate(${d.x},${d.y})`);}
function resaltar(){if(!nodeSel)return;const v=new Set([sel]);visibles().links.forEach(l=>{const a=idDe(l.source),b=idDe(l.target);if(a===sel)v.add(b);if(b===sel)v.add(a);});
  const neutro=!sel||sel===mapa.centro;
  nodeSel.classed("atenuado",d=>!neutro&&!v.has(d.id)).classed("sel",d=>d.id===sel)
    .classed("etq",d=>neutro?(soloCo||(GRADO[d.id]||0)>=4):v.has(d.id));
  linkSel.classed("foco",l=>!neutro&&(idDe(l.source)===sel||idDe(l.target)===sel))
    .attr("marker-end",l=>(!neutro&&(idDe(l.source)===sel||idDe(l.target)===sel)&&!l.contiene)?(l.lit?"url(#finL)":"url(#fin)"):null)
    .attr("marker-start",l=>(!neutro&&l.dir==="bi"&&(idDe(l.source)===sel||idDe(l.target)===sel))?(l.lit?"url(#iniL)":"url(#ini)"):null);
  linkSel.classed("atenuado",l=>!neutro&&idDe(l.source)!==sel&&idDe(l.target)!==sel);}
function abrirFicha(){if(modo==="pila"){document.getElementById("cons").classList.add("con-ficha");document.getElementById("b-cerrar-ficha").hidden=false;}}
function cerrarFicha(){document.getElementById("cons").classList.remove("con-ficha");document.getElementById("b-cerrar-ficha").hidden=true;}
document.getElementById("b-cerrar-ficha").addEventListener("click",cerrarFicha);
document.getElementById("ficha").addEventListener("error",e=>{if(e.target.tagName==="IMG")e.target.style.display="none";},true);
addEventListener("keydown",e=>{if(e.key==="Escape"&&document.getElementById("cons").classList.contains("con-ficha"))cerrarFicha();});
function elegir(id){sel=id;porAcomodar=id;setTimeout(acomodar,550);abrirFicha();
  if(modo==="mapa"){if(soloCo&&!entraCo(id)){ponerCo(false);dibujar();}acercar(id);const D=datosMapa(mapa);if(D.tieneFrag.has(id)&&!abiertos.has(id)){abiertos.add(id);dibujar();}else resaltar();}
  else marcarPila();
  ficha(P[id]);}
function cambiarMapa(id,selId){{const h="#constelacion/"+id;if(location.hash!==h)history.pushState(null,"",h);}ponerColorLam(id);document.getElementById("portada-atlas").hidden=true;document.getElementById("area-mapa").hidden=false;iniciado=true;mapa=MAPAS.find(m=>m.id===id);abiertos=new Set();soloLit=false;document.getElementById("b-litigio").setAttribute("aria-pressed",false);document.getElementById("b-frag").setAttribute("aria-pressed",false);
  gL.selectAll("*").remove();gN.selectAll("*").remove();nuevoMapa=true;animTok++;encuadre=d3.zoomIdentity;svg.interrupt().call(zoom.transform,d3.zoomIdentity);
  sel=selId||mapa.centro; ponerCo(!!mapa.colombia&&entraCo(sel)); ponerModo("mapa"); dibujar(); ficha(P[sel]); botonesMapa();}
function ficha(d){
  const rels=[];MAPAS.forEach(m=>m.enlaces.forEach(l=>{if(l.source===d.id||l.target===d.id)rels.push({...l,mapa:m});}));
  CRUCES.forEach(c=>{if(c.de[1]===d.id||c.a[1]===d.id)rels.push({source:c.de[1],target:c.a[1],dir:"uni",tipo:c.tipo,lit:!!c.lit,nota:c.nota,mapa:{nombre:c.lit?"falla entre estratos":"constelación entre estratos"}});});
  if(d.frag)rels.push({source:d.frag,target:d.id,dir:"uni",tipo:"contiene",contiene:true,mapa:MAPAS[0]});
  Object.values(P).filter(x=>x.frag===d.id).forEach(x=>rels.push({source:d.id,target:x.id,dir:"uni",tipo:"contiene",contiene:true,mapa:MAPAS[0]}));
  const fila=(k,v)=>v?`<dt>${k}</dt><dd>${esc(v)}</dd>`:"";
  const en=(MAPA_DE[d.id]||[]);
  document.getElementById("anuncio-ficha").textContent="Ficha: "+d.n;document.getElementById("ficha").innerHTML=`<span class="rot">${d.id===mapa.centro?"Centro · ":""}${d.frag?"Fragmento · ":""}${TIPOS[d.t]}</span>
   <h2>${esc(d.n)}</h2>
   ${d.t!=="termino"||d.img?`<button type="button" class="ver-grande" data-visor="${esc(d.id)}" aria-label="Ver ${esc(d.n)} en pantalla completa">${d.img?`<img loading="lazy" width="320" height="220" src="${IMG_G[d.img]||IMG[d.img]}" alt="${esc(altDe(d))}">`:(d.pend?`<div class="ph"><span><em>${esc(d.n)}</em><br>${TXT_PENDIENTE}</span></div>`:`<div class="ph">imagen por cargar</div>`)}<span class="ver-grande-et">Ver en pantalla completa</span></button>`:""}
   <dl>${fila("Referencia",d.ref)}${fila("Autor",d.autor)}${fila("Fecha",d.fecha)}${fila("Fuente",d.fuente)}${fila("Nota",d.nota)}${d.gesto?`<dt>Gesto según Latour</dt><dd>${esc(GESTOS[d.gesto])}${d.gestoNota?`<br><span style="color:var(--tenue)">${esc(d.gestoNota)}</span>`:""}<br><span style="color:var(--tenue);font-size:12px">Lectura provisional.</span></dd>`:""}${fila("Crédito",d.cred)}${d.cita?`<dt>Uso</dt><dd>Cita académica, imagen reducida. <a href="${esc(d.ver)}" target="_blank" rel="noopener noreferrer">Ver en ${esc(d.museo)} ↗</a></dd>`:""}${(AFLORA[d.id]||[]).length?`<dt>Estrato</dt><dd>${AFLORA[d.id].map(i=>`<span class="chip-est" style="--est:var(--${ESTRATOS[i].id})">${ROM[i]} · ${ESTRATOS[i].nombre}</span>`).join(" ")}</dd>`:""}${(AFLORA[d.id]||[]).length>1?`<dt>Afloramiento</dt><dd>Nachleben: pervive en ${AFLORA[d.id].length} estratos</dd>`:""}${fila("Relaciones",String(GRADO[d.id]||0))}</dl>
   <div><span class="rot">Aparece en ${en.length} ${en.length===1?"montaje":"montajes"}</span><div class="enmapas">${en.map(m=>`<button data-mapa="${m.id}" aria-pressed="${modo==="mapa"&&m.id===mapa.id}">${esc(m.nombre)}</button>`).join("")}</div>${SUBPAG[d.id]?`<a class="btn-sub" href="#${SUBPAG[d.id]}" style="display:inline-block;text-decoration:none">Abrir la subpágina de ${esc(d.n)} →</a>`:""}</div>
   <div><span class="rot">Relaciones (${rels.length})</span>
   <ul class="rel">${rels.map(l=>{const a=l.source,b=l.target;const otro=P[a===d.id?b:a];
     const fl=l.contiene?(a===d.id?"⊃":"⊂"):(l.dir==="bi"?"↔":(a===d.id?"→":"←"));
     return `<li><span class="fl">${fl}</span><span><button class="ir" data-ir="${otro.id}">${esc(otro.n)}</button> <em>${esc(l.tipo)}${l.lit?" · en tensión":""}${MAPAS.length>1&&!l.contiene?" · "+esc(l.mapa.nombre):""}</em>${l.nota&&!l.contiene?`<br><span style="color:var(--tenue)">${esc(l.nota)}</span>`:""}</span></li>`;}).join("")}</ul></div>`;
  document.querySelectorAll("#ficha [data-ir]").forEach(b=>b.addEventListener("click",()=>{const id=b.dataset.ir;if(modo==="mapa"&&!mapa.nodos.includes(id)){const m=(MAPA_DE[id]||[])[0];if(m){cambiarMapa(m.id,id);return;}}elegir(id);}));
  document.querySelectorAll("#ficha [data-mapa]").forEach(b=>b.addEventListener("click",()=>cambiarMapa(b.dataset.mapa,d.id)));
  document.querySelectorAll("#ficha [data-visor]").forEach(b=>b.addEventListener("click",()=>abrirVisor(P[b.dataset.visor],b)));
}
/* visor (2026-12-10): la imagen de la ficha, o su referencia si aún no hay permiso, en el centro y a pantalla completa. Se abre con clic o toque; se cierra con Esc, con un toque fuera o con el botón */
const visor=document.getElementById("visor");let visorOrigen=null;
function abrirVisor(d,origen){if(!visor||!d)return;visorOrigen=origen||null;
  const meta=[d.autor,d.fecha].filter(Boolean).map(esc).join(", ");
  document.getElementById("visor-cuerpo").innerHTML=(d.img?`<img src="${IMG_G[d.img]||IMG[d.img]}" alt="${esc(altDe(d))}">`:`<div class="visor-ref"><span class="rot">${d.pend?TXT_PENDIENTE:"Imagen por cargar"}</span><p class="visor-ref-tit">${esc(d.n)}</p>${meta?`<p>${meta}</p>`:""}${d.fuente?`<p>${esc(d.fuente)}</p>`:""}${d.der?`<p class="visor-der">${esc(d.der)}</p>`:""}${d.ver?`<p><a href="${esc(d.ver)}" target="_blank" rel="noopener noreferrer">Ver la ficha de origen ↗</a></p>`:""}</div>`)
    +`<p class="visor-pie"><b>${esc(d.n)}</b>${meta?" · "+meta:""}${d.cred?`<br><span>${esc(d.cred)}</span>`:""}</p>`;
  document.getElementById("visor-titulo").textContent=d.n;
  if(typeof visor.showModal==="function")visor.showModal();else visor.setAttribute("open","");}
if(visor){document.getElementById("visor-cerrar").addEventListener("click",()=>visor.close());
  visor.addEventListener("click",e=>{if(e.target===visor||e.target.id==="visor-cuerpo")visor.close();});
  visor.addEventListener("close",()=>{if(visorOrigen&&document.contains(visorOrigen))visorOrigen.focus();visorOrigen=null;});}
document.getElementById("b-litigio").addEventListener("click",e=>{soloLit=!soloLit;e.currentTarget.setAttribute("aria-pressed",soloLit);dibujar();});
document.getElementById("b-co").addEventListener("click",()=>{ponerCo(!soloCo);if(soloCo&&sel&&!entraCo(sel)){sel=mapa.centro;ficha(P[sel]);}dibujar();recentrar();});
document.getElementById("b-frag").addEventListener("click",e=>{const on=e.currentTarget.getAttribute("aria-pressed")!=="true";abiertos=on?new Set(datosMapa(mapa).tieneFrag):new Set();e.currentTarget.setAttribute("aria-pressed",on);dibujar();});
document.getElementById("b-reset").addEventListener("click",()=>{sel=mapa.centro;recentrar();ficha(P[sel]);resaltar();});
/* al cambiar el ancho del lienzo (pantalla completa, girar el celular) el mapa se vuelve a centrar */
let medida="",espReenc;
function reencuadrar(){const n=svg.node(),am=document.getElementById("cons").classList.contains("ampliado");if(!n.clientWidth||modo!=="mapa")return;
  const m=[n.clientWidth,am,am?Math.round(n.clientHeight/30):0].join();if(m===medida)return;const antes=medida;medida=m;if(!antes||!nodeSel)return;
  clearTimeout(espReenc);espReenc=setTimeout(()=>{if(modo!=="mapa")return;if(mapa.radial)dibujar();else recentrar();resaltar();},120);}
new ResizeObserver(reencuadrar).observe(svg.node());
function botonesMapa(){const c=document.getElementById("botones-mapas");c.innerHTML=MAPAS.map(m=>`<button data-m="${m.id}" style="--cb:${COLOR_LAM[m.id]}" aria-pressed="${modo==="mapa"&&m.id===mapa.id}">${esc(m.nombre)}</button>`).join("");
  c.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>cambiarMapa(b.dataset.m)));
  document.getElementById("b-palimpsesto").setAttribute("aria-pressed",modo==="pila");}
function ponerModo(m){if(m==="pila"&&modo!=="pila")sel=null;modo=m;document.getElementById("cons").classList.toggle("modo-pila",m==="pila");if(m!=="pila")cerrarFicha();if(m!=="pila"&&typeof terminarBarrido==="function")terminarBarrido();document.getElementById("lienzo").classList.toggle("en-pila",m==="pila");document.getElementById("modo-mapa").hidden=m!=="mapa";document.getElementById("modo-pila").hidden=m!=="pila";
  document.getElementById("titulo-mapa").textContent=m==="mapa"?mapa.nombre:"Palimpsesto de estratos";
  document.getElementById("ayuda-mapa").textContent=m==="mapa"
   ?(mapa.desc?mapa.desc+" ":"")+"Haz clic en una pieza para ver su ficha y resaltar las piezas con las que se relaciona. "+(mapa.nodos.some(id=>P[id]&&P[id].frag)?"Algunas obras tienen fragmentos (detalles recortados de la obra): se abren al elegir la obra o con el botón “Mostrar fragmentos”. ":"")+(mapa.nodos.some(id=>P[id]&&P[id].t==="obra"&&!P[id].img)?"Las obras sin imagen aparecen con su ficha; la imagen se cargará cuando haya permiso.":"")
   :"Cinco estratos, uno por época. Abajo lo más antiguo, arriba lo más reciente. Las curvas verdes son constelaciones entre épocas, las rojas punteadas son fallas y las líneas ámbar son afloramientos (Nachleben). Haz clic en una pieza o en una curva para leerla. “Ver como corte 3D” muestra los mismos estratos como capas que se pueden girar.";
  botonesMapa();}

/* ---------- palimpsesto ---------- */
const PW=900, PH=600; let fantasmas=false, posGlobal=null, ax=56, az=-28, sep=105, opac=.35, visiblesCapa=new Set(ESTRATOS.map(m=>m.id)), densidad=false, soloLam=false, foco=null;
function calcularGlobal(){
  const ids=[...new Set([...MAPAS.flatMap(m=>m.nodos),...ESTRATOS.flatMap(m=>m.nodos),...CRUCES.flatMap(c=>[c.de&&c.de[1],c.a&&c.a[1]].filter(Boolean))])].filter(id=>P[id]&&!P[id].frag);
  const nodos=ids.map(id=>({id}));const byId=Object.fromEntries(nodos.map(n=>[n.id,n]));
  const fijos={cuerpo:[300,330],archivo:[620,220],iconoclashT:[610,450],lengua:[170,140]};
  Object.entries(fijos).forEach(([id,[x,y]])=>{byId[id].fx=x;byId[id].fy=y;});
  const links=MAPAS.flatMap(m=>m.enlaces.filter(l=>byId[l.source]&&byId[l.target]).map(l=>({source:l.source,target:l.target})));
  const s=d3.forceSimulation(nodos).force("charge",d3.forceManyBody().strength(-260)).force("link",d3.forceLink(links).id(d=>d.id).distance(85)).force("col",d3.forceCollide(30)).force("x",d3.forceX(PW/2).strength(.03)).force("y",d3.forceY(PH/2).strength(.05)).stop();
  for(let i=0;i<400;i++)s.tick();
  posGlobal={};nodos.forEach(n=>posGlobal[n.id]={x:Math.max(50,Math.min(PW-50,n.x)),y:Math.max(50,Math.min(PH-40,n.y))});
}
function construirPila(){
  if(!posGlobal)calcularGlobal();
  const esc3=document.getElementById("escena");esc3.innerHTML="";
  ESTRATOS.forEach((m,i)=>{
    const capa=document.createElement("div");capa.className="capa";capa.style.setProperty("--est",`var(--${m.id})`);capa.dataset.m=m.id;esc3.appendChild(capa);
    const s=d3.select(capa).append("svg").attr("viewBox",`0 0 ${PW} ${PH}`);marcadores(s,"-"+m.id);
    const FL=soloLam?new Set(mapa.nodos):null;const nodos=m.nodos.filter(id=>!P[id].frag&&(!FL||FL.has(id))).map(id=>({...P[id],...posGlobal[id],centro:false}));const by=Object.fromEntries(nodos.map(n=>[n.id,n]));
    s.append("g").selectAll("circle").data(nodos).join("circle").attr("class","halo").attr("cx",d=>d.x).attr("cy",d=>d.y).attr("r",d=>12+(GRADO[d.id]||0)*5);
    const links=m.enlaces.filter(l=>by[l.source]&&by[l.target]).map(l=>({...l,source:by[l.source],target:by[l.target]}));
    s.append("g").selectAll("line").data(links).join("line").call(estiloEnlace,"-"+m.id).each(function(l){const [x1,y1,x2,y2]=borde(l.source,l.target,.8);d3.select(this).attr("x1",x1).attr("y1",y1).attr("x2",x2).attr("y2",y2);});
    s.append("g").selectAll("g").data(nodos).join("g").attr("class","nodo").attr("data-id",d=>d.id).attr("transform",d=>`translate(${d.x},${d.y})`).call(formaFoto,.72).on("click",(e,d)=>{e.stopPropagation();elegir(d.id);});
    const fant=Object.keys(AFLORA).filter(id=>!OCULTOS.has(id)&&!P[id].frag&&(!FL||FL.has(id))&&!m.nodos.includes(id)&&Math.min(...AFLORA[id])<i&&Math.max(...AFLORA[id])>i&&posGlobal[id]);
    const gf=s.append("g").selectAll("g").data(fant).join("g").attr("class","fantasma").attr("transform",id=>`translate(${posGlobal[id].x},${posGlobal[id].y})`);
    gf.append("circle").attr("r",15);gf.append("text").attr("y",30).attr("text-anchor","middle").text(id=>P[id].n);
    const etq=document.createElement("div");etq.className="etq";etq.textContent=`Estrato ${ROM[i]} · ${m.nombre} · ${nodos.length} piezas`;capa.appendChild(etq);
  });
  const cuenta={};ESTRATOS.forEach((m,i)=>m.nodos.forEach(id=>{if(!P[id].frag&&(!soloLam||mapa.nodos.includes(id)))(cuenta[id]=cuenta[id]||[]).push(i);}));
  Object.entries(cuenta).filter(([id,ls])=>ls.length>1&&posGlobal[id]).forEach(([id,ls])=>{const h=document.createElement("div");h.className="hilo";h.dataset.id=id;h.dataset.capas=ls.join(",");h.style.left=posGlobal[id].x+"px";h.style.top=posGlobal[id].y+"px";esc3.appendChild(h);});
  CRUCES.forEach((c,i)=>{const el=document.createElement("div");el.className="cruce"+(c.lit?" lit":"");el.dataset.i=i;el.title="Ver la relación";el.innerHTML='<span class="alto"></span>';
    el.addEventListener("pointerdown",e=>e.stopPropagation());el.addEventListener("click",e=>{e.stopPropagation();const n=nodoEn(e.clientX,e.clientY);if(n)elegir(n);else mostrarCruce(i);});esc3.appendChild(el);
    for(const k of [0,1]){const a=document.createElement("div");a.className="ancla";a.dataset.i=i;a.dataset.k=k;esc3.appendChild(a);}});
  const et=document.createElement("div");et.className="etq-cruce";et.id="etq-cruce";et.hidden=true;esc3.appendChild(et);
  pintarToggles();
  aplicarPila(); marcarPila();
}
function pintarToggles(){const tg=document.getElementById("toggles-capas");
  tg.innerHTML=ESTRATOS.map((m,i)=>{const vis=visiblesCapa.has(m.id);return `<span class="t-par${vis?"":" oculto"}" style="--est:var(--${m.id})"><button data-capa="${m.id}" class="t-est" aria-pressed="${foco===m.id}" title="Ir a este estrato: lo deja al frente y resalta sus relaciones con otras épocas">${ROM[i]} · ${m.nombre}</button><button class="t-ojo" data-ojo="${m.id}" aria-pressed="${vis}" title="${vis?"Ocultar":"Mostrar"} el estrato ${ROM[i]}" aria-label="${vis?"Ocultar":"Mostrar"} el estrato ${ROM[i]}">${vis?"◉":"○"}</button></span>`;}).join("");
  tg.querySelectorAll(".t-est").forEach(b=>b.addEventListener("click",()=>enfocar(b.dataset.capa)));
  tg.querySelectorAll(".t-ojo").forEach(b=>b.addEventListener("click",()=>{const id=b.dataset.ojo;if(visiblesCapa.has(id)){visiblesCapa.delete(id);if(foco===id)foco=null;}else visiblesCapa.add(id);pintarToggles();notaFoco();aplicarPila();if(!vista3d)construirBandas();}));}
function enfocar(id){foco=foco===id?null:id;if(foco)visiblesCapa.add(foco);pintarToggles();notaFoco();aplicarPila();if(!vista3d)construirBandas();
  if(foco&&!vista3d){const sc=document.querySelector(".bandas-scroll"),b=document.querySelector(`#svg-bandas .b-banda[data-m="${foco}"] rect`);if(sc&&b){const r=b.getBoundingClientRect(),rs=sc.getBoundingClientRect();sc.scrollBy({top:r.top-rs.top-20,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});}}}
function notaFoco(){const n=document.getElementById("nota-foco");if(!n)return;if(!foco){n.hidden=true;return;}
  const i=ESTRATOS.findIndex(m=>m.id===foco);const cs=CRUCES.filter(c=>c.de[0]===foco||c.a[0]===foco);const por={};cs.forEach(c=>{const o=c.de[0]===foco?c.a[0]:c.de[0];por[o]=(por[o]||0)+1;});
  const lista=Object.entries(por).sort((a,b)=>ESTRATOS.findIndex(m=>m.id===b[0])-ESTRATOS.findIndex(m=>m.id===a[0])).map(([o,k])=>{const j=ESTRATOS.findIndex(m=>m.id===o);return `${k} con el estrato ${ROM[j]} (${ESTRATOS[j].nombre})`;});
  n.hidden=false;n.innerHTML=`<b>Estrato ${ROM[i]} · ${esc(ESTRATOS[i].nombre)} al frente.</b> ${cs.length?"Sus relaciones con otras épocas: "+lista.join(", ")+".":"Todavía no tiene relaciones con otras épocas."} Las demás capas quedan tenues. <button type="button" id="b-soltar-foco">Ver todas las capas</button>`;
  document.getElementById("b-soltar-foco").addEventListener("click",()=>enfocar(foco));}
function nodoEn(x,y){let mejor=null,dm=1e9;document.querySelectorAll(".capa:not(.inerte) .nodo").forEach(n=>{if(n.closest(".capa").style.opacity==="0")return;const r=n.getBoundingClientRect();if(!r.width)return;
  const dentro=x>=r.left-6&&x<=r.right+6&&y>=r.top-6&&y<=r.bottom+6;if(!dentro)return;const d=Math.hypot(x-(r.left+r.width/2),y-(r.top+r.height/2));if(d<dm){dm=d;mejor=n.dataset.id;}});return mejor;}
function aplicarPila(){
  const pila=document.getElementById("pila"),esc3=document.getElementById("escena");
  const k=Math.min(1,(pila.clientWidth-24)/PW)*.84;
  esc3.style.transform=`translate(-50%,-50%) scale(${k}) rotateX(${ax}deg) rotateZ(${az}deg)`;
  const vis=ESTRATOS.filter(m=>visiblesCapa.has(m.id)).map(m=>m.id);
  const z=id=>{const i=vis.indexOf(id);return (i-(vis.length-1)/2)*sep;};
  document.querySelectorAll(".capa").forEach(c=>{const on=visiblesCapa.has(c.dataset.m);const atras=foco&&c.dataset.m!==foco;c.style.opacity=on?(atras?.1:1):0;c.style.pointerEvents="none";c.classList.toggle("inerte",!on||!!atras);c.classList.toggle("enfocada",foco===c.dataset.m);if(on)c.style.transform=`translateZ(${z(c.dataset.m)}px)`;const est=ESTRATOS.find(x=>x.id===c.dataset.m);const nn=c.querySelectorAll(".nodo").length;const tinte=densidad?Math.round(18+Math.min(nn,20)/20*50):8;const base=densidad?rampaDensidad(nn):"var(--est)";c.querySelector("svg").style.background=`color-mix(in srgb, color-mix(in srgb, ${base} ${tinte}%, var(--hoja)) ${Math.round(opac*100)}%, transparent)`;});
  document.querySelectorAll(".hilo").forEach(h=>{const ls=h.dataset.capas.split(",").map(i=>ESTRATOS[+i].id).filter(id=>visiblesCapa.has(id));
    if(ls.length<2||sep===0){h.style.opacity=0;return;}h.style.opacity=foco&&!ls.includes(foco)?.08:1;const zs=ls.map(z);const z0=Math.min(...zs),z1=Math.max(...zs);
    h.style.height=(z1-z0)+"px";h.style.transform=`translateZ(${z0}px) rotateX(90deg)`;});
  colocarCruces();
}
let cruceActivo=null;
function zDe(id){const vis=ESTRATOS.filter(m=>visiblesCapa.has(m.id)).map(m=>m.id);const i=vis.indexOf(id);return (i-(vis.length-1)/2)*sep;}
function colocarCruces(){
  document.querySelectorAll(".cruce").forEach(el=>{const c=CRUCES[+el.dataset.i];const on=visiblesCapa.has(c.de[0])&&visiblesCapa.has(c.a[0])&&(!soloLam||(mapa.nodos.includes(c.de[1])&&mapa.nodos.includes(c.a[1])));const delFoco=!!foco&&(c.de[0]===foco||c.a[0]===foco);const lejos=!!foco&&!delFoco;el.classList.toggle("del-foco",delFoco);el.style.opacity=on?(lejos?.06:1):0;el.style.pointerEvents=on&&!lejos?"auto":"none";if(!on)return;
    const p1=posGlobal[c.de[1]],p2=posGlobal[c.a[1]],z1=zDe(c.de[0]),z2=zDe(c.a[0]);const dx=p2.x-p1.x,dy=p2.y-p1.y,dz=z2-z1;const h=Math.hypot(dx,dy);const L=Math.hypot(h,dz);
    const ux=dx/(h||1),uy=dy/(h||1),r0=22,r1=26;const f0=r0/L,f1=r1/L;
    const sx=p1.x+dx*f0,sy=p1.y+dy*f0,sz=z1+dz*f0;el.style.width=Math.max(0,L*(1-f0-f1))+"px";
    el.style.transform=`translate3d(${sx}px,${sy}px,${sz}px) rotateZ(${Math.atan2(dy,dx)}rad) rotateY(${-Math.atan2(dz,h)}rad)`;
    el.classList.toggle("activo",cruceActivo===+el.dataset.i);
    const fe=1-f1;document.querySelector(`.ancla[data-i="${el.dataset.i}"][data-k="0"]`).style.transform=`translate3d(${sx}px,${sy}px,${sz}px)`;document.querySelector(`.ancla[data-i="${el.dataset.i}"][data-k="1"]`).style.transform=`translate3d(${p1.x+dx*fe}px,${p1.y+dy*fe}px,${z1+dz*fe}px)`;});
  const et=document.getElementById("etq-cruce");if(!et)return;
  if(cruceActivo==null){et.hidden=true;return;}const c=CRUCES[cruceActivo];if(!(visiblesCapa.has(c.de[0])&&visiblesCapa.has(c.a[0]))){et.hidden=true;return;}
  const p1=posGlobal[c.de[1]],p2=posGlobal[c.a[1]],mz=Math.max(...ESTRATOS.filter(m=>visiblesCapa.has(m.id)).map(m=>zDe(m.id)))+30;et.hidden=false;
  et.style.transform=`translate3d(${(p1.x+p2.x)/2}px,${(p1.y+p2.y)/2}px,${mz}px) rotateZ(${-az}deg) rotateX(${-ax}deg) translate(-50%,-50%)`;
}
function imgPieza(id){const p=P[id];const cap=`<figcaption>${esc(p.n)}${p.autor?" · "+esc(p.autor):""}</figcaption>`;
  if(p.img)return `<figure><img loading="lazy" src="${IMG_G[p.img]||IMG[p.img]}" alt="${esc(altDe(p))}">${cap}</figure>`;
  return `<figure><div class="ph"><span>${p.t==="termino"?"término<br><em>"+esc(p.n)+"</em><br>(sin imagen)":esc(p.autor||"")+"<br><em>"+esc(p.n)+"</em><br>"+(p.pend?TXT_PENDIENTE:"(imagen por cargar)")}</span></div>${cap}</figure>`;}
function mostrarCruce(i){cruceActivo=cruceActivo===i?null:i;const c=CRUCES[i];const et=document.getElementById("etq-cruce");
  const n1=P[c.de[1]].n,n2=P[c.a[1]].n,ie1=ESTRATOS.findIndex(m=>m.id===c.de[0]),ie2=ESTRATOS.findIndex(m=>m.id===c.a[0]),m1="estrato "+ROM[ie1]+" · "+ESTRATOS[ie1].nombre,m2="estrato "+ROM[ie2]+" · "+ESTRATOS[ie2].nombre;
  et.style.setProperty("--cruce",c.lit?"var(--falla)":"");et.innerHTML=`<b>${c.lit?"Falla":"Constelación"} · ${esc(c.tipo)}</b>${esc(n1)} → ${esc(n2)}<br><span style="color:var(--tenue)">${esc(c.nota)}</span>`;
  colocarCruces();
  if(cruceActivo!=null){const f=document.getElementById("ficha");f.innerHTML=`<span class="rot">${c.lit?"Falla entre estratos":"Constelación entre estratos"}</span><h2>${esc(n1)} → ${esc(n2)}</h2>
   <dl><dt>Desde</dt><dd>${esc(n1)} · ${esc(m1)}</dd><dt>Hacia</dt><dd>${esc(n2)} · ${esc(m2)}</dd><dt>Tipo</dt><dd>${esc(c.tipo)}${c.lit?" · en tensión":""}</dd><dt>Distancia</dt><dd>${Math.abs(ie2-ie1)} estrato${Math.abs(ie2-ie1)===1?"":"s"}</dd></dl>
   <div class="par-img">${imgPieza(c.de[1])}${imgPieza(c.a[1])}</div>
   <div class="rel-texto" tabindex="0" aria-label="Texto de la relación"><span class="rot">La relación</span><p><b>${esc(c.nota)}</b></p>${(c.texto||[]).map(t=>`<p>${esc(t)}</p>`).join("")}</div>
   <div class="enmapas"><button data-ir="${c.de[1]}">Ver ${esc(n1)}</button><button data-ir="${c.a[1]}">Ver ${esc(n2)}</button></div>`;
   f.querySelectorAll("[data-ir]").forEach(b=>b.addEventListener("click",()=>elegir(b.dataset.ir)));}
}
function marcarPila(){marcarBandas();const vz=sel?vecinosDe(sel):new Set();const e3=document.getElementById("escena");if(e3)e3.classList.toggle("con-sel",!!sel);
  document.querySelectorAll(".capa .nodo").forEach(n=>{n.classList.toggle("elegido",n.dataset.id===sel);n.classList.toggle("vecino",vz.has(n.dataset.id));});
  document.querySelectorAll(".cruce").forEach(el=>{const c=CRUCES[+el.dataset.i];el.classList.toggle("del-sel",!!sel&&(c.de[1]===sel||c.a[1]===sel));});
  document.querySelectorAll(".hilo").forEach(h=>h.classList.toggle("del-sel",h.dataset.id===sel));
  document.querySelectorAll(".hilo").forEach(h=>{h.style.borderLeftStyle="solid";h.style.borderLeftWidth=h.dataset.id===sel?"4px":"2.5px";});}
(function(){const pila=document.getElementById("pila");let x0,y0,arr=false;
  let xi,yi;
  function cruceCerca(x,y){let mejor=null,dm=16;document.querySelectorAll(".cruce").forEach(el=>{if(el.style.pointerEvents==="none")return;const i=el.dataset.i;
      const a=document.querySelector(`.ancla[data-i="${i}"][data-k="0"]`).getBoundingClientRect(),b=document.querySelector(`.ancla[data-i="${i}"][data-k="1"]`).getBoundingClientRect();
      const vx=b.left-a.left,vy=b.top-a.top,l2=vx*vx+vy*vy||1;let t=((x-a.left)*vx+(y-a.top)*vy)/l2;t=Math.max(0,Math.min(1,t));
      const d=Math.hypot(x-(a.left+t*vx),y-(a.top+t*vy));if(d<dm){dm=d;mejor=+i;}});return mejor;}
  pila.addEventListener("pointermove",e=>{if(arr)return;const n=e.target.closest(".nodo");pila.style.cursor=(n||nodoEn(e.clientX,e.clientY)||cruceCerca(e.clientX,e.clientY)!=null)?"pointer":"";});
  pila.addEventListener("pointerup",e=>{if(xi==null)return;const mov=Math.hypot(e.clientX-xi,e.clientY-yi);xi=null;if(mov<5){const nn=nodoEn(e.clientX,e.clientY);if(nn){elegir(nn);return;}const i=cruceCerca(e.clientX,e.clientY);if(i!=null)mostrarCruce(i);else if(sel){sel=null;marcarPila();cerrarFicha();}}});
  pila.addEventListener("pointerdown",e=>{if(e.target.closest(".nodo"))return;xi=e.clientX;yi=e.clientY;arr=true;x0=e.clientX;y0=e.clientY;pila.setPointerCapture(e.pointerId);document.getElementById("escena").classList.add("arrastrando");});
  pila.addEventListener("pointermove",e=>{if(!arr)return;az+=(e.clientX-x0)*.35;ax=Math.max(0,Math.min(80,ax-(e.clientY-y0)*.3));x0=e.clientX;y0=e.clientY;aplicarPila();});
  const fin=()=>{arr=false;document.getElementById("escena").classList.remove("arrastrando");};pila.addEventListener("pointerup",fin);pila.addEventListener("pointercancel",fin);
  addEventListener("resize",()=>{if(modo==="pila")aplicarPila();});
})();

/* ---------- palimpsesto en bandas (vista por defecto) ---------- */
let vista3d=false, bandasPos=null, guiaPaso=0;
const BW=1000, BH=128, BTOP=34, BLEFT=236;
function vecinosDe(id){const v=new Set();MAPAS.flatMap(m=>m.enlaces).forEach(l=>{if(l.source===id)v.add(l.target);if(l.target===id)v.add(l.source);});CRUCES.forEach(c=>{if(c.de[1]===id)v.add(c.a[1]);if(c.a[1]===id)v.add(c.de[1]);});return v;}
function filaBanda(i){return ESTRATOS.length-1-i;} /* lo más antiguo abajo */
const RANGO={e0:[1600,1800],e1:[1845,1959],e2:[1960,1989],e3:[1990,1999],e4:[2000,2026]};const EJE_X=176;
function rampaDensidad(n){const t=Math.min(n,20)/20;return t<.5?`color-mix(in srgb, var(--coral) ${Math.round(t*200)}%, var(--amarillo))`:`color-mix(in srgb, var(--bermellon) ${Math.round((t-.5)*200)}%, var(--coral))`;}
const ROMANO={I:1,V:5,X:10};function anioDe(id){const f=String((P[id]||{}).fecha||"");const m=f.match(/\d{4}/);if(m)return +m[0];const r=f.match(/siglo\s+([IVX]+)/i);if(r){let v=0,prev=0;[...r[1].toUpperCase()].reverse().forEach(ch=>{const k=ROMANO[ch]||0;v+=k<prev?-k:k;prev=Math.max(prev,k);});return (v-1)*100+50;}return null;}
let barrido=null;
function recorrerTiempo(){const svgB=d3.select("#svg-bandas");if(svgB.empty()||!bandasPos)return;if(barrido){cancelAnimationFrame(barrido.raf);barrido=null;}
  const b=document.getElementById("b-tiempo");b.textContent="■ Detener";b.setAttribute("aria-pressed","true");
  svgB.classed("recorriendo",true);svgB.selectAll(".b-nodo").classed("depositado",false);svgB.select(".b-barrido").remove();
  const gB=svgB.append("g").attr("class","b-barrido");gB.append("line").attr("x1",EJE_X-6).attr("x2",BW).attr("y1",0).attr("y2",0);const tx=gB.append("text").attr("x",EJE_X-10).attr("y",-6).attr("text-anchor","end");
  const vis=ESTRATOS.map((m,i)=>({m,i})).filter(o=>visiblesCapa.has(o.m.id));if(!vis.length){terminarBarrido();return;}const POR=matchMedia("(prefers-reduced-motion: reduce)").matches?250:1900,tot=vis.length*POR;const t0=performance.now();
  const paso=now=>{const t=Math.min(now-t0,tot);const k=Math.min(Math.floor(t/POR),vis.length-1);const f=(t-k*POR)/POR;const {m,i}=vis[k];const [a0,a1]=RANGO[m.id];const anio=Math.round(a0+(a1-a0)*f);
    const yTop=BTOP+filaBanda(i)*BH+4,yBot=yTop+BH-14;const y=yBot-(yBot-yTop)*f;gB.attr("transform",`translate(0,${y})`);tx.text(m.id==="e4"&&anio>=2026?"hoy":anio);
    svgB.selectAll(".b-nodo").each(function(d){const ix=vis.findIndex(o=>o.i===d.banda);let ok=ix<k;if(ix===k){const an=anioDe(d.id);ok=an===null||an<=anio||an<a0;}if(ok&&!this.classList.contains("depositado"))this.classList.add("depositado");});
    if(t<tot)barrido.raf=requestAnimationFrame(paso);else terminarBarrido();};
  barrido={raf:requestAnimationFrame(paso)};}
function terminarBarrido(){if(barrido)cancelAnimationFrame(barrido.raf);barrido=null;const svgB=d3.select("#svg-bandas");svgB.classed("recorriendo",false);svgB.select(".b-barrido").remove();const b=document.getElementById("b-tiempo");if(b){b.textContent="▶ Recorrer el tiempo";b.setAttribute("aria-pressed","false");}}
document.getElementById("b-tiempo").addEventListener("click",()=>{if(barrido)terminarBarrido();else{if(vista3d)ponerVista3d(false);recorrerTiempo();}});
function calcularBandas(){
  if(!posGlobal)calcularGlobal();
  const FL=soloLam?new Set(mapa.nodos):null;const nodos=[];
  const xs=Object.values(posGlobal).map(p=>p.x),xmin=Math.min(...xs),xmax=Math.max(...xs);
  const X=x=>BLEFT+30+(x-xmin)/((xmax-xmin)||1)*(BW-BLEFT-70);
  ESTRATOS.forEach((m,i)=>{if(!visiblesCapa.has(m.id))return;const fila=filaBanda(i);
    m.nodos.filter(id=>!P[id].frag&&posGlobal[id]&&(!FL||FL.has(id))).forEach(id=>nodos.push({id,banda:i,tx:X(posGlobal[id].x),ty:BTOP+fila*BH+BH/2,multi:(AFLORA[id]||[]).length>1}));});
  nodos.forEach(n=>{n.x=n.tx;n.y=n.ty;});
  const sim=d3.forceSimulation(nodos).force("x",d3.forceX(d=>d.tx).strength(d=>d.multi?1:.25)).force("y",d3.forceY(d=>d.ty).strength(.9)).force("c",d3.forceCollide(19)).stop();
  for(let k=0;k<220;k++){sim.tick();nodos.forEach(n=>{const top=BTOP+filaBanda(n.banda)*BH+20,bot=top+BH-40;n.y=Math.max(top,Math.min(bot,n.y));n.x=Math.max(BLEFT+18,Math.min(BW-18,n.x));});}
  /* los afloramientos quedan en la misma x en todos los estratos */
  const porId={};nodos.forEach(n=>(porId[n.id]=porId[n.id]||[]).push(n));Object.values(porId).forEach(ns=>{if(ns.length>1){const x=ns[0].tx;ns.forEach(n=>n.x=x);}});
  bandasPos={nodos,porId};
}
function construirBandas(){
  calcularBandas();const {nodos,porId}=bandasPos;
  const vis=ESTRATOS.filter(m=>visiblesCapa.has(m.id));
  const H=BTOP+ESTRATOS.length*BH+16;
  const svgB=d3.select("#svg-bandas").attr("viewBox",`0 0 ${BW} ${H}`);svgB.selectAll("*").remove();
  const defs=svgB.append("defs");[["fl-c","var(--cruce)"],["fl-f","var(--falla)"]].forEach(([id,c])=>defs.append("marker").attr("id",id).attr("viewBox","0 0 10 10").attr("refX",9).attr("refY",5).attr("markerWidth",7).attr("markerHeight",7).attr("orient","auto").append("path").attr("d","M0,0L10,5L0,10z").style("fill",c));
  svgB.append("text").attr("class","b-eje").attr("x",14).attr("y",22).text("↑ más reciente");
  svgB.append("text").attr("class","b-eje").attr("x",14).attr("y",H-4).text("↓ más antiguo");
  const gb=svgB.append("g").attr("class","b-bandas");
  ESTRATOS.forEach((m,i)=>{const y=BTOP+filaBanda(i)*BH;const on=visiblesCapa.has(m.id);
    const g=gb.append("g").attr("class","b-banda"+(on?"":" apagada")).attr("data-m",m.id).style("--est",`var(--${m.id})`);
    g.append("rect").attr("x",0).attr("y",y).attr("width",BW).attr("height",BH-6);
    g.append("rect").attr("class","b-filo").attr("x",0).attr("y",y).attr("width",6).attr("height",BH-6);
    g.append("text").attr("class","b-rom").attr("x",18).attr("y",y+34).text("Estrato "+ROM[i]);
    g.append("text").attr("class","b-nom").attr("x",18).attr("y",y+58).text(m.nombre);
    const n=nodos.filter(d=>d.banda===i).length;const [y0,y1]=RANGO[m.id];g.append("text").attr("class","b-cnt").attr("x",18).attr("y",y+78).text(on?n+" piezas · "+(y1-y0)+" años":"oculto");
    if(densidad&&on)g.select("rect").style("fill",`color-mix(in srgb, ${rampaDensidad(n)} ${Math.round(14+Math.min(n,20)/20*40)}%, var(--hoja))`);
    /* eje del tiempo */
    const ax=EJE_X;g.append("line").attr("class","b-eje-t").attr("x1",ax).attr("x2",ax).attr("y1",y+4).attr("y2",y+BH-10);
    g.append("text").attr("class","b-anio").attr("x",ax+8).attr("y",y+16).text(m.id==="e4"?"hoy":y1);
    g.append("text").attr("class","b-anio").attr("x",ax+8).attr("y",y+BH-12).text(y0);
    g.append("line").attr("class","b-tick").attr("x1",ax-4).attr("x2",ax+4).attr("y1",y+4).attr("y2",y+4);
    g.append("line").attr("class","b-tick").attr("x1",ax-4).attr("x2",ax+4).attr("y1",y+BH-10).attr("y2",y+BH-10);});
  /* afloramientos */
  const ga=svgB.append("g").attr("class","b-aflora");
  Object.entries(porId).filter(([id,ns])=>ns.length>1).forEach(([id,ns])=>{const ys=ns.map(n=>n.y);ga.append("line").attr("data-id",id).attr("x1",ns[0].x).attr("x2",ns[0].x).attr("y1",Math.min(...ys)).attr("y2",Math.max(...ys));});
  /* fantasmas: silueta en los estratos donde la pieza falta entre dos apariciones */
  const gf=svgB.append("g").attr("class","b-fantasmas");
  Object.entries(porId).forEach(([id,ns])=>{const bs=ns.map(n=>n.banda).sort((a,b)=>a-b);if(bs.length<2)return;const x=ns[0].x;
    for(let i=bs[0]+1;i<bs[bs.length-1];i++){if(bs.includes(i)||!visiblesCapa.has(ESTRATOS[i].id))continue;const y=BTOP+filaBanda(i)*BH+BH/2-4;
      const g=gf.append("g").attr("class","b-fantasma").attr("transform",`translate(${x},${y})`).attr("tabindex",0).attr("role","button").attr("aria-label","Fantasma de "+P[id].n);
      g.append("rect").attr("x",-16).attr("y",-12).attr("width",32).attr("height",24);
      g.append("text").attr("y",26).attr("text-anchor","middle").text("huella de "+(P[id].n.length>22?P[id].n.slice(0,21)+"…":P[id].n));
      g.on("click",()=>elegir(id)).on("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();elegir(id);}});}});
  svgB.classed("fantasmas",fantasmas);
  /* relaciones de la pieza elegida */
  svgB.append("g").attr("class","b-rel");
  /* cruces entre estratos */
  const gc=svgB.append("g").attr("class","b-cruces");
  CRUCES.forEach((c,i)=>{const a=(porId[c.de[1]]||[]).find(n=>ESTRATOS[n.banda].id===c.de[0]),b=(porId[c.a[1]]||[]).find(n=>ESTRATOS[n.banda].id===c.a[0]);if(!a||!b)return;
    const mx=(a.x+b.x)/2+(b.y-a.y)*.18,my=(a.y+b.y)/2;const d=`M${a.x},${a.y} Q${mx},${my} ${b.x},${b.y}`;
    const g=gc.append("g").attr("class","b-cruce"+(c.lit?" lit":"")).attr("data-i",i).attr("tabindex",0).attr("role","button").attr("aria-label",(c.lit?"Falla: ":"Constelación: ")+P[c.de[1]].n+" → "+P[c.a[1]].n);
    g.append("path").attr("class","toque").attr("d",d);g.append("path").attr("class","trazo").attr("d",d).attr("marker-end",`url(#${c.lit?"fl-f":"fl-c"})`);
    g.on("click",()=>{mostrarCruce(i);abrirFicha();marcarBandas();}).on("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();mostrarCruce(i);marcarBandas();}});});
  /* piezas */
  const gn=svgB.append("g").attr("class","b-nodos").selectAll("g").data(nodos).join("g").attr("class",d=>"b-nodo t-"+P[d.id].t).attr("data-id",d=>d.id).attr("transform",d=>`translate(${d.x},${d.y})`).attr("tabindex",0).attr("role","button").attr("aria-label",d=>P[d.id].n);
  gn.each(function(d){const g=d3.select(this),p=P[d.id];
    g.append("circle").attr("class","b-halo").attr("r",26);
    if(p.t==="termino"){g.append("rect").attr("class","b-term").attr("x",-7).attr("y",-7).attr("width",14).attr("height",14).attr("rx",7);}
    else if(p.img){g.append("rect").attr("class","b-marco"+(p.t==="proyecto"?" proy":"")).attr("x",-15).attr("y",-11).attr("width",30).attr("height",22);g.append("image").attr("href",mini(IMG[p.img])).attr("x",-14).attr("y",-10).attr("width",28).attr("height",20).attr("preserveAspectRatio","xMidYMid slice");}
    else{g.append("rect").attr("class","b-marco vacio"+(p.t==="proyecto"?" proy":"")).attr("x",-15).attr("y",-11).attr("width",30).attr("height",22);}
    g.append("text").attr("class","b-et").attr("y",24).attr("text-anchor","middle").text(p.n.length>30?p.n.slice(0,29)+"…":p.n);});
  gn.on("click",(e,d)=>elegir(d.id)).on("keydown",(e,d)=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();elegir(d.id);}})
    .on("mouseenter",function(e,d){d3.select(this).classed("hover",true);}).on("mouseleave",function(){d3.select(this).classed("hover",false);});
  marcarBandas();ponerGuia();
}
function focoBandas(svgB){svgB.classed("con-foco",!!foco);if(!foco)return;const fi=ESTRATOS.findIndex(m=>m.id===foco);
  const cerca=new Set();CRUCES.forEach(c=>{if(c.de[0]===foco)cerca.add(c.a[0]+"|"+c.a[1]);if(c.a[0]===foco)cerca.add(c.de[0]+"|"+c.de[1]);});
  svgB.selectAll(".b-banda").classed("desenfocada",function(){return this.dataset.m!==foco;});
  svgB.selectAll(".b-nodo").classed("lejos",d=>d.banda!==fi&&!cerca.has(ESTRATOS[d.banda].id+"|"+d.id)).classed("eco",d=>d.banda!==fi&&cerca.has(ESTRATOS[d.banda].id+"|"+d.id));
  svgB.selectAll(".b-cruce").classed("lejos",function(){const c=CRUCES[+this.dataset.i];return c.de[0]!==foco&&c.a[0]!==foco;}).classed("del-foco",function(){const c=CRUCES[+this.dataset.i];return c.de[0]===foco||c.a[0]===foco;});}
function marcarBandas(){const svgB=d3.select("#svg-bandas");if(svgB.empty()||!bandasPos)return;focoBandas(svgB);
  const v=sel?vecinosDe(sel):new Set();
  svgB.classed("con-sel",!!sel);
  svgB.selectAll(".b-nodo").classed("elegido",d=>d.id===sel).classed("vecino",d=>v.has(d.id));
  svgB.selectAll(".b-aflora line").classed("elegido",function(){return this.dataset.id===sel;});
  svgB.selectAll(".b-cruce").classed("activo",function(){return cruceActivo===+this.dataset.i;}).classed("vecino",function(){const c=CRUCES[+this.dataset.i];return c.de[1]===sel||c.a[1]===sel;});
  const gr=svgB.select(".b-rel");gr.selectAll("*").remove();
  if(sel&&bandasPos.porId[sel]){const origen=bandasPos.porId[sel];
    MAPAS.flatMap(m=>m.enlaces).filter(l=>l.source===sel||l.target===sel).forEach(l=>{const otro=l.source===sel?l.target:l.source;const ds=bandasPos.porId[otro];if(!ds)return;
      let best=null;origen.forEach(a=>ds.forEach(b=>{const dd=Math.hypot(a.x-b.x,a.y-b.y);if(!best||dd<best[2])best=[a,b,dd];}));const [a,b]=best;gr.append("line").attr("x1",a.x).attr("y1",a.y).attr("x2",b.x).attr("y2",b.y).classed("lit",!!l.lit);});}
}
const GUIA=[
 {t:"Cada banda es una época, como las capas de una excavación: abajo lo más antiguo, arriba lo de hoy. A la izquierda corre la línea del tiempo. Mira cómo se depositan las piezas, cada una en la banda de su fecha.",foco:"bandas",accion:"barrido"},
 {t:"Las curvas cruzan épocas. Verde es una constelación: algo antiguo se vuelve legible junto a algo reciente. Rojo punteado es una falla, una relación en disputa. Aquí tienes una abierta; su lectura aparece en la ficha.",foco:"cruces",accion:"cruce"},
 {t:"La línea ámbar vertical es un afloramiento (Nachleben): una pieza que pervive en varias épocas. Aquí está elegida “Lengua cercenada”, que aflora en cuatro estratos. Sus relaciones se marcan en color.",foco:"aflora",accion:"aflora"},
 {t:"Ahora tú. Haz clic en cualquier pieza o curva. Arriba tienes las herramientas: “Recorrer el tiempo”, “Densidad” y “Ver como corte 3D”, donde puedes girar los estratos.",foco:"controles",accion:null}];
function accionGuia(a){if(a==="barrido"){recorrerTiempo();}
  else if(a==="cruce"){terminarBarrido();const i=CRUCES.findIndex(c=>!c.lit);if(i>=0){cruceActivo=null;mostrarCruce(i);abrirFicha();marcarBandas();}}
  else if(a==="aflora"){terminarBarrido();elegir("lengua");}}
function ponerGuia(){const g=document.getElementById("guia");if(!g)return;let oculta=false;try{oculta=localStorage.getItem("atlas-guia-bandas")==="no";}catch(e){}
  g.hidden=oculta;document.getElementById("guia-n").textContent=guiaPaso+1;document.getElementById("guia-txt").textContent=GUIA[guiaPaso].t;
  document.getElementById("guia-ant").disabled=guiaPaso===0;document.getElementById("guia-sig").textContent=guiaPaso===GUIA.length-1?"Empezar":"Siguiente →";
  document.getElementById("guia-tot").textContent=GUIA.length;
  const svgB=document.getElementById("svg-bandas");["bandas","cruces","aflora"].forEach(f=>svgB.classList.toggle("foco-"+f,!oculta&&GUIA[guiaPaso].foco===f));
  document.querySelector("#modo-pila .ctrl.ajustes").classList.toggle("foco-guia",!oculta&&GUIA[guiaPaso].foco==="controles");}
document.getElementById("guia-sig").addEventListener("click",()=>{if(guiaPaso<GUIA.length-1){guiaPaso++;ponerGuia();accionGuia(GUIA[guiaPaso].accion);}else{try{localStorage.setItem("atlas-guia-bandas","no");}catch(e){}ponerGuia();}});
document.getElementById("guia-ant").addEventListener("click",()=>{if(guiaPaso>0){guiaPaso--;ponerGuia();accionGuia(GUIA[guiaPaso].accion);}});
document.getElementById("guia-cerrar").addEventListener("click",()=>{try{localStorage.setItem("atlas-guia-bandas","no");}catch(e){}document.getElementById("guia").hidden=true;ponerGuia();});
document.getElementById("b-guia").addEventListener("click",()=>{try{localStorage.removeItem("atlas-guia-bandas");}catch(e){}guiaPaso=0;if(vista3d)ponerVista3d(false);ponerGuia();document.getElementById("guia").scrollIntoView({block:"nearest"});accionGuia(GUIA[0].accion);});
function ponerVista3d(on){vista3d=on;document.getElementById("b-vista3d").setAttribute("aria-pressed",on);document.getElementById("b-vista3d").textContent=on?"Volver a las bandas":"Ver como corte 3D";
  document.getElementById("pila").hidden=!on;document.getElementById("bandas").hidden=on;document.getElementById("modo-pila").classList.toggle("es-3d",on);
  if(on){aplicarPila();marcarPila();}else{construirBandas();}}
document.getElementById("b-vista3d").addEventListener("click",()=>ponerVista3d(!vista3d));
document.getElementById("b-palimpsesto").addEventListener("click",()=>{document.getElementById("b-sololam").textContent="Solo: "+mapa.nombre;ponerModo("pila");construirPila();sel=sel||"salcedo";ficha(P[sel]);ponerVista3d(vista3d);});
document.getElementById("b-sololam").addEventListener("click",e=>{soloLam=!soloLam;e.currentTarget.setAttribute("aria-pressed",soloLam);construirPila();if(!vista3d)construirBandas();});
document.getElementById("b-fantasmas").addEventListener("click",e=>{fantasmas=!fantasmas;e.currentTarget.setAttribute("aria-pressed",fantasmas);document.getElementById("escena").classList.toggle("fantasmas",fantasmas);document.getElementById("svg-bandas").classList.toggle("fantasmas",fantasmas);document.getElementById("nota-fantasmas").hidden=!fantasmas;});
document.getElementById("b-densidad").addEventListener("click",e=>{densidad=!densidad;e.currentTarget.setAttribute("aria-pressed",densidad);document.getElementById("escena").classList.toggle("densidad",densidad);aplicarPila();if(!vista3d)construirBandas();});
document.getElementById("b-calco").addEventListener("click",()=>{ax=0;az=0;sep=0;document.getElementById("r-sep").value=0;aplicarPila();});
document.getElementById("b-capas").addEventListener("click",()=>{ax=56;az=-28;sep=105;document.getElementById("r-sep").value=105;aplicarPila();});
document.getElementById("r-sep").addEventListener("input",e=>{sep=+e.target.value;aplicarPila();});
document.getElementById("r-op").addEventListener("input",e=>{opac=+e.target.value/100;aplicarPila();});

/* ---------- pantalla completa ---------- */
(function(){const c=document.getElementById("cons"),b=document.getElementById("b-ampliar");
  function poner(on){c.classList.toggle("ampliado",on);b.setAttribute("aria-pressed",on);b.innerHTML=on?'<span aria-hidden="true">⤡</span> Reducir':'<span aria-hidden="true">⤢</span> Pantalla completa';b.title=on?"Reducir":"Pantalla completa";
    document.body.style.overflow=on?"hidden":"";setTimeout(()=>{if(modo==="mapa"){sim.force("x",d3.forceX(()=>W()/2).strength(.07)).force("y",d3.forceY(()=>H()/2).strength(.09));if(!medida)medida="-";reencuadrar();}else aplicarPila();},60);}
  b.addEventListener("click",()=>{const on=!c.classList.contains("ampliado");
    if(on){poner(true);if(c.requestFullscreen){c.requestFullscreen().catch(()=>{});}}
    else{if(document.fullscreenElement&&document.exitFullscreen)document.exitFullscreen().catch(()=>{});poner(false);}});
  document.addEventListener("fullscreenchange",()=>{if(!document.fullscreenElement&&c.classList.contains("ampliado"))poner(false);else setTimeout(reencuadrar,150);});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&c.classList.contains("ampliado"))poner(false);});
})();

/* ---------- imágenes ---------- */
/* miniatura de 320 px para las imágenes de Panofsky (árbol, detalles, rejilla); el original queda para ampliar */
function mini(s){if(/^assets\/img\/orbis\/min\/[^/]+\.jpg$/.test(s||""))return s.replace("/orbis/min/","/orbis/nodo/");const m=/^assets\/img\/(panofsky|iconoclash)\/[^/]+\.jpg$/.exec(s||"");return m?s.replace(`assets/img/${m[1]}/`,`assets/img/${m[1]}/min/`):s;}
/* obra central de cada análisis en tres niveles */
const OBRA_ANALISIS={prudencia:"prudencia",saludo:"courbet_encuentro","ultima-cena":"leonardo_cena",magos:"weyden_magos",judit:"maffei_judit"};
let fTipo="Todas",fGesto="Todos";
setTimeout(()=>{const bi=document.getElementById("b-img");if(bi)bi.addEventListener("input",()=>pintarRejilla());},0);
const piezas=Object.values(P).filter(p=>p.t!=="termino"&&!p.frag&&!p.propio&&!String(p.id).startsWith("icz-"));
function pintarRejilla(){
  let xs=piezas.filter(p=>fTipo==="Todas"||(fTipo==="Obras"&&p.t==="obra"&&!p.propio)||(fTipo==="Exposiciones y proyectos"&&p.t==="proyecto"&&!p.propio)||(fTipo==="Archivo propio"&&p.propio)).filter(p=>fGesto==="Todos"||p.gesto===fGesto);
  {const st=t=>String(t||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();const bi=document.getElementById("b-img");const q=bi?st(bi.value.trim()):"";if(q)xs=xs.filter(p=>st(p.n+" "+p.autor+" "+p.fecha).includes(q));xs=xs.map((p,i)=>[p,i]).sort((a,b)=>(!!b[0].img-!!a[0].img)||a[1]-b[1]).map(x=>x[0]);}
  const rj=document.getElementById("rejilla");
  {const c=document.getElementById("img-cuenta");if(c)c.textContent=xs.length===1?"1 pieza":xs.length+" piezas";}
  if(!xs.length){
    rj.innerHTML='<div class="aviso-carga" role="status"><p>No hay piezas que coincidan con los filtros o la búsqueda.</p><button type="button" id="img-limpiar">Limpiar filtros</button></div>';
    document.getElementById("img-limpiar").addEventListener("click",()=>{
      fTipo="Todas";fGesto="Todos";
      const bi=document.getElementById("b-img");if(bi)bi.value="";
      document.querySelectorAll("#f-tipo button").forEach(b=>b.setAttribute("aria-pressed",b.textContent==="Todas"));
      document.querySelectorAll("#f-gesto button").forEach(b=>b.setAttribute("aria-pressed",b.textContent==="Todos"));
      pintarRejilla();
    });
    return;
  }
  rj.innerHTML=xs.map(p=>{
    const verOk=p.ver&&/^https?:\/\//i.test(p.ver);
    return `<article class="pieza" id="pz-${esc(p.id)}" tabindex="-1">${p.img?`<img loading="lazy" width="320" height="240" src="${mini(IMG[p.img])}" alt="${esc(altDe(p))}">`:`<div class="ph ficha-der"><span class="fd-aut">${esc(p.autor)}</span><em class="fd-tit">${esc(p.n)}</em><span class="fd-der">${p.pend?TXT_PENDIENTE:(p.libre?"imagen libre por cargar":"© "+esc(p.der||p.autor.replace(/ \(.*\)$/,""))+" · imagen con derechos")}</span>${verOk?`<a class="fd-ver" href="${esc(p.ver)}" target="_blank" rel="noopener noreferrer">ver en ${esc(p.museo||"el museo")} ↗</a>`:""}</div>`}
    <span class="meta">${esc(TIPOS[p.t])} · ${esc(p.fecha)}${p.gesto?" · gesto "+p.gesto:""}</span><h2>${esc(p.n)}</h2><span class="meta">${esc(p.autor)}</span>
    ${p.lic?`<span class="meta">${esc(p.lic)}${p.ver?` · <a href="${esc(p.ver)}" target="_blank" rel="noopener noreferrer">fuente ↗</a>`:""}</span>`:""}<div class="enmapas">${(MAPA_DE[p.id]||[]).map(m=>`<button data-ver="${m.id}" data-p="${p.id}" aria-label="Abrir ${esc(p.n)} en el montaje ${esc(m.nombre)}">${esc(m.nombre)}</button>`).join("")}${p.analisis?(OBRA_ANALISIS[p.analisis]===p.id?`<button data-analisis="${esc(p.analisis)}" aria-label="Ver el análisis de ${esc(p.n)} en tres niveles">Ver análisis en tres niveles</button>`:`<button data-analisis="${esc(p.analisis)}" aria-label="Esta pieza aparece como comparación en el análisis de ${esc((P[OBRA_ANALISIS[p.analisis]]||{}).n||"")}">Aparece en el análisis de ${esc((P[OBRA_ANALISIS[p.analisis]]||{}).n||"")}</button>`):""}</div></article>`;
  }).join("");
  document.querySelectorAll("#rejilla [data-analisis]").forEach(b=>b.addEventListener("click",()=>{location.hash="#analisis/"+b.dataset.analisis;}));
  document.querySelectorAll("#rejilla [data-ver]").forEach(b=>b.addEventListener("click",()=>{location.hash="#constelacion";setTimeout(()=>cambiarMapa(b.dataset.ver,b.dataset.p),30);}));
}
function irAPieza(id){
  if(!document.getElementById("pz-"+id)){fTipo="Todas";fGesto="Todos";const bi=document.getElementById("b-img");if(bi)bi.value="";
    document.querySelectorAll("#f-tipo button").forEach(b=>b.setAttribute("aria-pressed",b.textContent==="Todas"));
    document.querySelectorAll("#f-gesto button").forEach(b=>b.setAttribute("aria-pressed",b.textContent==="Todos"));pintarRejilla();}
  const el=document.getElementById("pz-"+id);if(!el)return false;
  el.scrollIntoView({block:"center"});el.focus({preventScroll:true});el.classList.add("pz-destacada");setTimeout(()=>el.classList.remove("pz-destacada"),2400);return true;}
(function(){const c=document.getElementById("f-tipo");["Todas","Obras","Exposiciones y proyectos"].forEach(v=>{const b=document.createElement("button");b.textContent=v;b.setAttribute("aria-pressed",v===fTipo);b.addEventListener("click",()=>{fTipo=v;c.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x.textContent===v));pintarRejilla();});c.appendChild(b);});
 const g=document.getElementById("f-gesto");["Todos","A","B","C","D","E"].forEach(v=>{const b=document.createElement("button");b.textContent=v;b.title=GESTOS[v]||"Todos los gestos";b.setAttribute("aria-label",v==="Todos"?"Todos los gestos":"Gesto "+GESTOS[v]);b.setAttribute("aria-pressed",v===fGesto);b.addEventListener("click",()=>{fGesto=v;g.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x.textContent===v));pintarRejilla();});g.appendChild(b);});
 document.getElementById("ayuda-gestos").textContent="Gestos según Latour: "+Object.values(GESTOS).join(" · ")+".";
 pintarRejilla();})();

/* ---------- investigaciones ---------- */
let REG=[];
let fGen="Todas", fReg="Todas", fLin="Todas";
const regiones=x=>(x.pais_region||"").split(",").map(t=>t.trim()).filter(Boolean);
function chips(id,vals,get,set){const c=document.getElementById(id);["Todas",...vals].forEach(v=>{const b=document.createElement("button");b.textContent=v;b.setAttribute("aria-pressed",v===get());b.addEventListener("click",()=>{set(v);c.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x.textContent===v));pintarReg();});c.appendChild(b);});}
function pintarReg(){
  const xs=REG.filter(x=>(fLin==="Todas"||x.linea===fLin)&&(fGen==="Todas"||x.genealogia===fGen)&&(fReg==="Todas"||regiones(x).includes(fReg))).sort((a,b)=>(a.año||0)-(b.año||0));
  document.getElementById("cuenta").textContent=xs.length+" de "+REG.length+" registros";
  document.getElementById("lista").innerHTML=xs.map(x=>{const rawLink=x.doi?"https://doi.org/"+x.doi:x.url;const link=rawLink&&/^https?:\/\//i.test(rawLink)?rawLink:"";
    return `<article class="reg"><span class="meta">${esc(x.año)} · ${esc(x.pais_region)} · ${esc(x.genealogia)}${fLin==="Todas"&&x.linea?" · "+esc(x.linea.replace(" (Rancière)","")):""}</span>
    <h3>${link?`<a href="${esc(link)}" target="_blank" rel="noopener noreferrer">${esc(x.titulo)}</a>`:esc(x.titulo)}</h3>
    <span class="aut">${esc((x.autores||[]).join("; "))}${x.publicado_en?" · "+esc(x.publicado_en):""}</span>
    <p>${esc(x.resumen_propio)}</p><span class="meta">${esc(x.enfoque)}</span></article>`;}).join("");
}
const porFrecuencia=a=>{const m={};a.forEach(v=>m[v]=(m[v]||0)+1);return Object.keys(m).sort((x,y)=>m[y]-m[x]);};
document.getElementById("ir-ranciere").addEventListener("click",e=>{e.preventDefault();const v="Arte, estética y política (Rancière)";fLin=v;document.querySelectorAll("#f-lin button").forEach(x=>x.setAttribute("aria-pressed",x.textContent===v));pintarReg();document.getElementById("f-lin").scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});});
function iniciarInvestigaciones(){
chips("f-lin",porFrecuencia(REG.map(x=>x.linea).filter(Boolean)),()=>fLin,v=>fLin=v);
chips("f-gen",porFrecuencia(REG.map(x=>x.genealogia)),()=>fGen,v=>fGen=v);
chips("f-reg",porFrecuencia(REG.flatMap(regiones)),()=>fReg,v=>fReg=v);
pintarReg();
}
document.getElementById("cuenta").textContent="Cargando registros…";
fetch("data/registros.json?v=20261203s").then(r=>{if(!r.ok)throw new Error("HTTP "+r.status);return r.json();})
  .then(d=>{REG=d;iniciarInvestigaciones();})
  .catch(err=>{console.error("No se pudieron cargar los registros:",err);
    document.getElementById("cuenta").textContent="";
    document.getElementById("lista").innerHTML='<p class="aviso-carga">No se pudieron cargar los registros de investigación (data/registros.json). '+
      (location.protocol==="file:"?'Al abrir el archivo directamente desde el disco el navegador bloquea la carga: sirve la carpeta con un servidor local (por ejemplo <code>python3 -m http.server</code>) y vuelve a abrir la página.':'Recarga la página o inténtalo más tarde.')+'</p>';});




function pintarApariciones(){const el=document.getElementById("apariciones");if(!el)return;
  const ids=Object.keys(AFLORA).filter(id=>AFLORA[id].length>1&&!OCULTOS.has(id)&&!P[id].frag).sort((a,b)=>AFLORA[b].length-AFLORA[a].length);
  el.innerHTML=ids.map(id=>`<button data-id="${id}">${esc(P[id].n)}<small>${AFLORA[id].map(i=>ROM[i]).join(" · ")}</small></button>`).join("");
  el.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{const id=b.dataset.id;const m=MAPAS.find(m=>m.nodos.includes(id));if(m)abrirLamina(m.id,id);}));}
const CONCEPTOS=[
 {id:"espectro",vista:"espectro",color:"var(--azul)",n:"Espectro / hantología",img:"mn79",d:"La imagen que sobrevive a su soporte y regresa a destiempo. Derrida, Didi-Huberman, Visual Contagions."},
 {id:"pathos",vista:"pathosformel",color:"var(--lima)",n:"Pathosformel",img:"mn46",d:"Gestos de emoción intensa que vuelven de una época a otra. Warburg y el Bilderatlas."},
 {id:"nachleben",n:"Nachleben",d:"En espera: se abrirá cuando el atlas reúna más piezas."},
 {id:"iconoclasia",n:"Iconoclasia",d:"En espera: se abrirá cuando el atlas reúna más piezas."},
 {id:"ominoso",n:"Ominoso",d:"En espera: se abrirá cuando el atlas reúna más piezas."}];
const SUBPAG=Object.fromEntries(CONCEPTOS.filter(c=>c.vista).map(c=>[c.id,c.vista]));
document.getElementById("lista-conceptos").innerHTML=CONCEPTOS.map(c=>c.vista?`<a class="concepto" href="#${c.vista}" style="--c:${c.color}"><div class="img">${esc(c.n)}</div><div class="txt"><p>${esc(c.d)}</p><span class="rot">${GRADO[c.id]||0} relaciones en el atlas</span></div></a>`:`<div class="concepto espera"><div class="txt"><b>${esc(c.n)}</b><p>${esc(c.d)}</p></div></div>`).join("");
(function(){const m5=MAPAS.find(m=>m.id==="m5");const el=document.getElementById("paneles-pathos");
  el.innerHTML=m5.nodos.filter(id=>(P[id].img||P[id].pend)&&/^mn/.test(id)).map(id=>`<button data-id="${id}">${P[id].img?`<img loading="lazy" src="${IMG[P[id].img]}" alt="${esc(altDe(P[id]))}">`:`<div class="ph"><span><em>${esc(P[id].n)}</em><br>${TXT_PENDIENTE}</span></div>`}<span>${esc(P[id].n)}</span></button>`).join("");
  el.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>abrirLamina("m5",b.dataset.id)));})();

pintarApariciones();

function miniConst(m){const rnd=d3.randomLcg(m.id.charCodeAt(1)*7);const pos={};m.nodos.filter(id=>P[id]&&!P[id].frag).forEach(id=>pos[id]=id===m.centro?[150,100]:[30+rnd()*240,20+rnd()*160]);
  const ls=m.enlaces.filter(l=>pos[l.source]&&pos[l.target]).map(l=>`<line x1="${pos[l.source][0]}" y1="${pos[l.source][1]}" x2="${pos[l.target][0]}" y2="${pos[l.target][1]}" stroke="#8f99a3" stroke-opacity=".35" stroke-width=".8"/>`).join("");
  const ns=Object.entries(pos).map(([id,p])=>`<circle cx="${p[0]}" cy="${p[1]}" r="${id===m.centro?7:2.5+Math.min(4,Math.sqrt(GRADO[id]||1))}" fill="${id===m.centro?"#1c1b19":COLOR_T[P[id].t]}"/>`).join("");
  return `<svg class="ph0" viewBox="0 0 300 200" style="background:#ffffff">${ls}${ns}</svg>`;}
const COLOR_LAM={m1:"var(--coral)",m2:"var(--menta)",m3:"var(--amarillo)",m4:"var(--magenta)",m5:"var(--verde)",m6:"var(--azul)",m7:"var(--lima)"};
function ponerColorLam(id){document.documentElement.style.setProperty("--lam",COLOR_LAM[id]||"var(--amarillo)");}
function abrirLamina(id,selId){if(!location.hash.startsWith("#constelacion"))history.pushState(null,"","#constelacion/"+id);ruta(true);cambiarMapa(id,selId);}
function verPortada(){ponerColorLam(null);document.getElementById("portada-atlas").hidden=false;document.getElementById("area-mapa").hidden=true;document.getElementById("titulo-mapa").innerHTML='Atlas Icono<i class="clash">clash</i>';document.getElementById("ayuda-mapa").textContent="Elige un montaje para entrar. Cada uno reúne obras, conceptos y proyectos relacionados.";}
const imgUsadas=new Set();document.getElementById("pa-laminas").innerHTML=MAPAS.map(m=>{const im=m.nodos.map(id=>P[id]).find(p=>p&&p.img&&!imgUsadas.has(p.img));if(im)imgUsadas.add(im.img);const frase=(m.desc||"").split(/(?<=\.)\s/)[0];
  const np=m.nodos.filter(id=>P[id]).length;return `<button data-m="${m.id}" style="--lam:${COLOR_LAM[m.id]}">${im?`<img loading="lazy" width="300" height="200" src="${IMG[im.img]}" alt="${esc(altDe(im))}">`:miniConst(m)}<div class="txt-l"><b>${esc(m.nombre)}</b><span>${esc(frase)}</span><em>${np} piezas · ver montaje <span aria-hidden="true">→</span></em></div></button>`;}).join("");
document.querySelectorAll("#pa-laminas button").forEach(b=>b.addEventListener("click",()=>abrirLamina(b.dataset.m)));
document.getElementById("b-empezar").addEventListener("click",()=>document.getElementById("pa-laminas").scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"}));
document.getElementById("b-volver").addEventListener("click",verPortada);
/* change 6: Esc vuelve a la vista completa */
addEventListener("keydown",e=>{if(e.key==="Escape"&&location.hash==="#constelacion"&&modo==="mapa"&&!document.getElementById("area-mapa").hidden){elegir(mapa.centro);}});
/* ---------- rutas ---------- */
const VISTAS=["entrada","constelacion","taxonomia","iconologia","analisis","mesa","imagenes","investigaciones","conceptos","espectro","pathosformel","arquitectura","creditos","mapa-sitio"];const PADRE={analisis:"iconologia",espectro:"conceptos",pathosformel:"conceptos",mesa:"constelacion"};let iniciado=false;
function ruta(forzar){
  let h=(location.hash||"#entrada").slice(1),mid=null;
  if(h==="palimpsesto"){const id=document.getElementById("area-mapa").hidden?"m3":mapa.id;history.replaceState(null,"","#constelacion/"+id);ruta();if(modo!=="pila")document.getElementById("b-palimpsesto").click();return;}if(h.startsWith("constelacion/")){mid=h.slice(13);h="constelacion";}if(h.startsWith("analisis/"))h="analisis";
  let pz=null;if(h.startsWith("imagenes/")){pz=decodeURIComponent(h.slice(9));h="imagenes";}
  const v=VISTAS.includes(h)?h:"entrada";
  document.querySelectorAll("[data-vista]").forEach(s=>s.hidden=s.dataset.vista!==v);
  document.querySelectorAll(".tabs a,.tabbar a").forEach(a=>{if(a.getAttribute("href")==="#"+(PADRE[v]||v))a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");});
  if(v==="constelacion"&&forzar!==true){const m=mid&&MAPAS.find(x=>x.id===mid);
    if(m){if(mapa.id!==m.id||document.getElementById("area-mapa").hidden)cambiarMapa(m.id);}else verPortada();}
  const cambio=vistaPrev!==null&&(v!==vistaPrev||(v!=="constelacion"&&location.hash!==hashPrev));hashPrev=location.hash;
  if(cambio&&!pz)scrollTo(0,0);
  const t=v==="constelacion"&&mid&&MAPAS.find(x=>x.id===mid)?MAPAS.find(x=>x.id===mid).nombre:(TITULOS[v]||"");
  document.title=t?t+" · Atlas Iconoclash":"Atlas Iconoclash · Elver Chaparro Cardozo";
  vistaPrev=v;
  dispatchEvent(new CustomEvent("atlas:vista",{detail:{vista:v}}));
  if(pz)setTimeout(()=>irAPieza(pz),0);
  else if(cambio&&v!=="analisis")enfocarTitulo(v);
}
const TITULOS={constelacion:"Atlas",taxonomia:"Taxonomía visual",iconologia:"Iconografía e iconología",analisis:"Análisis de una obra",mesa:"Mesa de montaje",imagenes:"Imágenes",investigaciones:"Investigaciones y proyectos afines",conceptos:"Conceptos",espectro:"Espectro",pathosformel:"Pathosformel",arquitectura:"Cómo está hecho",creditos:"Créditos","mapa-sitio":"Mapa del sitio"};
let vistaPrev=null,hashPrev=location.hash;
/* lleva el foco al título de la vista para que teclado y lector de pantalla sigan el cambio */
function enfocarTitulo(v){const s=document.querySelector(`[data-vista="${v}"]`);const t=s&&s.querySelector("h1,[aria-level=\"1\"]");if(t){if(!t.hasAttribute("tabindex"))t.setAttribute("tabindex","-1");t.focus({preventScroll:true});}}
window.ATLAS_ENFOCAR=enfocarTitulo;
(function(){const ul=document.getElementById("ms-montajes");if(!ul)return;ul.innerHTML=MAPAS.map(m=>`<li><button type="button" class="ms-lam" data-m="${m.id}"><i style="background:${COLOR_LAM[m.id]||"var(--linea)"}"></i>${esc(m.nombre)}</button></li>`).join("");ul.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>abrirLamina(b.dataset.m)));})();
/* crédito breve de un detalle o comparación: la pieza de la que sale la imagen y su licencia */
function creditoDetalle(src,obraId){const base=x=>String(x||"").split("/").pop().replace(/\.jpg$/,"");const b=base(src);const ps=Object.values(P).filter(x=>x.img&&IMG[x.img]);
  let p=ps.find(x=>IMG[x.img]===src),rec=false;if(!p){p=ps.find(x=>IMG[x.img].includes("/panofsky/")&&b.startsWith(base(IMG[x.img])+"-"));rec=!!p;}
  if(!p)return "Detalle de la obra analizada";
  if(p.id===obraId)return /CC BY/.test(p.lic||"")?"Detalle de la obra analizada · "+p.lic:"Detalle de la obra analizada";
  return (p.lic||"")+(rec?" · recorte del Atlas":"");}
window.ATLAS_PIEZAS=P;window.ATLAS_IMG=IMG;window.ATLAS_MINI=mini;window.ATLAS_CREDITO=creditoDetalle;
addEventListener("hashchange",ruta); ruta();
document.querySelectorAll('.tabs a[href="#constelacion"]').forEach(a=>a.addEventListener("click",()=>{if(location.hash==="#constelacion")verPortada();}));

// Cómo está hecho: al pasar por una sección se encienden sus cruces
(()=>{const sv=document.getElementById("svg-sitio");if(!sv)return;
 const ls=[...sv.querySelectorAll(".k-l")],sats=[...sv.querySelectorAll(".k-sat")];
 const on=k=>{sv.classList.add("foco");const vec=new Set([k]);
  ls.forEach(l=>{const t=l.dataset.a===k||l.dataset.b===k;l.classList.toggle("on",t);if(t){vec.add(l.dataset.a);vec.add(l.dataset.b);}});
  sv.querySelectorAll(".k-n").forEach(n=>n.classList.toggle("on",vec.has(n.dataset.n)));
 };
 const off=()=>sv.classList.remove("foco");
 sv.querySelectorAll(".k-n").forEach(n=>{n.addEventListener("mouseenter",()=>on(n.dataset.n));n.addEventListener("focus",()=>on(n.dataset.n));n.addEventListener("mouseleave",off);n.addEventListener("blur",off);});})();

/* celular: menú de hamburguesa y ficha como bottom sheet (2026-12-04) */
(function(){
 const mq=matchMedia("(max-width:760px)");
 const bt=document.getElementById("b-menu"),nav=document.getElementById("menu-secciones"),velo=document.getElementById("velo-menu"),sec=document.getElementById("sec-actual");
 if(bt&&nav){
  const abrir=a=>{document.body.classList.toggle("menu-abierto",a);bt.setAttribute("aria-expanded",a);bt.setAttribute("aria-label",a?"Cerrar el menú":"Abrir el menú");
   if(a){const c=nav.querySelector('[aria-current="page"]')||nav.querySelector("a");setTimeout(()=>c&&c.focus(),50);}};
  bt.addEventListener("click",()=>abrir(!document.body.classList.contains("menu-abierto")));
  velo.addEventListener("click",()=>abrir(false));
  nav.addEventListener("click",e=>{if(e.target.closest("a"))abrir(false);});
  addEventListener("keydown",e=>{if(e.key==="Escape"&&document.body.classList.contains("menu-abierto")){abrir(false);bt.focus();}});
  mq.addEventListener("change",()=>{if(!mq.matches)abrir(false);});
  const ponerSec=()=>{const c=nav.querySelector('[aria-current="page"]');sec.textContent=c?c.textContent:"";};
  new MutationObserver(ponerSec).observe(nav,{subtree:true,attributes:true,attributeFilter:["aria-current"]});ponerSec();
 }
 const cons=document.getElementById("cons"),fi=document.getElementById("ficha"),lz=document.getElementById("lienzo");
 if(!cons||!fi)return;
 let porUsuario=0;
 /* la ficha sube como hoja también en tabletas en vertical: por debajo de 900 px va debajo del grafo (2026-12-08) */
 const mqH=matchMedia("(max-width:900px)");
 const aplicar=()=>{cons.classList.toggle("hoja-movil",mqH.matches);if(!mqH.matches)cons.classList.remove("hoja-plegada","hoja-fuera");};
 mqH.addEventListener("change",aplicar);aplicar();
 cons.classList.add("hoja-plegada");
 addEventListener("hashchange",()=>cons.classList.add("hoja-plegada"));
 const plegar=()=>cons.classList.add("hoja-plegada");
 /* la ficha se vuelve a dibujar con cada pieza: el botón de cerrar se repone si falta */
 const ponerCerrar=()=>{if(fi.querySelector(".hoja-cerrar"))return;const b=document.createElement("button");b.type="button";b.className="hoja-cerrar";b.setAttribute("aria-label","Cerrar la ficha");b.textContent="×";b.addEventListener("click",plegar);fi.prepend(b);};
 ponerCerrar();
 addEventListener("keydown",e=>{if(e.key==="Escape"&&cons.classList.contains("hoja-movil"))plegar();});
 document.getElementById("grafo")?.addEventListener("click",e=>{if(e.target.closest(".nodo"))porUsuario=Date.now();else plegar();},true);
 document.getElementById("grafo")?.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" ")porUsuario=Date.now();},true);
 fi.addEventListener("click",e=>{if(e.target.closest("[data-ir]"))porUsuario=Date.now();},true);
 new MutationObserver(()=>{ponerCerrar();if(Date.now()-porUsuario<1500){cons.classList.remove("hoja-plegada");fi.scrollTop=0;}}).observe(fi,{childList:true});
 fi.addEventListener("click",e=>{if(!cons.classList.contains("hoja-movil"))return;
  const r=fi.getBoundingClientRect();if(e.clientY-r.top<28&&fi.scrollTop===0)cons.classList.add("hoja-plegada");},true);
 let y0=null;
 fi.addEventListener("touchstart",e=>{y0=fi.scrollTop===0?e.touches[0].clientY:null;},{passive:true});
 fi.addEventListener("touchend",e=>{if(y0===null)return;const dy=e.changedTouches[0].clientY-y0;y0=null;
  if(dy>50)plegar();},{passive:true});
 if(lz&&"IntersectionObserver"in window)new IntersectionObserver(es=>es.forEach(en=>cons.classList.toggle("hoja-fuera",!en.isIntersecting)),{rootMargin:"0px 0px -15% 0px"}).observe(lz);
})();

/* ---------- barra de colores (gestos y áreas) y etiqueta de derechos: mismo lenguaje que Taxonomía e Iconografía ---------- */
const COLOR_GESTO={A:"#b23a2e",B:"#2f5d8a",C:"#b8731a",D:"#2a8a7e",E:"#7a5fc8"};
const NOMBRE_GESTO={A:"contra todas las imágenes",B:"contra congelar",C:"contra las del adversario",D:"rompe por cuidar",E:"se burla de todos"};
let gestoFoco=null, areaFoco=null;
function derechosDe(d){if(!d||d.t==="termino")return null;
  /* el crédito habla de la imagen; solo vale para la obra si la imagen es la obra (no "de referencia") */
  const credObra=d.cred&&!/imagen de referencia|no es el fotograma/i.test(d.cred)?d.cred:"";
  const txt=[credObra,d.fuente,d.der,d.lic].filter(Boolean).join(" ").toLowerCase();
  if(d.objeto)return {k:"ref",t:"Objeto científico"};
  if(d.doc&&!d.libre)return {k:"ref",t:"Documento de archivo"};
  if(d.der||/©|adagp|vg bild|derechos reservados/.test(txt))return {k:"der",t:"Con derechos de autor"};
  if(d.libre||/dominio público|cc0/.test(txt))return {k:"dp",t:"Dominio público"};
  if(/cc by|creative commons/.test(txt))return {k:"cc",t:"Licencia libre (CC)"};
  if(d.objeto)return {k:"ref",t:"Objeto científico"};
  if(d.img)return {k:"ref",t:"Imagen de referencia"};
  return {k:"der",t:"Imagen con derechos: sin reproducir"};}
function barraColores(){const bar=document.getElementById("gestos-bar");if(!bar||!mapa)return;
  const ns=mapa.nodos.map(id=>P[id]).filter(Boolean);
  const cuenta={};ns.forEach(n=>{if(n.gesto)cuenta[n.gesto]=(cuenta[n.gesto]||0)+1;});
  const areas=[];ns.forEach(n=>{if(n.area&&!areas.includes(n.area))areas.push(n.area);});
  const g=Object.keys(GESTOS).filter(k=>cuenta[k]);
  if(!g.length&&!areas.length){bar.hidden=true;bar.innerHTML="";return;}
  bar.hidden=false;
  bar.innerHTML=(g.length?`<div class="gb-fila"><span class="g-rot">Gestos según Latour</span>${g.map(k=>`<button type="button" class="gb-chip" data-g="${k}" style="--op:${COLOR_GESTO[k]}" aria-pressed="${gestoFoco===k}" title="${esc(GESTOS[k])}"><b>${k}</b> ${esc(NOMBRE_GESTO[k])} <span class="gb-n">${cuenta[k]}</span></button>`).join("")}</div>`:"")+
    (areas.length?`<div class="gb-fila"><span class="g-rot">Áreas curatoriales</span>${areas.map((a,i)=>[a,i,ns.filter(n=>n.area===a&&n.t!=="termino").length]).filter(x=>x[2]).map(([a,i,c])=>`<button type="button" class="gb-chip gb-area" data-a="${esc(a)}" style="--op:${COLOR_AREA[i%COLOR_AREA.length]}" aria-pressed="${areaFoco===a}">${esc(a)} <span class="gb-n">${c}</span></button>`).join("")}</div>`:"");
  bar.querySelectorAll("[data-g]").forEach(b=>b.addEventListener("click",()=>{const k=b.dataset.g;gestoFoco=gestoFoco===k?null:k;areaFoco=null;barraColores();resaltar();bar.querySelector(`[data-g="${k}"]`)?.focus();}));
  bar.querySelectorAll("[data-a]").forEach(b=>b.addEventListener("click",()=>{const k=b.dataset.a;areaFoco=areaFoco===b.dataset.a?null:b.dataset.a;gestoFoco=null;barraColores();resaltar();bar.querySelector(`[data-a="${CSS.escape(k)}"]`)?.focus();}));}
const COLOR_AREA=["#2f5d8a","#b23a2e","#21766c","#94600f","#7a5fc8","#b23d6e","#4f7027","#5e5e5e","#1f6f9e","#8a4b2a","#6a4fa0","#2e6b4f"];
{const _res=resaltar;resaltar=function(){_res();if(!nodeSel)return;
  if(gestoFoco||areaFoco){nodeSel.classed("atenuado",d=>gestoFoco?d.gesto!==gestoFoco:(d.area!==areaFoco&&!(d.t==="termino"&&d.n===areaFoco)));}
  nodeSel.each(function(d){const r=d3.select(this).select(".foto:not(.tag) rect");if(!r.empty()&&d.gesto)r.style("stroke",COLOR_GESTO[d.gesto]).attr("stroke-width",2.4);});};}
{const _cm=cambiarMapa;cambiarMapa=function(id,selId){gestoFoco=null;areaFoco=null;_cm(id,selId);barraColores();};}
{const _fi=ficha;ficha=function(d){_fi(d);const el=document.getElementById("ficha"),h=el&&el.querySelector("h2");if(!h)return;
  const chips=[];if(d.area)chips.push(`<span class="fi-chip" style="--op:${COLOR_AREA[Math.max(0,[...new Set(mapa.nodos.map(i=>P[i]&&P[i].area).filter(Boolean))].indexOf(d.area))%COLOR_AREA.length]}">${esc(d.area)}</span>`);
  if(d.gesto)chips.push(`<span class="fi-chip" style="--op:${COLOR_GESTO[d.gesto]}"><b>${d.gesto}</b> ${esc(NOMBRE_GESTO[d.gesto])}</span>`);
  if(d.citado)chips.push(`<span class="fi-der fi-der-ref">Citado en el ensayo, no exhibido</span>`);
  const der=derechosDe(d);if(der)chips.push(`<span class="fi-der fi-der-${der.k}">${esc(der.t)}</span>`);
  if(chips.length)h.insertAdjacentHTML("afterend",`<div class="fi-chips">${chips.join("")}</div>`);
  if(!d.img&&d.t!=="termino"){const ph=el.querySelector(".ph");if(ph){const html=`<div class="ph ficha-der fi-sinimg"><span class="fd-aut">${esc(d.autor||"")}</span><em class="fd-tit">${esc(d.n)}</em><span>${esc(d.fecha||"")}</span><span class="fd-nota">${der&&der.k==="dp"?"Obra en dominio público: imagen no incorporada.":d.objeto?"Objeto científico: el archivo no conserva su imagen.":"Imagen con derechos de autor: no se reproduce aquí."}${d.ver?` <a href="${esc(d.ver)}" target="_blank" rel="noopener noreferrer">Ver en la fuente ↗</a>`:""}</span></div>`;const vg=ph.closest(".ver-grande");/* el enlace a la fuente no puede quedar dentro del botón del visor (2026-12-10) */if(vg){ph.remove();vg.insertAdjacentHTML("beforebegin",html);}else ph.outerHTML=html;}}};}
barraColores();
/* la primera ruta se ejecutó antes de envolver ficha y cambiarMapa: rehacer solo en el Atlas */
if(/^#constelacion/.test(location.hash))ruta();
