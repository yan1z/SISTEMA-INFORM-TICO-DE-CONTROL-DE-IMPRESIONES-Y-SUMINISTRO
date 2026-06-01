# Manual de usuario

## Sistema Informático de Control de Impresiones y Suministros

Fecha de elaboración: 26 de mayo de 2026

---

## 1. Introducción

Este manual explica el uso del sistema SICIS, una plataforma para controlar impresoras, suministros, mantenimientos, registros diarios y reportes de consumo. Está dirigido a usuarios administrativos, supervisores, operarios y técnicos que utilizan el sistema para dar seguimiento a la operación diaria.

El sistema trabaja con acceso por usuario y contraseña. Según el rol asignado, cada persona verá únicamente las opciones que le corresponden.

---

## 2. Acceso al sistema

![Pantalla de inicio de sesión](manual_screenshots/01_login.png)

### 2.1 Pantalla de inicio de sesión

Al abrir el sistema se muestra la pantalla "Control de impresiones y suministros", con los siguientes campos:

- Usuario
- Contraseña
- Botón Ingresar

### 2.2 Iniciar sesión

1. Escriba su nombre de usuario en el campo Usuario.
2. Escriba su contraseña en el campo Contraseña.
3. Presione el botón Ingresar.
4. Si los datos son correctos, el sistema abrirá el panel principal.
5. Si los datos son incorrectos, se mostrará un mensaje indicando que no fue posible completar la operación.

### 2.3 Usuario inicial

El sistema cuenta con usuarios de prueba para validar cada rol:

| Rol | Usuario | Contraseña |
| --- | --- | --- |
| Administrador | admin | Admin123* |
| Supervisor | supervisor | Supervisor123* |
| Operario | operario | Operario123* |
| Técnico | tecnico | Tecnico123* |

Se recomienda cambiar estas contraseñas antes de utilizar el sistema en producción.

### 2.4 Cerrar sesión

Para salir del sistema:

1. Ubique el botón Cerrar sesión en la parte superior derecha.
2. Presione Cerrar sesión.
3. El sistema finalizará la sesión y volverá a la pantalla de acceso.

---

## 3. Estructura general de la pantalla

Después de iniciar sesión, el sistema muestra:

- Menú lateral: permite cambiar entre las opciones del sistema.
- Encabezado superior: muestra el nombre del sistema, el usuario activo y su rol.
- Área principal: muestra la información y formularios del módulo seleccionado.
- Botón de menú: permite contraer o expandir el menú lateral.

---

## 4. Roles y permisos

El sistema muestra opciones diferentes según el rol del usuario.

| Rol | Opciones disponibles |
| --- | --- |
| Administrador | Dashboard, Impresoras, Suministros, Mantenimientos, Registro diario y Reportes |
| Supervisor | Dashboard, Impresoras, Suministros, Mantenimientos, Registro diario y Reportes |
| Operario | Dashboard, Impresoras, Suministros y Registro diario |
| Técnico | Dashboard, Impresoras y Mantenimientos |

Además, algunas acciones internas están restringidas:

- Crear y editar impresoras: administrador y supervisor.
- Eliminar impresoras: administrador.
- Crear y editar suministros: administrador y supervisor.
- Eliminar suministros: administrador.
- Registrar movimientos de suministros: administrador, supervisor y operario.
- Crear y actualizar mantenimientos: administrador, supervisor y técnico.
- Crear registros diarios: administrador, supervisor y operario.
- Consultar reportes: administrador y supervisor.

---

## 5. Dashboard

![Dashboard del sistema](manual_screenshots/02_dashboard.png)

El Dashboard es la pantalla principal del sistema. Resume el estado general de la operación.

### 5.1 Indicadores principales

El Dashboard muestra cuatro tarjetas:

- Impresoras activas: cantidad de impresoras disponibles.
- Suministros bajos: cantidad de suministros que requieren atención por bajo inventario.
- Mantenimientos pendientes: mantenimientos abiertos o no finalizados.
- Consumo mensual: total de hojas registradas en el mes.

