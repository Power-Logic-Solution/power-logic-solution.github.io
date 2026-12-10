// ============================================================
//  CONTENIDO DEL PORTAFOLIO — Power Logic Solutions
//  Edita los textos aquí; el diseño se actualiza solo.
//  Para fotos: súbelas a la carpeta "portafolio/fotos/" y pon
//  el nombre en  foto: "fotos/mi-foto.jpg"
// ============================================================
window.SITIO = {
  empresa: "Power Logic Solutions",
  ciudad: "Bolivia",

  // Contacto (déjalo vacío "" para ocultarlo)
  whatsapp: "",          // solo números con código de país, ej. "59170000000"
  telefono: "",          // como quieres que se vea, ej. "+591 700 00000"
  correo: "",            // ej. "ventas@powerlogic.com.bo"
  direccion: "",
  horario: "Lunes a viernes, 8:30 a 18:30",

  titulo: "Ingeniería eléctrica y automatización para la industria",
  intro: "Diseñamos, instalamos y mantenemos sistemas eléctricos y de control para plantas, empresas y edificios. Un solo equipo desde el estudio hasta la puesta en marcha.",

  servicios: [
    { icono: "tablero", nombre: "Tableros eléctricos y de control",
      texto: "Diseño, fabricación y montaje de tableros de distribución, fuerza, transferencia y control a la medida de cada instalación." },
    { icono: "plc", nombre: "Automatización industrial",
      texto: "Programación de PLC, pantallas HMI y variadores de frecuencia para automatizar procesos y máquinas." },
    { icono: "rayo", nombre: "Instalaciones eléctricas",
      texto: "Instalaciones industriales y comerciales en baja y media tensión, canalizaciones, iluminación y puesta a tierra." },
    { icono: "llave", nombre: "Mantenimiento eléctrico",
      texto: "Mantenimiento preventivo y correctivo, termografía e inspección de equipos para evitar paradas no programadas." },
    { icono: "onda", nombre: "Calidad de energía",
      texto: "Mediciones, análisis de consumo, corrección del factor de potencia y estudios de carga." },
    { icono: "monitor", nombre: "Monitoreo y SCADA",
      texto: "Sistemas de supervisión y adquisición de datos para ver y controlar la operación en tiempo real." }
  ],

  // Proyectos de EJEMPLO: reemplázalos por los vuestros (con foto si tienes)
  proyectos: [
    { categoria: "Tableros", nombre: "Tablero general de distribución para planta industrial",
      texto: "Diseño, armado y montaje de tablero general con protecciones y medición.", anio: "2026", foto: "" },
    { categoria: "Automatización", nombre: "Automatización de línea de producción",
      texto: "Programación de PLC y HMI para el control de arranque, secuencias y alarmas.", anio: "2026", foto: "" },
    { categoria: "Instalaciones", nombre: "Instalación eléctrica de nave industrial",
      texto: "Canalizaciones, iluminación LED, tomas de fuerza y sistema de puesta a tierra.", anio: "2025", foto: "" },
    { categoria: "Mantenimiento", nombre: "Plan de mantenimiento preventivo anual",
      texto: "Inspecciones programadas, termografía y ajuste de conexiones en tableros.", anio: "2025", foto: "" },
    { categoria: "Energía", nombre: "Corrección del factor de potencia",
      texto: "Medición de calidad de energía e instalación de banco de capacitores automático.", anio: "2025", foto: "" },
    { categoria: "Automatización", nombre: "Supervisión remota de equipos",
      texto: "Sistema de monitoreo con alarmas y registro de variables eléctricas.", anio: "2024", foto: "" }
  ],
  proyectosSonEjemplo: true,   // cambia a false cuando pongas proyectos reales

  pasos: [
    { nombre: "Visita y diagnóstico", texto: "Vamos a tu instalación, escuchamos la necesidad y levantamos la información técnica." },
    { nombre: "Propuesta y cotización", texto: "Te entregamos una solución clara con alcance, plazos y costo detallado." },
    { nombre: "Ejecución", texto: "Fabricamos, instalamos y programamos con personal propio y seguimiento constante." },
    { nombre: "Entrega y soporte", texto: "Pruebas, puesta en marcha, documentación y acompañamiento después de la entrega." }
  ],

  sectores: ["Industria manufacturera", "Energía", "Alimentos y bebidas", "Comercio y edificios", "Minería", "Servicios"]
};
