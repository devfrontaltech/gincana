// Aquí se configura todo. tipo: "palabra" | "codigo" | "reto" | "dados" | "regalo"
// "pendiente" = minijuego sin programar (de momento se pasa con su respuesta)
// respuesta: texto, o lista ["opcion 1", "opcion 2"]. Da igual mayúsculas y tildes.
const CODIGO_MAESTRO = "CAMBIAR-MAESTRO"; // pasa cualquier prueba y valida las trampas

const p = (tipo, texto, nota, extra = {}) => ({ tipo, texto, nota, respuesta: "CAMBIAR", pista: "", ...extra });
const PRUEBAS = [ // el orden de la lista es el número de casilla
  // Tramo 1: en casa
  p("palabra", "Adivina la película: (acertijo)", "Escribir acertijo"),
  p("palabra", "Resuelve este acertijo: (acertijo)", "Escribir acertijo"),
  p("palabra", "Adivina quién es: (persona famosa)", "Elegir persona"),
  p("palabra", "Descifra el mensaje: (mensaje cifrado)", "Preparar cifrado"),
  p("pendiente", "Une los puntos", "Minijuego"),
  p("pendiente", "Juego de memoria", "Minijuego"),
  p("pendiente", "Puzle con código en el reverso", "Pasar la foto"),
  p("regalo", "Primer regalo: (dónde está)", "Comprar y esconder regalo 1"),
  // Tramo 2: por el pueblo
  p("codigo", "Llama a ___ y pídele el código.", "Avisar a la persona"),
  p("codigo", "Ve al bar y consigue el código.", "Dejar tarjeta en el bar"),
  p("codigo", "Encuentra el QR escondido y escribe su código.", "Imprimir y colocar QR 1"),
  p("palabra", "¿Qué es esta silueta?", "Preparar imagen"),
  p("codigo", "Busca en tu monedero.", "Meter código en el monedero"),
  p("codigo", "Escanea el segundo QR y escribe su código.", "Imprimir y colocar QR 2"),
  p("pendiente", "Laberinto de la bola", "Minijuego"),
  p("reto", "Trampa: ¡haz 10 sentadillas!", "Validar con el código maestro"),
  p("regalo", "Segundo regalo: (dónde está)", "Comprar y esconder regalo 2"),
  // Tramo 3: vuelta a casa
  p("palabra", "Adivina la película con estas pistas: (pistas)", "Escribir pistas"),
  p("palabra", "Adivina el personaje: (pistas)", "Escribir pistas"),
  p("palabra", "¿Qué canción suena?", "Pasar el audio"),
  p("dados", "Saca 8 o más con los dados.", "", { minimo: 8 }),
  p("pendiente", "Traza el camino sin salirte", "Minijuego"),
  p("pendiente", "Encuentra las diferencias", "Pasar las dos imágenes"),
  p("pendiente", "La serpiente", "Minijuego"),
  p("pendiente", "Puzle de la foto familiar", "Pasar la foto"),
  p("regalo", "El gran regalo: (dónde está)", "Comprar y esconder regalo 3"),
];
