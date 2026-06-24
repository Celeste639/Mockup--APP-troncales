1. Arquitectura General y Stack 
•	Frontend: React / TypeScript (inicializado con Vite y Tailwind CSS).
•	Enfoque de Interfaz: Mobile-first, botones de acción con área de toque mínima de 48x48px para uso en entornos operativos.
•	Estado Global: Control estricto de flujos secuenciales (el chofer no puede avanzar a hitos posteriores sin completar las validaciones previas).
2. Especificación Detallada de Pantallas y Reglas de Negocio
Pantalla 1: Control de Acceso (Login)
•	Componentes: Campos de texto (Usuario, Contraseña, ID de Empresa), Botón "Ingreso".
•	Flujo: Tras la autenticación exitosa, guarda la sesión de forma local y redirige a la Pantalla 2.
Pantalla 2: Check-in / Toma de Servicio
•	Componentes: Botón principal de acción: "INGRESO A DEPÓSITO".
•	Lógica de Negocio (Regla de Retención de 4 Horas):
o	Al presionar el botón, el sistema debe capturar el Timestamp exacto y la geolocalización. El estado del chofer cambia a Tomando Servicio en Depósito.
o	Trigger de Facturación: El sistema inicia un cronómetro en segundo plano. Si transcurren 4 horas continuas sin que el sistema detecte una asignación de Hoja de Ruta (HDR) o un inicio de carga, el sistema debe mutar automáticamente el estado del viaje a Modo Retén en la base de datos para asegurar el cobro de la estadía inicial.
Pantalla 3: Decisiones de Despacho
Se presentan dos opciones críticas tras el ingreso:
•	Botón 1: "Inicio de Carga" $ Abre la Pantalla 3.A (Proceso de asignación).
•	Botón 2: "Salida de Depósito" El sistema interpreta que el chofer se retira sin asignación. Limpia los contadores de servicio actuales y regresa de forma segura a la Pantalla 2.
Pantalla 3.A y Pantalla 4: Validación de Hoja de Ruta (HDR)
•	Pantalla 3.A: Desplegable dinámico que consulta la API de Tráfico para listar los códigos de HDR disponibles para el chofer.
•	Pantalla 4 (Confirmación de Destinos): Al seleccionar la HDR, se renderiza la lista de destinos planificados.
o	Acción "Confirmar": El chofer valida que la carga física coincide con la digital. Avanza a la Pantalla 5.
o	Acción "No coinciden": Se congela el flujo de la app móvil y se dispara un evento de Alerta Crítica al Dashboard web del Sector de Tráfico.
o	Resolución de Tráfico: Cuando el operador modifica o aplica el cambio en el sistema web, el chofer recibe una Notificación Push automatizada detallando la extensión o desvío, desbloqueando la app para continuar.
o	Nota de Ruta: Tráfico conserva la potestad de inyectar desvíos o extensiones en caliente incluso si el chofer ya se encuentra en ruta.
Pantalla 5: Validación Inteligente de Equipamiento (Patentes)
•	Componentes: Dos menús desplegables condicionales conectados al maestro de flota.
•	Lógica de Entrada de Datos:
o	El chofer selecciona la primera patente. El sistema valida el tipo de vehículo.
o	Condición A: Si la primera patente corresponde a un Tractor, el segundo desplegable se vuelve obligatorio y restrictivo para seleccionar un Semirremolque.
o	Condición B: Si la primera patente corresponde a una unidad simple (Chasis, Balancín o Utilitario), el sistema oculta/desactiva el segundo campo y habilita directamente el botón para avanzar a la Pantalla 6.
3. Pantalla 6: Consola de Control de Ruta y Matriz de Eventos
Una vez validado el viaje y el equipamiento, la interfaz muta a una consola de eventos secuenciales y de contingencia. Cada acción ejecutada debe permitir de forma opcional agregar un comentario de texto y guardar coordenadas GPS.
Módulo A: Secuencia Obligatoria de Inicio
La aplicación guiará al usuario bloqueando las acciones consecutivas hasta marcar la anterior:
1.	FIN DE CARGA
2.	PRECINTADO (Habilita un campo numérico/alfanumérico obligatorio para registrar el sello de seguridad).
3.	INICIO DE RUTA
Módulo B: Eventos de Contingencia en Ruta (Botones de Acción Rápida)
Mientras el viaje esté en estado En Ruta, el chofer tendrá un panel para declarar anomalías operativas. Al presionar cualquiera de ellas, se envía una notificación con geolocalización al sector de tráfico:
•	DEMORAS/PARADAS EN VIAJE
•	PARADA AUTORIZADA
•	PARADA IMPREVISTA
•	CARGA DE COMBUSTIBLE
•	PARADA POR DESCANSO
•	DEMORADO POR GENDARMERIA (Crítico para justificar multas de horarios del cliente final).
•	DEMORA POR APERTURA DE PUERTAS
•	DEMORA POR ROTURA DE UNIDAD
Control de Estado de Contingencia: Al activarse cualquiera de las demoras anteriores, el sistema entra en pausa operativa. La única forma de restablecer el estado activo del viaje es mediante la pulsación del botón obligatorio: "UNIDAD RETOMA VIAJE".
Módulo C: Ciclo de Llegada y Operaciones en Destinos (Nuevos Depósitos)
Al aproximarse o arribar a un punto de entrega/depósito (sea planificado o una parada imprevista fuera de la hoja de ruta), se despliega el siguiente sub-ciclo de acciones:
•	LLEGUE AL DEPÓSITO
•	DEPÓSITO CERRADO / DEPÓSITO CON UBICACIÓN DISTINTA (Eventos de desvío logístico).
•	DESCARGA / INICIO DE CARGA
•	FIN DE CARGA
•	PRECINTADO
•	INICIO DE RUTA
Módulo D: Cierre de Operación
Al completar la totalidad del circuito geográfico o los destinos asignados por tráfico, la consola ofrece los métodos de cierre final:
•	FIN DE VIAJE
•	FIN DE VIAJE CON VUELTA VACÍO
4. Estructura de Datos Requerida para el Análisis de Facturación
Para cumplir con el objetivo de realizar una auditoría integral que compare lo Planificado vs. Real, la base de datos debe estructurar cada viaje guardando los siguientes pares de datos:
Evento / Hito	Data Planificada (Sistema Web)	Data Real (App Chofer)	Métrica de Desviación (Cálculo Backend)
Check-in Depósito	Hora de turno asignada	Timestamp "Ingreso Depósito"	Tiempo de espera previo a carga / Horas de Retén.
Duración de Carga	Tiempo estándar de Bahía (Ej: 2h)	Intervalo entre "Inicio" y "Fin de Carga"	Horas de estadía excedentes a facturar al cliente.
Tránsito en Ruta	ETA estimado por GPS/Ruta óptima	Tiempos netos descontando contingencias	Justificación de retrasos para evitar multas del cliente.
Kilometraje / Destinos	Nodos geográficos de la HDR original	Coordenadas de "Llegue al depósito" reales	Extensiones de viaje, desvíos y kilómetros excedentes.

