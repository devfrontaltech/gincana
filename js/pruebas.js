// Aquí se configura todo. tipo: "palabra" | "codigo" | "reto" | "dados" | "regalo"
// "pendiente" = minijuego sin programar (de momento se pasa con su respuesta)
// respuesta: texto, o lista ["opcion 1", "opcion 2"]. Da igual mayúsculas y tildes.
const CODIGO_MAESTRO = "2001"; // pasa cualquier prueba y valida las trampas

const p = (tipo, texto, nota, extra = {}) => ({ tipo, texto, nota, respuesta: "CAMBIAR", pista: "", ...extra });
const PRUEBAS = [ // el orden de la lista es el número de casilla
  // Tramo 1: en casa
  p("palabra","Adivina la película: en mi ciudad manda un león, en las ventanillas atienden perezosos y alguien muy pequeño demuestra que puede llevar placa.","",{respuesta:["zootropolis","zootropia","zootopia"],pista:"La protagonista tiene las orejas muy largas."}),
  p("palabra","Nací entre huertos junto al Llobregat. Hoy me reconoces por mis bloques altos en fila, pero guardo una ermita mucho más vieja que ellos. La línea roja pasa a verme. ¿Qué barrio soy?","",{respuesta:"bellvitge",pista:"Un gran hospital lleva mi nombre."}),
  p("palabra","Nací en Texas. Cacé demonios con mi hermano en un Impala negro durante quince temporadas y después fui un superhéroe nada ejemplar. ¿Quién soy? (el actor)","",{respuesta:["jensen ackles","jensen"],pista:"Fue Dean Winchester."}),
  p("palabra","El cuervo ha adelantado cada letra tres pasos en el abecedario. Descifra: QDYLGDG","Cifrado César (+3)",{respuesta:"navidad",pista:"Retrocede tres letras: la D es una A."}),
  p("juego","Une los puntos en orden.","",{juego:"puntos"}),
  p("juego","Memoriza las runas y encuentra las parejas.","",{juego:"memoria"}),
  p("juego","Completa el puzle (toca dos piezas para cambiarlas) y gíralo.","",{juego:"puzle",foto:"img/puzzle1.jpg",respuesta:"CUERVO"}),
  p("regalo","¡Regalo desbloqueado!","Tener listo un regalo"),
  // Tramo 2: por el pueblo
  p("codigo","Llama a nuestra amiga Cris y pídele el código.","Dar el código a Cris",{respuesta:"X9K4M7Q2Z8P6R1T5"}),
  p("codigo","Ve a La Gralla y consigue el código.","Dejar el código en La Gralla",{respuesta:"83917462"}),
  p("codigo","Te acompaño en cada viaje, pero siempre voy detrás. Me trago maletas y bolsas de la compra sin protestar, y hoy te guardo un secreto. Encuéntrame, escanéalo y escribe el código.","QR 1 en el maletero del coche",{pista:"Necesitarás las llaves del coche.",respuesta:"K7X29M4Q81"}),
  p("palabra","¿Qué esconde esta silueta? Búscalo en casa y escribe qué es.","",{respuesta:"gnomo",imagen:"img/gnomo.png",pista:"Es pequeño, con barba y gorro puntiagudo."}),
  p("regalo","¡Regalo desbloqueado!","Tener listo un regalo"),
  p("codigo","Algo nuevo se ha colado en tu monedero. Encuéntralo.","Meter el código en el monedero",{respuesta:"R8M3Z7K21Q"}),
  p("codigo","Bajo tus sueños hay un escondite: mira dentro de la cama canapé, escanea el QR y escribe su código.","QR 2 dentro del canapé",{respuesta:"H0GW4RTZ93"}),
  p("juego","Lleva la bola hasta la marca verde. Inclina el móvil o arrástrala con el dedo.","",{juego:"laberinto"}),
  p("reto","¡Trampa! Has de hacer:","Validar con el código maestro",{opciones:["10 flexiones","10 abdominales","10 sentadillas"]}),
  p("regalo","¡Regalo desbloqueado!","Tener listo un regalo"),
  // Tramo 3: vuelta a casa
  p("palabra","Adivina la película: cinco hermanas, una madre empeñada en casarlas, un baile y un señor rico insoportable… al principio.","",{respuesta:"orgullo y prejuicio",pista:"La protagonista se llama Elizabeth Bennet."}),
  p("palabra","Subí en un ascensor sin recordar ni mi nombre. Vivo rodeado de muros que se mueven y me atreví a pasar la noche entre ellos. ¿Cómo me llamo?","",{respuesta:"thomas",pista:"Corro en un laberinto."}),
  p("palabra","Escucha con atención la canción que vas a oír. ¿Cómo se llama?","Poner yo la canción desde mi móvil",{respuesta:["one piece","onepiece"],pista:"Piratas y un sombrero de paja."}),
  p("dados","Saca 8 o más con los dados.","",{minimo:8}),
  p("regalo","¡Regalo desbloqueado!","Tener listo un regalo"),
  p("juego","Sigue el camino de verde a rojo sin salirte ni levantar el dedo.","",{juego:"trazo"}),
  p("juego","Encuentra las 7 diferencias.","",{juego:"diferencias"}),
  p("juego","Alimenta a Jörmungandr, la serpiente.","",{juego:"serpiente",meta:10}),
  p("juego","Recompón el recuerdo y gíralo.","",{juego:"puzle",foto:"img/puzzle2.jpg",respuesta:"FAMILIA"}),
  p("regalo","¡Regalo desbloqueado!","Tener listo un regalo"),
];
