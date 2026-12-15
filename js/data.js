// Datos del catálogo HK 2027. Para agregar o cambiar productos, edita solo este archivo.
const HK = {
  whatsapp: '51908018988',          // número de WhatsApp y de llamadas
  whatsappTexto: '+51 908 018 988',
  telefono: '+51 908 018 988',
  telefonoLlamar: '51908018988',
  email: 'ventashkinversiones@gmail.com',
  oficina: 'Av. Oscar R. Benavides 483 – Cercado de Lima',
  almacen: 'Galería Ferrecentro Int. 220',
};

const PULG9 = ['½"', '¾"', '1"', '1¼"', '1½"', '2"', '2½"', '3"', '4"'];
const PULG6 = ['½"', '¾"', '1"', '1¼"', '1½"', '2"'];
const PULG3 = ['½"', '¾"', '1"'];
const ROSCA = ['3/8"', '1/2"', '1/4"'];

const ANCHOS_BANDEJA = ['50 × 50', '100 × 50', '100 × 100', '150 × 100', '200 × 100', '250 × 100', '300 × 100',
  '350 × 100', '400 × 100', '450 × 100', '500 × 100', '550 × 100', '600 × 100'];
const tablaBandeja = {
  cols: ['Ítem', 'Ancho × Alto (mm)', 'Largo (m)', 'Espesores (mm)'],
  rows: ANCHOS_BANDEJA.map((a, i) => [i + 1, a, '2.40', '1 / 1.2 / 1.5']),
};
const ESPEC_BANDEJA = 'Espesores de 1 mm (1/24"), 1.2 mm (1/20") y 1.5 mm (1/16"), largo de 2.40 m. Fabricamos medidas especiales.';

const CATEGORIAS = [
  { id: 'bandejas', nombre: 'Bandejas portacables', icono: 'tray', desc: 'Ranuradas, tipo escalerilla y lisas, en fierro galvanizado de origen.' },
  { id: 'accesorios-bandeja', nombre: 'Accesorios de bandeja', icono: 'puzzle', desc: 'Tees, curvas, reducciones, uniones y tapas.' },
  { id: 'soporteria', nombre: 'Soportería', icono: 'bolt', desc: 'Riel strut, tacos, varillas, soportes y fijaciones.' },
  { id: 'conduit', nombre: 'Tubería Conduit', icono: 'pipe', desc: 'Sistemas EMT e IMC con sus accesorios.' },
  { id: 'galvanizados', nombre: 'Accesorios galvanizados', icono: 'gear', desc: 'Condulets, conectores, abrazaderas y más.' },
  { id: 'cajas', nombre: 'Cajas de paso', icono: 'box', desc: 'Cajas metálicas cuadradas, rectangulares y octagonales.' },
];