### 5.2 Consumo por impresora

Muestra una gráfica o resumen visual del consumo asociado a las impresoras.

### 5.3 Seguimiento

Permite observar el estado general de la operación registrada en el sistema.

### 5.4 Alertas operativas

Muestra alertas importantes, como suministros con stock bajo. Si no existen alertas, aparece el mensaje "Sin alertas activas".

---

## 6. Módulo Impresoras

![Listado de impresoras](manual_screenshots/03_impresoras.png)

Este módulo permite consultar, buscar, crear, editar, ver detalle y eliminar impresoras.

### 6.1 Pantalla principal

La tabla de impresoras muestra:

- Nombre
- Modelo
- Ubicación
- Estado
- Contador
- Acciones

También incluye:

- Buscador de impresoras
- Botón Nueva impresora
- Paginación con botones Anterior y Siguiente

### 6.2 Buscar impresoras

1. Escriba en el buscador el nombre, modelo o ubicación de la impresora.
2. La tabla se filtrará automáticamente.
3. Para volver a ver todos los registros, borre el texto del buscador.

### 6.3 Crear una impresora

![Formulario de nueva impresora](manual_screenshots/04_nueva_impresora.png)

1. Presione Nueva impresora.
2. Complete el formulario.
3. Presione Crear.

Campos del formulario:

| Campo | Descripción |
| --- | --- |
| Nombre | Nombre identificador de la impresora. Es obligatorio. |
| Modelo | Modelo o referencia del equipo. |
| Ubicación | Lugar donde se encuentra la impresora. Es obligatorio. |
| Contador actual | Contador inicial o actual de impresiones. Debe ser 0 o mayor. |
| Estado | Puede ser Activa, Inactiva o Mantenimiento. |

### 6.4 Ver detalle de impresora

1. En la tabla, presione el botón Ver.
2. El sistema abrirá una ventana con el detalle de la impresora.

El detalle muestra:

- Nombre
- Modelo
- Ubicación
- Estado
- Contador actual

### 6.5 Editar una impresora

1. En la tabla, presione el botón Editar.
2. Modifique los datos necesarios.
3. Presione Actualizar.

### 6.6 Eliminar una impresora

1. En la tabla, presione el botón Eliminar.
2. El sistema mostrará una confirmación.
3. Confirme la eliminación si está seguro.

Esta acción está disponible únicamente para administradores.

---

## 7. Módulo Suministros

![Listado de suministros](manual_screenshots/05_suministros.png)

Este módulo permite controlar el inventario de tóner, papel u otros insumos relacionados con las impresoras.

### 7.1 Pantalla principal

La tabla de suministros muestra:

- Nombre
- Tipo
- Cantidad
- Estado
- Código
- Acciones

También incluye:

- Buscador por nombre, tipo o código.
- Botón Nuevo suministro.

### 7.2 Buscar suministros

1. Escriba el nombre, tipo o código del suministro en el buscador.
2. La tabla se filtrará con los resultados coincidentes.
3. Para mostrar todos los suministros, borre el texto del buscador.

### 7.3 Crear un suministro

![Formulario de nuevo suministro](manual_screenshots/06_nuevo_suministro.png)

1. Presione Nuevo suministro.
2. Complete los datos solicitados.
3. Presione Crear.

Campos del formulario:

| Campo | Descripción |
| --- | --- |
| Nombre | Nombre del suministro. Es obligatorio. |
| Tipo | Tipo de suministro, por ejemplo tóner, papel u otro. Es obligatorio. |
| Cantidad | Existencia actual. Debe ser 0 o mayor. |
| Stock mínimo | Cantidad mínima recomendada antes de generar alerta. |
| Stock máximo | Cantidad máxima esperada. Debe ser mayor o igual al stock mínimo. |
| Código único | Código de identificación del suministro. Es obligatorio. |
| Fecha de ingreso | Fecha en que se registró el suministro. Es obligatoria. |

### 7.4 Estado del suministro

