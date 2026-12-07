/* Escala · Biblioteca de prompts. Cada prompt: paso, título, por qué funciona y el texto (3 párrafos: contexto, tarea, formato). */
window.ESCALA_PROMPTS = [
{k:"E", t:"Ordenar mis números", why:"Le da a la IA un rol, datos reales y un formato fijo. Sin datos, la IA inventa; con tablas, puedes comparar mes a mes.",
p:`Actúa como un analista financiero con experiencia en pequeñas y medianas empresas de América Latina. Trabajo en {empresa}, una empresa del rubro {rubro} que vende {oferta} a {cliente}. Quiero entender mis números con claridad antes de planificar 2027. No necesito teoría contable: necesito saber qué está pasando y qué mirar cada semana.

Te voy a pegar las ventas, los costos directos y los gastos fijos de los últimos 3 a 6 meses. Con esa información: 1) calcula por mes las ventas, el margen bruto (ventas menos costos directos) y el margen neto (después de gastos fijos), en monto y en porcentaje; 2) señala las 3 cifras que más me deberían preocupar y explica por qué, en lenguaje simple; 3) dime cuánto necesito vender al mes para cubrir todos mis gastos (punto de equilibrio); 4) propón 5 indicadores semanales simples que pueda revisar en 10 minutos con mi equipo.

Responde con tablas y frases cortas. Si un dato falta o no cuadra, no lo inventes: pregúntame antes de calcular. Al final, resume en 3 líneas lo más importante que debería decidir este mes.

[PEGA AQUÍ TUS DATOS: mes, ventas, costos directos, gastos fijos]`},

{k:"E", t:"Leer mi diagnóstico", why:"Convierte un puntaje en un plan de 30 días. Pedirle que actúe como gerente con experiencia evita respuestas genéricas.",
p:`Actúa como un gerente general con 15 años de experiencia haciendo crecer empresas como {empresa} ({rubro}). Acabo de completar el Diagnóstico Escala, que mide 6 áreas de 0 a 100: Evidencia (qué mido), Segmento y oferta, Captación, Acuerdo (cierre de ventas), Liderazgo y equipo, y Automatización con IA. También me dio mis 3 cuellos de botella, calculados como el peso de cada área por lo que le falta para llegar a 100.

Con mis resultados: 1) explícame en lenguaje simple qué significa cada puntaje para un negocio como el mío; 2) dime qué área atacar primero y por qué, considerando que vendo {oferta} a {cliente}; 3) arma un plan de 30 días, semana por semana, con 2 o 3 acciones concretas por semana, un responsable sugerido y cómo sabré que funcionó.

Usa una tabla para el plan. Evita recomendaciones que requieran contratar personas o invertir mucho dinero en el primer mes. Si algo del diagnóstico no es claro, pregúntame antes de recomendar.

[PEGA AQUÍ TU PUNTAJE TOTAL, LOS 6 PUNTAJES Y TUS 3 CUELLOS DE BOTELLA]`},

{k:"E", t:"Encontrar fugas de dinero", why:"Pide clasificar y ordenar por impacto y facilidad: así sales con una lista de acciones, no con una opinión.",
p:`Actúa como un consultor de costos que ayuda a pymes del rubro {rubro} a mejorar su margen sin afectar la calidad. En {empresa} siento que se nos escapa dinero, pero no sé exactamente dónde. Te voy a pegar la lista de gastos de los últimos meses, con monto mensual y una breve descripción.

Con esa lista: 1) clasifica cada gasto en esencial (sin él no operamos), recortable (se puede negociar o reducir) o eliminable (no aporta a vender ni a entregar {oferta}); 2) para cada gasto recortable o eliminable, estima el ahorro mensual y el riesgo de cortarlo; 3) ordena las acciones de mayor a menor impacto y de más fácil a más difícil; 4) sugiere 3 preguntas que debería hacer a mis proveedores para negociar mejores condiciones.

Entrega una tabla con columnas: gasto, categoría, monto actual, ahorro estimado, riesgo y acción. Cierra con el ahorro total posible en 90 días. No recomiendes recortar nada que afecte directamente la experiencia de {cliente} sin advertírmelo.

[PEGA AQUÍ TU LISTA DE GASTOS]`},

{k:"S", t:"Perfil del cliente ideal", why:"La IA te entrevista primero. Las mejores fichas salen de tus clientes reales, no de suposiciones.",
p:`Actúa como un estratega comercial que ayuda a empresas a definir a quién venderle mejor. En {empresa} vendemos {oferta} en el rubro {rubro}, y hoy creo que nuestro cliente ideal es {cliente}, pero quiero confirmarlo con evidencia de mis mejores clientes actuales.

Hazme 10 preguntas, una por una, esperando mi respuesta antes de pasar a la siguiente. Pregunta sobre mis 3 a 5 mejores clientes: quiénes son, cómo nos encontraron, qué problema tenían, cuánto pagan, cuánto tardaron en decidir, quién decidió la compra y por qué se quedaron con nosotros. Si una respuesta es vaga, repregunta.

Cuando termines, escribe una ficha de cliente ideal de una página con: quién es (empresa o persona, tamaño, cargo de quien decide), el problema principal en sus propias palabras, lo que puede y quiere pagar, dónde encontrarlo, qué lo hace decidir y qué señales indican que NO es buen cliente. Termina con 3 cambios concretos que debería hacer en mi forma de vender.`},

{k:"S", t:"Lienzo de propuesta de valor", why:"Sigue la estructura del Lienzo Escala: primero el cliente, después la oferta. Así puedes copiar el resultado directo en la herramienta.",
p:`Actúa como un experto en diseño de propuestas de valor. Mi empresa es {empresa} ({rubro}), vendo {oferta} y mi cliente ideal es {cliente}. Quiero completar mi Lienzo de Propuesta de Valor con ideas concretas y en el lenguaje de mi cliente, no en el mío.

Primero, desde el lado del cliente: 1) lista los 5 trabajos principales que {cliente} intenta lograr (funcionales, sociales o emocionales); 2) sus 5 frustraciones más fuertes al intentarlo; 3) las 5 alegrías o resultados que más valora. Después, desde el lado de la oferta: 4) cómo {oferta} alivia cada frustración; 5) cómo crea cada alegría; 6) qué productos o servicios concretos lo hacen posible.

Ordena todo en una tabla de dos columnas (cliente | oferta). Marca con un asterisco las 3 frustraciones que, según tu criterio, más pesan en la decisión de compra. Cierra con una propuesta de valor de una sola frase con esta estructura: «Ayudamos a [cliente] a [resultado] sin [frustración principal]».`},

{k:"S", t:"Revisar mi precio", why:"Obliga a hablar de márgenes y de cómo comunicarlo. Subir el precio sin un guion es donde más se falla.",
p:`Actúa como un consultor de precios para pymes de servicios y productos en América Latina. En {empresa} vendemos {oferta} a {cliente}. Te daré mi precio actual, mis costos por venta y lo que cobran 2 o 3 competidores. Sospecho que estoy cobrando poco, pero me da miedo perder clientes.

Con esa información: 1) calcula mi margen actual por venta en monto y porcentaje; 2) evalúa si mi precio está bajo, en rango o alto frente a lo que entrego y a la competencia; 3) propone 3 alternativas: precio único ajustado, paquetes de tres niveles (básico, recomendado y premium, con qué incluye cada uno) y una opción recurrente o de suscripción si aplica; 4) estima el efecto de cada alternativa en mis ingresos si perdiera el 10% de los clientes.

Termina con un mensaje listo para avisar el nuevo precio a clientes actuales por correo y otro por WhatsApp, con fecha de entrada en vigencia y una razón clara. Tono respetuoso, sin disculparse.

[PRECIO ACTUAL] [COSTO POR VENTA] [PRECIOS DE LA COMPETENCIA]`},

{k:"S", t:"Entrevista a clientes", why:"Las preguntas abiertas y sin sugerir la respuesta son la diferencia entre escuchar y confirmar lo que ya creías.",
p:`Actúa como un investigador de clientes con experiencia en entrevistas cualitativas. En {empresa} ({rubro}) queremos entender por qué nos eligen nuestros clientes y qué casi los hace no comprar {oferta}. Voy a entrevistar a 5 clientes actuales que encajan con {cliente}, por videollamada o por teléfono, 15 minutos cada uno.

Escribe: 1) un mensaje corto de WhatsApp para invitar a cada cliente a la entrevista, explicando para qué es; 2) un guion de 15 minutos con apertura, 8 a 10 preguntas abiertas y cierre, sin preguntas que sugieran la respuesta; 3) 3 repreguntas para profundizar cuando una respuesta sea general («bueno», «normal»); 4) una plantilla para anotar lo que dice cada cliente.

Al final, dame una tabla para consolidar las 5 entrevistas y encontrar patrones: razones de compra, dudas antes de comprar, palabras exactas que usan y qué recomendarían cambiar. Recuérdame no defender mi producto durante la entrevista.`},

{k:"C", t:"Plan de contenido LinkedIn", why:"Le das audiencia, frecuencia y tipos de post. El resultado es un calendario usable, no ideas sueltas.",
p:`Actúa como un estratega de contenido B2B especializado en LinkedIn para dueños de empresa. Soy el dueño de {empresa} ({rubro}). Vendo {oferta} y quiero que {cliente} me reconozca como alguien que entiende su problema. No soy influencer ni tengo mucho tiempo: puedo publicar 3 veces por semana.

Crea un calendario de 4 semanas con 3 publicaciones por semana. Cada semana debe tener: 1 caso real (un problema de un cliente y cómo se resolvió, sin nombres si no tengo permiso), 1 error común que comete {cliente} y cómo evitarlo, y 1 opinión clara sobre mi rubro. Para cada publicación escribe un gancho de una línea, un cuerpo de 100 a 150 palabras en párrafos cortos y una pregunta final que invite a comentar.

Usa un tono cercano y directo, en español neutro, sin emojis en exceso ni frases de autoayuda. Al final, dime qué publicación debería convertir en un mensaje directo a prospectos y cómo.`},

{k:"C", t:"Mensajes de prospección", why:"Fija un límite de caracteres y prohíbe vender en el primer mensaje: lo que más sube la tasa de respuesta.",
p:`Actúa como un experto en prospección por LinkedIn y WhatsApp para ventas B2B en América Latina. Trabajo en {empresa} ({rubro}) y quiero iniciar conversaciones con {cliente} para ofrecer, más adelante, {oferta}. Te voy a dar un dato específico de un prospecto (algo que publicó, un cambio en su empresa o un contacto en común).

Escribe 3 versiones de primer mensaje para LinkedIn, de máximo 300 caracteres cada una: una basada en el dato del prospecto, una basada en un problema común de su rubro y una basada en un recurso útil que pueda compartirle. Ninguna debe vender ni pedir una reunión en el primer mensaje. Después escribe 2 mensajes de seguimiento para los días 4 y 10 si no responde, y un mensaje para proponer una conversación de 20 minutos si responde con interés.

Explica en una línea por qué funciona cada versión. Evita frases genéricas como «espero que estés bien» o «me encantaría conectar».

[DATO DEL PROSPECTO]`},

{k:"C", t:"Sistema de referidos", why:"Convierte los referidos en un proceso con momento, mensaje e incentivo. Lo que no se pide, no llega.",
p:`Actúa como un consultor de crecimiento que diseña programas de referidos para pymes. En {empresa} ({rubro}) muchos clientes nuevos llegan por recomendación, pero nunca lo pedimos de forma ordenada. Vendemos {oferta} a {cliente}.

Diseña un programa de referidos simple: 1) qué clientes son buenos candidatos para pedir referidos y cómo identificarlos; 2) en qué momento exacto pedirlo (por ejemplo, después de un resultado visible); 3) qué incentivo ofrecer al que refiere y al referido, con 2 opciones que no sean descuentos grandes; 4) cómo registrar y medir los referidos en mi pipeline.

Escribe 2 mensajes de WhatsApp listos para pedir referidos (uno para clientes cercanos y otro más formal), y un mensaje para contactar al referido mencionando a quien lo recomendó. Cierra con una meta realista de referidos por mes para empezar.`},

{k:"C", t:"Lista de cuentas objetivo", why:"Primero los criterios, después la búsqueda. Así tu lista de 30 empresas no es al azar.",
p:`Actúa como un analista de mercado B2B. En {empresa} ({rubro}) vendemos {oferta} y nuestro cliente ideal es {cliente}. Quiero armar una lista de 30 empresas objetivo en [CIUDAD O PAÍS] para prospectar en los próximos 60 días.

Primero ayúdame a definir de 5 a 7 criterios para elegir a qué empresas buscar (tamaño, rubro, señales de que necesitan lo que vendo, presupuesto probable). Luego dime dónde encontrar esas empresas: directorios, gremios, LinkedIn, ferias, registros públicos u otras fuentes del país. Después propone cómo priorizarlas en A, B y C según qué tan probable es que compren.

Dame la estructura de la hoja de prospectos con sus columnas (empresa, rubro, tamaño, persona de contacto, cargo, canal, señal detectada, prioridad, próximo paso, fecha). No inventes nombres de empresas ni datos de contacto: solo dame el método y la plantilla.`},

{k:"A", t:"Guion de reunión de venta", why:"Una reunión de venta es sobre todo preguntar. Fijar 30 minutos y un siguiente paso con fecha cambia los resultados.",
p:`Actúa como un coach de ventas consultivas con experiencia en ventas B2B en América Latina. En {empresa} vendemos {oferta} a {cliente}. Tengo reuniones de diagnóstico de 30 minutos con prospectos y siento que hablo demasiado y cierro poco.

Escribe un guion de reunión de 30 minutos con tiempos para cada parte: apertura y agenda (3 min), 8 preguntas de descubrimiento sobre situación, problema, impacto y urgencia (12 min), cómo resumir lo que entendí con las palabras del cliente (3 min), cómo presentar la solución conectándola con lo que dijo (7 min), cómo hablar de precio con seguridad (3 min) y cómo acordar el siguiente paso con fecha (2 min).

Incluye frases exactas para cada momento y 3 señales de que el prospecto no está listo para comprar. Termina con una plantilla de notas para llenar durante la reunión y un correo de resumen para enviar ese mismo día.`},

{k:"A", t:"Manejo de objeciones", why:"Cada objeción tiene una respuesta y una pregunta. La pregunta es la que mantiene viva la venta.",
p:`Actúa como un experto en negociación comercial. En {empresa} vendemos {oferta} a {cliente} en el rubro {rubro}. Perdemos ventas por objeciones que no sabemos responder bien, sobre todo de precio, tiempo y competencia.

Lista las 10 objeciones más comunes que pondría {cliente} al comprar {oferta}: precio, «lo voy a pensar», «ya tengo proveedor», «no es el momento», «tengo que consultarlo», entre otras. Para cada una escribe: 1) qué suele haber detrás de esa objeción; 2) una respuesta corta y respetuosa; 3) una pregunta para entender mejor; 4) un ejemplo de conversación de 3 o 4 líneas.

Presenta todo en una tabla. Agrega al final 3 cosas que puedo hacer antes de la reunión para que esas objeciones aparezcan menos. Nada de técnicas de presión ni de manipulación.`},

{k:"A", t:"Propuesta comercial", why:"Usa tus notas reales y las palabras del cliente. Las propuestas que repiten el problema del cliente se aprueban más rápido.",
p:`Actúa como un consultor que redacta propuestas comerciales que se aprueban. En {empresa} ({rubro}) acabo de tener una reunión con un prospecto que encaja con {cliente}, interesado en {oferta}. Te voy a pegar mis notas de la reunión.

Con esas notas, redacta una propuesta de máximo 2 páginas con estas secciones: 1) el problema del cliente, con sus propias palabras; 2) lo que pasa si no lo resuelve; 3) la solución propuesta y cómo funciona; 4) entregables concretos y cronograma; 5) inversión con 2 opciones (una completa y una más acotada); 6) por qué {empresa}; 7) siguiente paso con fecha y validez de la propuesta.

Tono claro y profesional, sin relleno ni frases como «somos líderes». Si en mis notas falta algo importante (presupuesto, plazos, quién decide), indícamelo al inicio antes de redactar.

[PEGA AQUÍ TUS NOTAS DE LA REUNIÓN]`},

{k:"A", t:"Seguimiento sin presionar", why:"Cada seguimiento aporta algo nuevo. Así no suenas insistente y el cliente tiene una razón para responder.",
p:`Actúa como un vendedor consultivo con buen criterio para hacer seguimiento. Envié una propuesta de {oferta} a un prospecto que encaja con {cliente} hace [DÍAS] días y no ha respondido. No quiero presionar, pero tampoco quiero perder la oportunidad.

Escribe 3 mensajes de seguimiento por WhatsApp para enviar en los días 3, 7 y 14 después de la propuesta. Cada mensaje debe aportar algo nuevo: un dato útil para su caso, un ejemplo de otro cliente similar o una pregunta que lo ayude a decidir. El tercer mensaje debe cerrar el ciclo con respeto y dejar la puerta abierta. Máximo 4 líneas por mensaje.

Agrega una versión por correo del mensaje del día 7 y una lista de 3 señales que indiquen que debo pasar esta oportunidad a «perdida» en mi pipeline.`},

{k:"L", t:"Roles y responsabilidades", why:"Separa quién hace qué y qué decide cada uno. Es el primer paso para que el equipo deje de preguntarte todo.",
p:`Actúa como un consultor de organización para empresas en crecimiento. En {empresa} ({rubro}) todo pasa por mí y quiero ordenar quién hace qué. Te voy a pegar la lista de personas del equipo, qué hace cada una hoy y cuántas horas dedica.

Con esa información: 1) propone un mapa de roles con nombre del rol, objetivo, responsabilidades principales y a quién reporta; 2) define 3 indicadores por rol que se puedan medir cada semana; 3) indica qué decisiones puede tomar cada rol sin consultarme y cuáles sí debe consultarme; 4) señala las tareas que hoy hago yo y que podría pasar a alguien del equipo.

Entrega una tabla por rol y un resumen de 5 líneas con los cambios más importantes. Si una persona tiene demasiadas responsabilidades, avísame y sugiere cómo repartirlas.

[PEGA AQUÍ TU EQUIPO: nombre, qué hace, horas por semana]`},

{k:"L", t:"Agenda de reunión semanal", why:"Es la reunión de 30 minutos de Escala. Con tiempos fijos y acta, deja de ser una conversación sin decisiones.",
p:`Actúa como un experto en gestión de equipos. En {empresa} tenemos reuniones largas que terminan sin responsables ni fechas. Quiero instalar una reunión semanal de 30 minutos con mi equipo de [NÚMERO] personas.

Diseña la agenda con estos bloques y tiempos: números de la semana (5 min), avance del embudo de ventas (7 min), bloqueos y decisiones (13 min) y compromisos con responsable y fecha (5 min). Para cada bloque, explica qué se presenta, quién lo presenta y qué reglas seguir (por ejemplo, no explicar los números, solo mostrarlos).

Incluye una plantilla de acta que se pueda llenar en 5 minutos, 5 reglas de la reunión para compartir con el equipo y qué hacer cuando un tema necesita más tiempo. Termina con un mensaje para anunciar la nueva reunión al equipo.`},

{k:"L", t:"Delegar una tarea", why:"Una instrucción completa evita que la tarea vuelva a ti. El nivel de delegación dice cuánto decide la otra persona.",
p:`Actúa como un mentor de liderazgo que ayuda a dueños de empresa a delegar bien. Quiero delegar una tarea que hoy hago yo en {empresa}. La persona que la recibirá es [NOMBRE Y ROL]. Usamos 5 niveles de delegación: 1) investiga y yo decido, 2) recomienda, 3) decide y consulta, 4) decide y avisa, 5) es tuyo.

Con la tarea que te describo: 1) recomienda el nivel de delegación adecuado para empezar y cuándo subirlo; 2) escribe la instrucción completa para la persona: resultado esperado, criterio de calidad, fecha, recursos disponibles, qué puede decidir sola y cuándo debe reportarme; 3) lista los 3 errores más probables y cómo prevenirlos.

Escribe la instrucción en un tono claro y de confianza, lista para enviar por WhatsApp o correo. Agrega una pregunta que la persona deba responderme para confirmar que entendió.

[DESCRIBE LA TAREA]`},

{k:"L", t:"Feedback difícil", why:"Hecho, impacto, pregunta y acuerdo. La estructura baja la tensión y lleva la conversación a una solución.",
p:`Actúa como un coach de liderazgo con experiencia en conversaciones difíciles. Necesito dar feedback a [ROL] de {empresa} por esta situación: [SITUACIÓN]. Quiero que la conversación sea respetuosa, clara y que termine en un acuerdo, no en una discusión.

Prepara la conversación con esta estructura: 1) el hecho concreto y observable, sin juicios; 2) el impacto en el equipo, en el cliente o en el negocio; 3) una pregunta abierta para escuchar su versión; 4) un acuerdo con acción, fecha y forma de seguimiento. Dame frases exactas para abrir, para cada parte y para cerrar.

Agrega qué evitar decir, cómo responder si la persona se pone a la defensiva y cómo hacer el seguimiento una semana después. Si la situación descrita parece un tema legal o de recursos humanos, adviérteme.`},

{k:"IA", t:"Respuestas rápidas de WhatsApp", why:"Responder rápido vende. Con un atajo por respuesta, cualquiera del equipo atiende igual que tú.",
p:`Actúa como un especialista en atención al cliente por WhatsApp Business. En {empresa} ({rubro}) respondemos las mismas preguntas una y otra vez, y a veces tardamos horas en contestar. Vendemos {oferta} a {cliente}. Te voy a pegar las 10 preguntas que más nos hacen.

Para cada pregunta escribe: 1) una respuesta rápida, corta y amable (máximo 4 líneas); 2) un siguiente paso claro al final (agendar, enviar catálogo, pedir un dato); 3) el atajo sugerido para guardarla en WhatsApp Business (por ejemplo, /precios). Agrega un mensaje de bienvenida y un mensaje de ausencia fuera de horario.

Usa un tono cercano y profesional, en español neutro. No prometas plazos ni precios que no te haya dado. Al final, sugiere qué preguntas convendría responder con un catálogo o una etiqueta.

[PEGA AQUÍ LAS 10 PREGUNTAS FRECUENTES]`},

{k:"IA", t:"Reporte semanal automático", why:"Siempre el mismo formato: qué mejoró, qué empeoró, por qué y qué sigue. El equipo lo lee en 2 minutos.",
p:`Actúa como el jefe de gestión de {empresa}. Cada viernes quiero enviar al equipo un reporte breve de la semana. Te voy a pegar los datos de esta semana y de la semana anterior: ventas, oportunidades nuevas, reuniones, propuestas enviadas, cierres y cualquier indicador del Tablero de Crecimiento.

Escribe un reporte de máximo 12 líneas con: 1) qué mejoró y en cuánto (en porcentaje y en monto); 2) qué empeoró y una hipótesis de por qué; 3) un reconocimiento concreto a alguien del equipo si los datos lo justifican; 4) las 3 prioridades de la próxima semana, cada una con un responsable sugerido.

Tono directo y positivo, sin culpar. Si un dato parece un error (por ejemplo, un salto muy grande), márcalo en vez de interpretarlo. Termina con una versión de 3 líneas para enviar por WhatsApp.

[PEGA AQUÍ LOS DATOS DE ESTA SEMANA Y DE LA ANTERIOR]`},

{k:"IA", t:"Encontrar tareas para automatizar", why:"Primero medir el tiempo y después automatizar lo más fácil. Así ganas horas desde la primera semana.",
p:`Actúa como un consultor de automatización para pymes que trabaja con herramientas sin código e inteligencia artificial. Soy el dueño de {empresa} ({rubro}) y siento que paso demasiado tiempo en tareas repetitivas. Te voy a describir una semana típica: qué hago cada día, cuánto tiempo me toma y con qué herramientas.

Con esa descripción: 1) identifica las tareas repetitivas y estima cuántas horas por semana consume cada una; 2) clasifícalas en eliminar, delegar o automatizar; 3) para las que se pueden automatizar, sugiere cómo hacerlo con herramientas sin código o con IA, de la más fácil a la más difícil; 4) estima cuántas horas al mes recuperaría con las 3 primeras.

Entrega una tabla con: tarea, horas por semana, decisión, herramienta sugerida, dificultad (baja, media, alta) y primer paso para empezar hoy. No sugieras desarrollos a medida para las primeras 3 tareas.

[DESCRIBE TU SEMANA]`},

{k:"IA", t:"Plan de 90 días", why:"Baja el plan anual a 3 prioridades y metas por mes. Lo que se deja de hacer es tan importante como lo que se hace.",
p:`Actúa como un asesor de estrategia que ayuda a dueños de empresa a ejecutar su plan anual. Ya tengo mi Plan de Crecimiento 2027 para {empresa} ({rubro}), con metas de ventas, equipo y liderazgo. Ahora quiero convertirlo en un plan de los próximos 90 días que mi equipo pueda seguir.

Con mi plan: 1) elige las 3 prioridades que más mueven las metas del año y explica por qué; 2) para cada prioridad define una meta por mes, el indicador que la mide, un responsable y las acciones de cada mes; 3) lista lo que dejaremos de hacer estos 90 días para tener foco; 4) propone cómo revisar el avance en la reunión semanal.

Formato de tabla, con un resumen de 5 líneas al inicio para compartir con el equipo. Recuerda que son metas de gestión, no proyecciones garantizadas: si una meta parece poco realista para el tamaño de mi empresa, dímelo.

[PEGA AQUÍ TU PLAN DE CRECIMIENTO 2027]`}
];