const PRODUCTOS = [
  // ---------- BANDEJAS ----------
  { cat: 'bandejas', nombre: 'Bandeja ranurada', img: 'bandeja-ranurada', destacado: true,
    desc: `Fierro galvanizado de origen. Organiza y protege el cableado, con ranuras que ventilan la instalación. ${ESPEC_BANDEJA}`,
    tabla: tablaBandeja },
  { cat: 'bandejas', nombre: 'Bandeja tipo escalerilla', img: 'bandeja-escalera', destacado: true,
    desc: `Fierro galvanizado de origen. Ideal para cableado pesado y alta ventilación, con travesaños robustos. ${ESPEC_BANDEJA}`,
    tabla: tablaBandeja },
  { cat: 'bandejas', nombre: 'Bandeja lisa', img: 'bandeja-lisa', destacado: true,
    desc: `Fierro galvanizado de origen. Fondo cerrado y tapa para proteger el cableado del polvo y los golpes. ${ESPEC_BANDEJA}`,
    tabla: tablaBandeja },

  // ---------- ACCESORIOS DE BANDEJA ----------
  { cat: 'accesorios-bandeja', nombre: 'Tee horizontal ranurada', img: 'tee-ranurada', desc: 'Derivación en T para bandeja ranurada.' },
  { cat: 'accesorios-bandeja', nombre: 'Reducción horizontal ranurada', img: 'reduccion-ranurada', desc: 'Transición entre bandejas de distinto ancho.' },
  { cat: 'accesorios-bandeja', nombre: 'Curva vertical externa ranurada', img: 'curva-vext-ranurada', desc: 'Cambio de nivel hacia abajo para bandeja ranurada.' },
  { cat: 'accesorios-bandeja', nombre: 'Curva vertical interna ranurada', img: 'curva-vint-ranurada', desc: 'Cambio de nivel hacia arriba para bandeja ranurada.' },
  { cat: 'accesorios-bandeja', nombre: 'Curva horizontal ranurada', img: 'curva-h-ranurada', desc: 'Cambio de dirección en el mismo plano.' },
  { cat: 'accesorios-bandeja', nombre: 'Desnivel tipo Z ranurado', img: 'desnivel-z', desc: 'Salva desniveles manteniendo la dirección del recorrido.' },
  { cat: 'accesorios-bandeja', nombre: 'Unión para bandeja ranurada', img: 'union-ranurada', desc: 'Empalme entre tramos, incluye pernos de fijación.' },
  { cat: 'accesorios-bandeja', nombre: 'Tee horizontal tipo escalera', img: 'tee-escalera', desc: 'Derivación en T para bandeja tipo escalera.' },
  { cat: 'accesorios-bandeja', nombre: 'Curva vertical externa tipo escalera', img: 'curva-vext-escalera', desc: 'Cambio de nivel hacia abajo para bandeja escalera.' },
  { cat: 'accesorios-bandeja', nombre: 'Curva horizontal tipo escalera', img: 'curva-h-escalera', desc: 'Cambio de dirección para bandeja escalera.' },
  { cat: 'accesorios-bandeja', nombre: 'Curva vertical interna tipo escalera', img: 'curva-vint-escalera', desc: 'Cambio de nivel hacia arriba para bandeja escalera.' },
  { cat: 'accesorios-bandeja', nombre: 'Unión para bandeja tipo escalera', img: 'union-escalera', desc: 'Empalme entre tramos tipo escalera, con pernos.' },
  { cat: 'accesorios-bandeja', nombre: 'Tapa final de bandeja', img: 'tapa-final', desc: 'Cierra el extremo de las bandejas evitando la entrada de polvo, humedad y daños en la instalación.' },

  // ---------- SOPORTERÍA ----------
  { cat: 'soporteria', nombre: 'Riel strut bajo', img: 'riel-strut', destacado: true, desc: 'Perfil ranurado para soporte y montaje de bandejas, tuberías y equipos.',
    tabla: { cols: ['Ítem', 'Ancho × Alto (mm)', 'Largo (m)', 'Espesor (mm)'],
      rows: [[1, '40 × 20', '2.4', '1.2'], [2, '40 × 20', '2.4', '1.5'], [3, '40 × 20', '3', '1.5'], [4, '40 × 20', '2.4', '2'], [5, '40 × 20', '3', '2'],
        [6, '40 × 40', '2.4', '1.2'], [7, '40 × 40', '2.4', '1.5'], [8, '40 × 40', '3', '1.5'], [9, '40 × 40', '2.4', '2'], [10, '40 × 40', '3', '2']] } },
  { cat: 'soporteria', nombre: 'Taco de expansión', img: 'taco-expansion', medidas: ROSCA, desc: 'Anclaje metálico para concreto.' },
  { cat: 'soporteria', nombre: 'Taco mariposa', img: 'taco-mariposa', medidas: ROSCA, desc: 'Anclaje para superficies huecas y drywall.' },
  { cat: 'soporteria', nombre: 'Punzón para taco de expansión', img: 'punzon', medidas: ['3/8"', '1/2"'], desc: 'Herramienta para asentar el taco de expansión.' },
  { cat: 'soporteria', nombre: 'Tuerca resorte', img: 'tuerca-resorte', medidas: ROSCA, desc: 'Fijación rápida dentro del riel strut.' },
  { cat: 'soporteria', nombre: 'Tuerca y arandela', img: 'tuerca-arandela', medidas: ROSCA, desc: 'Juego de fijación galvanizado.' },
  { cat: 'soporteria', nombre: 'Varilla roscada', img: 'varilla-roscada', medidas: ROSCA, desc: 'Disponible en largos de 1.80 m y 3 m.' },
  { cat: 'soporteria', nombre: 'Soporte en ángulo para bandejas', img: 'soporte-angulo', medidas: ['1 mm', '1.2 mm', '1.5 mm'],
    desc: 'Fabricado a la medida según tipo y tamaño de bandeja, para un montaje firme, alineado y resistente.' },
  { cat: 'soporteria', nombre: 'Soporte en ángulo con trapecio', img: 'soporte-trapecio', medidas: ['1 mm', '1.2 mm', '1.5 mm'],
    desc: 'Soporte reforzado con trapecio, fabricado a la medida de tu bandeja.' },
  { cat: 'soporteria', nombre: 'Disco de corte', img: 'disco-corte', medidas: ['4½"'], desc: 'Cortes precisos y limpios en productos Conduit y accesorios metálicos.' },

  // ---------- CONDUIT ----------
  { cat: 'conduit', nombre: 'Tubería EMT Conduit', img: 'tuberia-emt', destacado: true, medidas: PULG9,
    desc: 'Tubo de acero galvanizado de pared delgada que protege y enruta cables. Ideal para interiores en proyectos comerciales, industriales y residenciales.' },
  { cat: 'conduit', nombre: 'Conector EMT Conduit', img: 'conector-emt', medidas: PULG9, desc: 'Conexión de tubería EMT a cajas y tableros.' },
  { cat: 'conduit', nombre: 'Unión EMT Conduit', img: 'union-emt', medidas: PULG9, desc: 'Empalme entre tramos de tubería EMT.' },
  { cat: 'conduit', nombre: 'Curva EMT Conduit', img: 'curva-emt', medidas: PULG9, desc: 'Cambio de dirección para tubería EMT.' },
  { cat: 'conduit', nombre: 'Tubería IMC Conduit', img: 'tuberia-imc', destacado: true, medidas: PULG9,
    desc: 'Tubo metálico intermedio, más robusto que el EMT. Ideal para exteriores y zonas con riesgo de impactos, humedad o corrosión.' },
  { cat: 'conduit', nombre: 'Conector Hub', img: 'conector-hub', medidas: PULG9, desc: 'Conexión hermética de tubería IMC a cajas y equipos.' },
  { cat: 'conduit', nombre: 'Unión IMC', img: 'union-imc', medidas: PULG9, desc: 'Empalme roscado para tubería IMC.' },
  { cat: 'conduit', nombre: 'Curva IMC Conduit', img: 'curva-imc', medidas: PULG9, desc: 'Curva roscada para tubería IMC.' },

  // ---------- GALVANIZADOS ----------
  { cat: 'galvanizados', nombre: 'Condulet rectangular', img: 'condulet-rectangular', medidas: PULG3, desc: 'Caja condulet para salidas y empalmes.' },
  { cat: 'galvanizados', nombre: 'Condulet octagonal', img: 'condulet-octagonal', medidas: PULG3, desc: 'Caja condulet de forma octagonal.' },
  { cat: 'galvanizados', nombre: 'Condulet cuadrada', img: 'condulet-cuadrada', medidas: PULG3, desc: 'Caja condulet cuadrada de doble salida.' },
  { cat: 'galvanizados', nombre: 'Condulet tipo LB', img: 'condulet-lb', medidas: PULG6, desc: 'Cambio de dirección a 90° con salida posterior.' },
  { cat: 'galvanizados', nombre: 'Condulet tipo LR', img: 'condulet-lr', medidas: PULG6, desc: 'Cambio de dirección a 90° con salida a la derecha.' },
  { cat: 'galvanizados', nombre: 'Condulet tipo LL', img: 'condulet-ll', medidas: PULG6, desc: 'Cambio de dirección a 90° con salida a la izquierda.' },
  { cat: 'galvanizados', nombre: 'Condulet tipo C', img: 'condulet-c', medidas: PULG6, desc: 'Paso recto para registro de cableado.' },
  { cat: 'galvanizados', nombre: 'Condulet tipo T', img: 'condulet-t', medidas: PULG6, desc: 'Derivación en T para tubería.' },
  { cat: 'galvanizados', nombre: 'Conector hermético recto', img: 'conector-hermetico-recto', medidas: ['⅜"', ...PULG9], desc: 'Conexión hermética para tubería flexible.' },
  { cat: 'galvanizados', nombre: 'Conector hermético curvo', img: 'conector-hermetico', medidas: ['⅜"', ...PULG9], desc: 'Conector hermético a 90° para tubería flexible.' },
  { cat: 'galvanizados', nombre: 'Tubería flexible (metal cubierto con PVC)', img: 'tuberia-flexible', medidas: ['⅜"', ...PULG9], desc: 'Flexible y hermética, para conexiones a equipos y zonas con vibración.' },
  { cat: 'galvanizados', nombre: 'Abrazadera de una oreja', img: 'abrazadera-una-oreja', medidas: PULG9, desc: 'Sujeción de tubería a superficie.' },
  { cat: 'galvanizados', nombre: 'Abrazadera de dos orejas', img: 'abrazadera-dos-orejas', medidas: PULG9, desc: 'Sujeción reforzada con doble anclaje.' },
  { cat: 'galvanizados', nombre: 'Abrazadera tipo strut', img: 'abrazadera-strut', medidas: ['½"', '¾"', '1"', '1¼"', '1½"', '2"', '2½"', '3"', '3½"', '4"'], desc: 'Fija la tubería directamente al riel strut.' },
  { cat: 'galvanizados', nombre: 'Abrazadera tipo Caddy (tipo "O")', img: 'abrazadera-caddy', medidas: PULG9.slice(0, 8), desc: 'Abrazadera colgante para varilla roscada.' },
  { cat: 'galvanizados', nombre: 'Colgador tipo gota', img: 'colgador-gota', medidas: PULG9, desc: 'Suspensión de tubería desde varilla roscada.' },
  { cat: 'galvanizados', nombre: 'Ciclán', img: 'ciclan', medidas: PULG9.slice(0, 8), desc: 'Sujeción a vigas y estructuras metálicas.' },
  { cat: 'galvanizados', nombre: 'Reducción bushing', img: 'reduccion-bushing', desc: 'Reduce el diámetro de entrada en cajas y accesorios.',
    tabla: { cols: ['Ítem', 'De', 'A'], rows: [['1', '¾"', '½"'], ['2', '1"', '½"'], ['3', '1"', '¾"'], ['4', '1¼"', '½"'], ['5', '1¼"', '¾"'], ['6', '1¼"', '1"'], ['7', '1½"', '½"'], ['8', '1½"', '¾"'], ['9', '1½"', '1"'], ['10', '1½"', '¼"'], ['11', '2"', '½"'], ['12', '2"', '¾"'], ['13', '2"', '1"'], ['14', '2"', '1¼"'], ['15', '2"', '1½"']] } },
  { cat: 'galvanizados', nombre: 'Codo pull', img: 'codo-pull', medidas: PULG3, desc: 'Codo con tapa de registro para facilitar el cableado.' },
  { cat: 'galvanizados', nombre: 'Conector de tubo rígido a flexible', img: 'conector-rigido-flexible', medidas: PULG3, desc: 'Transición entre tubería rígida y flexible.' },
  { cat: 'galvanizados', nombre: 'Tapas herméticas (incluye jebe)', img: 'tapas-hermeticas', desc: 'Acero galvanizado (LAF) para subestaciones, viviendas, centros comerciales, minería y hospitales.' },

  // ---------- CAJAS ----------
  { cat: 'cajas', nombre: 'Cajas metálicas cuadradas', img: 'cajas-cuadradas', destacado: true, desc: 'Acero galvanizado (LAF). Para viviendas, centros comerciales, minería y hospitales.',
    tabla: { cols: ['Ítem', 'Alto × Ancho (mm)', 'Profundidad (mm)', 'Espesores (mm)'],
      rows: [['100 x 100', '50'], ['100 x 100', '75'], ['100 x 100', '100'], ['125 x 125', '75'], ['150 x 150', '75'], ['150 x 150', '100'], ['200 x 200', '75'], ['200 x 200', '100'], ['200 x 200', '150'], ['250 x 250', '100'], ['250 x 250', '150'], ['300 x 300', '100'], ['300 x 300', '150'], ['300 x 300', '200'], ['350 x 350', '100'], ['350 x 350', '150'], ['400 x 400', '100'], ['400 x 400', '150'], ['400 x 400', '200'], ['450 x 450', '100'], ['450 x 450', '150'], ['500 x 500', '100'], ['500 x 500', '150'], ['500 x 500', '200'], ['600 x 600', '150'], ['650 x 350', '150']]
        .map((r, i) => [i + 1, r[0], r[1], '1 / 1.2 / 1.5']) } },
  { cat: 'cajas', nombre: 'Cajas metálicas rectangular y octagonal', img: 'cajas-rect-oct', desc: 'Acero galvanizado (LAF). Para subestaciones, viviendas, centros comerciales y minería.' },
  { cat: 'cajas', nombre: 'Tapas ciegas metálicas', img: 'tapas-ciegas', desc: 'Acero galvanizado (LAF). Cierre seguro para cajas de paso.' },
];