El sistema muestra el estado según la cantidad disponible:

- Normal: cuando la cantidad está por encima del mínimo.
- Stock bajo: cuando la cantidad está en nivel de alerta.

### 7.5 Ver detalle de suministro

1. En la tabla, presione Ver.
2. El sistema mostrará los datos completos del suministro.

El detalle incluye:

- Nombre
- Tipo
- Cantidad
- Stock mínimo y máximo
- Código
- Fecha de ingreso

### 7.6 Registrar movimiento de suministro

Esta opción sirve para registrar entradas o salidas de inventario.

1. En la tabla, presione el botón Movimiento.
2. Seleccione el tipo de movimiento.
3. Ingrese la cantidad.
4. Agregue una observación si corresponde.
5. Presione Registrar.

Campos del movimiento:

| Campo | Descripción |
| --- | --- |
| Tipo | Entrada o Salida. |
| Cantidad | Cantidad a ingresar o retirar. Debe ser mayor que 0. |
| Observación | Comentario opcional sobre el movimiento. |

Importante: el sistema no permite dejar el inventario en negativo.

### 7.7 Editar suministro

1. En la tabla, presione Editar.
2. Modifique los datos necesarios.
3. Presione Actualizar.

### 7.8 Eliminar suministro

1. En la tabla, presione Eliminar.
2. Confirme la acción.

Esta acción está disponible únicamente para administradores.

---

## 8. Módulo Mantenimientos

![Listado de mantenimientos](manual_screenshots/07_mantenimientos.png)

Este módulo permite registrar y dar seguimiento a mantenimientos de impresoras.

### 8.1 Pantalla principal

La tabla de mantenimientos muestra:

- Impresora
- Técnico
- Estado
- Fecha
- Acciones

También incluye el botón Nuevo mantenimiento.

### 8.2 Crear mantenimiento

![Formulario de nuevo mantenimiento](manual_screenshots/08_nuevo_mantenimiento.png)

1. Presione Nuevo mantenimiento.
2. Complete el formulario.
3. Presione Crear.

Campos del formulario:

| Campo | Descripción |
| --- | --- |
| Impresora | Impresora relacionada con el mantenimiento. Es obligatoria. |
| Técnico asignado | Nombre del técnico responsable. Es obligatorio. |
| Fecha | Fecha del mantenimiento. Es obligatoria. |
| Estado | Pendiente, En proceso o Finalizado. |
| Descripción | Descripción del problema o actividad. Es obligatoria. |
| Solución | Solución aplicada. Puede dejarse vacía si aún no se ha finalizado. |

### 8.3 Ver detalle técnico

1. En la tabla, presione Ver.
2. El sistema mostrará el detalle del mantenimiento.

El detalle incluye:

- Impresora
- Técnico
- Estado
- Fecha
- Descripción
- Solución

### 8.4 Editar mantenimiento

1. En la tabla, presione Editar.
2. Actualice estado, descripción, solución u otros datos necesarios.
3. Presione Actualizar.

Uso recomendado de estados:

- Pendiente: mantenimiento registrado, aún no atendido.
- En proceso: mantenimiento en atención.
- Finalizado: mantenimiento completado, idealmente con solución registrada.

---

## 9. Módulo Registro diario

![Listado de registros diarios](manual_screenshots/09_registro_diario.png)

Este módulo permite registrar la actividad diaria de cada impresora.

### 9.1 Pantalla principal

La tabla de registros diarios muestra:

- Impresora
- Contador
- Papel
- Tóner
- Fecha
- Usuario

También incluye el botón Nuevo registro.

### 9.2 Crear registro diario

![Formulario de nuevo registro diario](manual_screenshots/10_nuevo_registro.png)

1. Presione Nuevo registro.
2. Seleccione la impresora.
3. Verifique o seleccione la fecha.
4. Ingrese el contador diario.
5. Ingrese la recarga de papel, si aplica.
6. Marque Cambio de tóner realizado si se cambió el tóner.
7. Presione Registrar.

