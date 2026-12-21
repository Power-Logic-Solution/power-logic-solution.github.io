// ============================================================
//  CONTENIDO DEL PORTAFOLIO — Power Logic Solutions
//  Edita los textos aquí; el diseño se actualiza solo.
//  Proyectos: cada uno lleva un "icono" (escudo, documento, salida, permiso, montacargas, camion, cubos, caja, grafico, flujo, movil, red...)
// ============================================================
window.SITIO = {
  empresa: "Power Logic Solutions",

  // Contacto (déjalo vacío "" para ocultarlo)
  whatsapp: "59173790000",                 // número para el botón de WhatsApp
  telefonos: ["+591 73790000", "+591 78328568"],
  correo: "p.logicsolutions@gmail.com",
  instagram: "power_logicsolutions",
  linkedin: "https://www.linkedin.com/company/power-logic-solution/",
  ciudad: "Cochabamba, Bolivia",

  titulo: "Seamos tu aliado digital",
  intro: "Somos un equipo especializado en soluciones digitales con Microsoft Power Platform. Diseñamos e implementamos aplicaciones y flujos automatizados que permiten a las empresas reducir procesos manuales, mejorar el control operativo y tomar mejores decisiones.",

  problemas: [
    "Formularios en papel que se pierden, llegan tarde o son ilegibles.",
    "Aprobaciones lentas que se traban en correos o firmas físicas.",
    "Reportes en Excel desactualizados, con errores o sin versión oficial.",
    "Información dispersa en Excel, correos o talonarios.",
    "Datos importantes enviados por WhatsApp, imposibles de rastrear.",
    "Inspecciones, mantenimientos o permisos sin control ni seguimiento.",
    "No sabes quién hizo una tarea, cuándo la hizo ni si la completó.",
    "No puedes acceder a la información si no estás en la oficina.",
    "Retrabajo constante por procesos manuales y errores humanos.",
    "Pérdida diaria de tiempo, dinero y productividad."
  ],

  // Servicios agrupados por segmento. "herramientas" muestra los íconos de producto:
  // powerapps, automate, powerbi, sharepoint, excel, teams, outlook, forms, web
  segmentos: [
    { id: "apps", nombre: "Aplicaciones a medida", herramientas: ["powerapps", "sharepoint", "forms"],
      texto: "Reemplazamos papel y planillas por apps propias de tu empresa, en PC, celular o tablet." },
    { id: "automatizacion", nombre: "Automatización de procesos", herramientas: ["automate", "outlook", "teams"],
      texto: "Las tareas repetitivas se hacen solas: aprobaciones, avisos, recordatorios y reportes." },
    { id: "datos", nombre: "Datos y reportes", herramientas: ["powerbi", "excel", "sharepoint"],
      texto: "Tu información en un solo lugar y tableros para decidir con datos actualizados." },
    { id: "web", nombre: "Páginas y sistemas web", herramientas: ["web"],
      texto: "Presencia en internet y sistemas listos para negocios: consultorios, gimnasios y más." },
    { id: "soporte", nombre: "Consultoría y soporte", herramientas: [],
      texto: "Te acompañamos antes, durante y después de cada proyecto." }
  ],

  servicios: [
    { segmento: "apps", icono: "idea", etiqueta: "Power Apps", nombre: "Aplicaciones personalizadas en Power Apps",
      texto: "Apps a la medida de tus procesos: formularios, registros, inspecciones, inventarios y más, en una sola plataforma." },
    { segmento: "apps", icono: "movil", etiqueta: "Movilidad", nombre: "Aplicaciones móviles con Power Apps",
      texto: "Apps multiplataforma que funcionan en PC, celular o tablet, también con escaneo de códigos." },
    { segmento: "apps", icono: "ciclo", etiqueta: "Modernización", nombre: "Migración y modernización de aplicaciones",
      texto: "Llevamos tus planillas, formularios y sistemas antiguos a soluciones modernas." },
    { segmento: "automatizacion", icono: "flujo", etiqueta: "Power Automate", nombre: "Automatización de procesos y reportes con Power Automate",
      texto: "Aprobaciones, notificaciones, recordatorios y reportes que se generan y envían solos." },
    { segmento: "automatizacion", icono: "red", etiqueta: "Microsoft 365", nombre: "Integración con Microsoft 365",
      texto: "Conectamos tus apps con Teams, Outlook, Forms, Excel, SharePoint y OneDrive." },
    { segmento: "datos", icono: "grafico", etiqueta: "Power BI", nombre: "Dashboards y reportes en Power BI",
      texto: "Reportes en tiempo real para tomar decisiones rápidas con datos siempre actualizados." },
    { segmento: "datos", icono: "documento", etiqueta: "Excel y SharePoint", nombre: "Orden de datos en Excel y SharePoint",
      texto: "De archivos sueltos a listas y bases ordenadas, con una sola versión oficial de la información." },
    { segmento: "web", icono: "web", etiqueta: "Presencia digital", nombre: "Páginas web para tu negocio",
      texto: "Página rápida y moderna, lista para celular, con botón de WhatsApp y tus servicios." },
    { segmento: "web", icono: "cubos", etiqueta: "Listos para usar", nombre: "Sistemas web listos para usar", enlace: "#sistemas",
      texto: "Sistemas terminados que instalamos con el nombre de tu negocio en pocos días." },
    { segmento: "soporte", icono: "objetivo", etiqueta: "Estrategia", nombre: "Consultoría de automatización",
      texto: "Analizamos tus procesos e identificamos qué digitalizar y automatizar primero." },
    { segmento: "soporte", icono: "soporte", etiqueta: "Confiabilidad", nombre: "Mantenimiento y soporte técnico",
      texto: "Acompañamiento, mejoras y soporte para las aplicaciones que desarrollamos." }
  ],

  // Sistemas web listos para usar. La demo no se muestra en la página: se envía personalmente.
  // Cada sistema y cada punto de "incluye" lleva un ícono. Deja "precio" vacío "" para no mostrarlo.
  sistemas: [
    { icono: "diente", nombre: "Sistema para consultorios dentales", para: "Para dentistas independientes",
      texto: "Agenda, pacientes y cobros del consultorio en un solo lugar, desde la computadora o el celular.",
      incluye: [
        { icono: "calendario", texto: "Agenda por día o semana y recordatorios por WhatsApp" },
        { icono: "ficha", texto: "Ficha del paciente con odontograma e historia clínica" },
        { icono: "dinero", texto: "Pagos por tratamiento y planes de cuotas: sabes quién debe y cuánto" },
        { icono: "equipo", texto: "Doctores con horarios, comisiones y su propia agenda" },
        { icono: "documento", texto: "Recetas, presupuestos y recibos listos para imprimir" } ],
      precio: "" },
    { icono: "medidor", nombre: "Sistema de mediciones ocupacionales", para: "Para consultores de higiene y seguridad",
      texto: "Registra las mediciones por empresa y puesto de trabajo, evalúa si cumplen y entrega el informe en PDF.",
      incluye: [
        { icono: "edificio", texto: "Empresas, puestos y evaluaciones por puesto" },
        { icono: "grafico", texto: "Iluminación, ruido, vibración y carga de fuego con cálculo automático" },
        { icono: "reloj", texto: "Seguimiento de acciones correctivas y próximas mediciones" },
        { icono: "escudo", texto: "Control de calibración de equipos" },
        { icono: "documento", texto: "Informe técnico con tu nombre, listo para imprimir o guardar en PDF" } ],
      precio: "" }
  ],

  // Categorías del portafolio (cada proyecto indica la suya con "categoria")
  categorias: [
    { id: "seguridad", nombre: "Seguridad industrial", icono: "escudo",
      texto: "Aplicaciones que digitalizan la gestión de seguridad: permisos, evacuaciones, hojas de seguridad y reportes en tiempo real." },
    { id: "logistica", nombre: "Logística y almacenes", icono: "caja",
      texto: "Control de almacenes, despachos y equipos: escaneo de códigos, inventario por posición y mantenimiento de montacargas." }
  ],

  proyectos: [
    { categoria: "seguridad", nombre: "Sistema de Gestión de Seguridad Industrial", cliente: "",
      tecnologias: ["Power Apps", "Power Automate", "OneDrive"], icono: "escudo",
      desafio: ["Información dispersa en múltiples documentos.", "Acceso lento a datos y reportes desactualizados.", "Procesos manuales propensos a errores."],
      solucion: ["Aplicación personalizada que integra toda la información en una sola plataforma.", "Automatización de reportes digitales en tiempo real.", "Acceso inmediato desde cualquier dispositivo."],
      resultados: ["Datos siempre actualizados y accesibles en una sola plataforma.", "Reducción de errores al eliminar procesos manuales.", "Reportes en tiempo real, automáticos y personalizados."] },
    { categoria: "seguridad", nombre: "Visualizador de Hojas de Seguridad", cliente: "",
      tecnologias: ["Power Apps"], icono: "documento",
      desafio: ["Hojas en formato físico para la operación.", "Dificultad para buscar.", "Gran cantidad de hojas de seguridad.", "Desactualización por impresión de hojas."],
      solucion: ["Aplicación para visualizar las hojas de seguridad.", "Administradores con facilidad de edición."],
      resultados: ["Aplicación al alcance de cualquier operador y en variedad de dispositivos.", "Cambios en las hojas de seguridad de manera sencilla."] },
    { categoria: "seguridad", nombre: "Lista de Evacuación", cliente: "",
      tecnologias: ["Power Apps", "Power Automate"], icono: "salida",
      desafio: ["Listas de personal en constante cambio.", "Llamado de listas manual en los puntos de encuentro.", "Cruce de listas manuales entre brigadistas.", "Sin ubicación exacta de las personas en una evacuación."],
      solucion: ["Aplicación de llamado de lista en tiempo real del personal evacuado.", "Generación automática de la lista final en todos los puntos."],
      resultados: ["Aplicación para brigadistas.", "Lista de personal evacuado por punto de encuentro.", "Búsqueda de personal en los diferentes puntos.", "Opción de agregar personal a la lista predeterminada."] },
    { categoria: "seguridad", nombre: "Permisos de Trabajo", cliente: "",
      tecnologias: ["Power Apps", "Power Automate", "Microsoft Teams"], icono: "permiso",
      desafio: ["Permisos de trabajo manuales.", "Difícil gestión y almacenamiento de permisos finalizados."],
      solucion: ["Formularios de apertura y cierre de permisos en la aplicación.", "Permisos digitales y respaldos almacenados digitalmente.", "Recordatorios de supervisión."],
      resultados: ["Aplicación para la gestión de permisos.", "Recordatorios mediante Teams para la supervisión.", "Fácil almacenamiento y acceso a permisos finalizados."] },
    { categoria: "logistica", nombre: "Estándar MHE", cliente: "",
      tecnologias: ["Power Apps", "Power Automate", "Power BI"], icono: "montacargas",
      desafio: ["Cumplimiento de puntos específicos del estándar MHE.", "Registros manuales.", "Personal operativo no familiarizado.", "Falta de control operativo.", "Mantenimiento no eficiente."],
      solucion: ["Aplicación integral con los módulos solicitados por el estándar.", "Notificación de llenado de registros.", "Aviso de horas para mantenimiento preventivo.", "Documentos con acceso sencillo.", "Dashboard de control."],
      resultados: ["Eliminación de registros manuales.", "Control en tiempo real de equipos.", "Control de equipos autorizados para el personal.", "Acceso rápido a reportes y documentos."] },
    { categoria: "logistica", nombre: "Salidas de almacén 3D", cliente: "",
      tecnologias: ["Power Apps", "Power Automate"], icono: "camion",
      desafio: ["Registros manuales.", "Personal operativo no familiarizado.", "Errores humanos de transcripción."],
      solucion: ["Escaneo de códigos de barras de productos.", "Registro digital de salidas.", "Generación automática de hojas de despacho."],
      resultados: ["Eliminación de registros físicos.", "Reducción de errores humanos.", "Trazabilidad de despachos de almacén.", "Hojas de despacho listas para imprimir."] },
    { categoria: "logistica", nombre: "WMS 3D", cliente: "",
      tecnologias: ["Power Apps", "Power Automate"], icono: "cubos",
      desafio: ["Racks sin codificación.", "Diferencias en inventarios."],
      solucion: ["Aplicación de ingreso y salida de productos en los racks.", "Escaneo de productos y posiciones.", "Visualización del stock actual.", "Aplicación específica para calidad y supervisores.", "Flujos de liberación y bloqueo de productos en cuarentena."],
      resultados: ["Aplicación al alcance de operadores y supervisores en cualquier dispositivo.", "Codificación de las posiciones de racks del almacén.", "Acceso al stock de manera sencilla y rápida.", "Movimientos registrados en la aplicación."] }
  ],

  // Comparativa: proceso manual vs. con Microsoft 365 (ejemplo de inspección)
  comparativa: [
    ["Inicio", "El técnico se traslada a la empresa", "El técnico abre la app desde el celular"],
    ["Registro del punto", "Escribe a mano la ubicación y el área", "Selecciona el área desde un menú"],
    ["Mediciones", "Usa el medidor y anota en papel", "Ingresa el valor directamente en la app"],
    ["Evaluación", "Se hace después con fórmulas en Excel", "La app evalúa automáticamente si cumple"],
    ["Transcripción", "Se tipean uno por uno al volver a la oficina", "No se necesita: los datos ya están en el sistema"],
    ["Reporte", "Se arma manualmente en Word o Excel", "Reporte en PDF generado al instante"],
    ["Distribución", "Se envía el reporte físico", "El sistema envía el informe por correo"],
    ["Trazabilidad", "Difícil seguimiento, los papeles se pierden", "Toda la información queda registrada"],
    ["Tiempo y precisión", "Alto consumo de tiempo y riesgo de errores", "Rápido, preciso y sin retrabajo"]
  ],

  beneficios: [
    { nombre: "Ahorro de tiempo", texto: "Automatizamos tareas repetitivas para mejorar la eficiencia." },
    { nombre: "Digitalización", texto: "Eliminamos tareas manuales mediante la digitalización." },
    { nombre: "Personalización", texto: "Soluciones adaptadas a tus necesidades específicas." },
    { nombre: "Escalabilidad", texto: "Aplicaciones que crecen con tu negocio." },
    { nombre: "Integración", texto: "Conexión entre tus herramientas de trabajo." },
    { nombre: "Acceso desde cualquier lugar", texto: "Gestiona tus procesos desde cualquier lugar y dispositivo." }
  ],

  tecnologias: ["Microsoft 365", "Power Apps", "Power Automate", "Power BI", "SharePoint", "Microsoft Teams"],
  requisito: "Solo necesitas una cuenta de Microsoft 365 (planes desde US$ 6 por usuario al mes).",

  clientes: []
};