Backlog de Desarrollo (Checklist MVP)
🗃️ Módulo Base de Datos y API
Crear tabla de vehículos parametrizada para diferenciar de forma automática entre Tractor, Semirremolque y Chasis.

Diseñar tabla de líneas con campos específicos para clasificar rutas fijas y viajes adicionales circunstanciales.

Desarrollar API para almacenar el historial cronológico de eventos de cada viaje junto con sus coordenadas GPS y Timestamps.

💻 Módulo Panel Web (Backoffice de Tráfico)
Desarrollar la pantalla de ABM de líneas para el alta, baja y modificación de las rutas del sistema.

Permitir la edición en caliente y duplicación de operaciones programadas o repas adicionales en el momento.

Implementar alertas en tiempo real vía WebSockets para avisar al operador cuando un chofer rechaza los destinos.

Crear el módulo de facturación que compare de forma automatizada los tiempos planificados de la línea contra los reales de la app.

📱 Módulo App Móvil (Chofer - Hitos a Implementar)
Programar la Pantalla 1 de Login con validación de credenciales de usuario e ID de empresa.

Desarrollar la Pantalla 2 con el botón de "Ingreso a Depósito" y la captura de geolocalización obligatoria del servidor.

Programar un cronómetro en segundo plano que dispare el estado de "Retén Activo" automágicamente al cumplir las 4 horas.

Implementar la Pantalla 3 con botones excluyentes para iniciar carga o marcar salida de depósito y regresar al inicio.

Desarrollar la Pantalla 3.A con el desplegable dinámico para permitir la autoasignación de líneas por parte del chofer.

Programar la Pantalla 4 de confirmación de destinos con botones para validar la carga o enviar la alerta de cambio a Tráfico.

Desarrollar la Pantalla 5 con inputs condicionales que obliguen a ingresar Semirremolque únicamente si la primera patente es Tractor.

Programar la Pantalla 6 con una interfaz secuencial y bloqueante de Fin de Carga, campo de Precintado e Inicio de Ruta.

Implementar la botonera de contingencias en ruta (Gendarmería, rotura, etc.) que pause el viaje y exija un comentario.

Programar el botón obligatorio de "Unidad Retoma Viaje" como único método para destrabar la app tras una incidencia.

Desarrollar los bloques de acciones individuales y encuadradas para la llegada a depósitos intermedios de la ruta.

Crear los botones finales de cierre para "Fin de Viaje" y "Fin de Viaje con Vuelta Vacío" conectados al cierre de facturación.

https://www.figma.com/design/tI1VeEQZJ29x1TvdIWwrtN/Aplicaci%C3%B3n-m%C3%B3vil-para-choferes.