Campos del formulario:

| Campo | Descripción |
| --- | --- |
| Impresora | Impresora que se está registrando. Es obligatoria. |
| Fecha | Fecha del registro. Es obligatoria. |
| Contador diario | Lectura del contador. Debe ser 0 o mayor. |
| Recarga de papel | Cantidad de papel recargado. Debe ser 0 o mayor. |
| Cambio de tóner realizado | Casilla para indicar si se cambió el tóner. |

Importante: cada impresora admite un registro diario por fecha.

---

## 10. Módulo Reportes

![Pantalla de reportes](manual_screenshots/11_reportes.png)

Este módulo presenta información consolidada para análisis y toma de decisiones.

### 10.1 Consumo mensual

Muestra una tabla con:

- Impresora
- Papel total
- Contador mínimo
- Contador máximo

Sirve para revisar el comportamiento mensual de consumo por impresora.

### 10.2 Rendimiento de tóner

Muestra una gráfica de cambios de tóner por impresora. Permite identificar equipos que consumen tóner con mayor frecuencia.

### 10.3 Proyección de pedidos

Muestra una tabla para apoyar la planificación de compras.

La tabla incluye:

- Suministro
- Cantidad actual
- Consumo 30 días
- Días restantes
- Pedido sugerido
- Requiere pedido

Use esta sección para detectar suministros que deben reponerse pronto.

---

## 11. Mensajes y validaciones

El sistema muestra mensajes cuando una operación se completa o cuando ocurre un problema.

Mensajes frecuentes:

- Impresora creada.
- Impresora actualizada.
- Impresora eliminada.
- Suministro creado.
- Suministro actualizado.
- Movimiento registrado.
- Mantenimiento creado.
- Mantenimiento actualizado.
- Registro diario creado.

Validaciones comunes:

- Los campos obligatorios no pueden quedar vacíos.
- Las cantidades y contadores deben ser números válidos.
- Las cantidades no pueden ser negativas.
- El stock máximo debe ser mayor o igual al stock mínimo.
- Para movimientos de salida, el inventario no puede quedar negativo.
- No se permite más de un registro diario por impresora y fecha.

---

## 12. Recomendaciones de uso

- Revise el Dashboard al iniciar la jornada para detectar alertas.
- Mantenga actualizados los contadores de impresoras mediante el Registro diario.
- Registre entradas y salidas de suministros en el momento en que ocurren.
- Use el estado "En proceso" para mantenimientos que están siendo atendidos.
- Registre la solución antes de marcar un mantenimiento como finalizado.
- Consulte Reportes periódicamente para planificar compras de suministros.
- Cierre sesión al terminar de usar el sistema.

---

## 13. Solución de problemas comunes

### No puedo iniciar sesión

- Verifique que el usuario esté escrito correctamente.
- Revise que la contraseña sea correcta.
- Confirme que su usuario esté activo.
- Si el problema continúa, solicite apoyo al administrador del sistema.

### No veo una opción del menú

La opción puede no estar disponible para su rol. Consulte la sección de roles y permisos.

### No puedo eliminar un registro

Las eliminaciones están restringidas según el rol. En impresoras y suministros, solo el administrador puede eliminar.

### No puedo registrar una salida de suministro

Revise que exista suficiente cantidad disponible. El sistema no permite dejar el stock en negativo.

### No puedo crear un registro diario

Verifique si ya existe un registro para la misma impresora y la misma fecha.

---

## 14. Glosario

| Término | Significado |
| --- | --- |
| Dashboard | Pantalla principal de resumen. |
| Impresora activa | Impresora disponible para operación. |
| Stock bajo | Alerta cuando un suministro está en nivel mínimo. |
| Movimiento | Entrada o salida de inventario. |
| Registro diario | Registro de contador, papel y cambio de tóner por fecha. |
| Mantenimiento pendiente | Actividad técnica registrada que aún no se ha finalizado. |
| Proyección de pedidos | Estimación para decidir futuras compras de suministros. |
