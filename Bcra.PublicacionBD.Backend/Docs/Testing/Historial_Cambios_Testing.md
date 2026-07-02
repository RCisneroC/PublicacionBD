 #Minuta de Entrega y Guía de Casos de Prueba (QA) - Release v1.0

Este documento detalla las actividades completadas, los cambios introducidos y la matriz de casos de prueba recomendados para la validación (QA) antes del despliegue a producción de la solución **PublicacionBD**.

---

## 📋 Resumen de Actividades Incluidas (Changelog)

### 1. Autenticación, Autorización y Seguridad
* Validación de tablas de autenticación y autorización.
* Configuración de lógica del método autenticar usuario.
* Configuración de lógica del método obtener usuario para validación de token.
* Validación de usuario devuelto de la API y generación de token en tablas asociadas.
* Configuración de usuario para validar rol y acceso al menú dinámico.
* Prueba de usuario configurado para accesos a menú e usuario logueado del sistema.

### 2. Módulo de Publicaciones y Filtros Dinámicos
* Enlace de lógica backend con frontend para el query de filtros.
* Construcción de query dinámico basado en los filtros enviados en el GET de publicaciones.
* Validación de permanencia de filtros activos al cambiar de página (Paginación).
* Modificación y optimización del hook de obtención de publicaciones para filtrado dinámico.
* Prueba de hook de filtros enlazado con backend.
* Diseño de creación de publicaciones en 2 pestañas (tabs) con lógica de guardado individual por pestaña.
* Modificación y reestructuración del componente Modal de Publicaciones en el Frontend (React).
* Eliminación del componente Select de Secciones en la interfaz del Modal de Publicaciones.
* Implementación de lógica interna para asignación dinámica de secciones según el Tipo de Publicación seleccionado.

### 3. Módulos del Sistema (Temas, Tipo Publicación, Artículo, Afiliaciones, Autores, Secciones)
* Generación de scripts para tablas y columnas nuevas a implementar.
* Pruebas Funcionales, Reglas de Negocio, Validación de UI/Consistencia y Pruebas de Carga/Asignación para:
  * Módulo Temas
  * Módulo Tipo de Publicación
  * Módulo Tipo Artículo
  * Módulo de Afiliaciones
  * Módulo de Autores
  * Módulo de Secciones
* Prueba y correcciones de visibilidad (mostrar activos/inactivos) en todas las configuraciones del sistema.

### 4. Infraestructura, Despliegue y Calidad de Código (Refactor)
* Configuración de puertos, rutas y CORS para la implementación de `publicacionBd` en el ambiente de desarrollo.
* Generación del Build del frontend y pruebas funcionales integrales en desarrollo (ajustes de breadcrumbs).
* Validación de auditoría en el ambiente de desarrollo para todas las tablas al momento de crear/editar.
* Refactorización, limpieza de código fuente, depuración de logs (`console.log`), código comentado y dependencias no utilizadas.
* Relevamiento técnico y confección de planillas de despliegue con parámetros de infraestructura (nombres de host, rutas, puertos, .NET Core 8 / React).

---

## 🧪 Matriz de Casos de Prueba Recomendados (QA)

### CP-01: Autenticación, Token y Menú Dinámico
* **Objetivo:** Verificar que el flujo de login, la generación de token y los permisos por rol funcionen correctamente.
* **Pasos:**
    1. Intentar acceder a la URL del sistema sin iniciar sesión (Debe redirigir a Login).
    2. Iniciar sesión con un usuario configurado.
    3. Verificar en la base de datos la correcta inserción/actualización de tokens en las tablas asociadas.
    4. Comprobar que el menú lateral se renderice de forma dinámica según el rol del usuario logueado.
* **Resultado Esperado:** Acceso concedido, token guardado correctamente en BD, y visibilidad de opciones de menú restringida exactamente según el rol asignado.

### CP-02: Filtros Dinámicos y Paginación en Publicaciones
* **Objetivo:** Validar que la búsqueda, filtros dinámicos y la navegación por páginas mantengan la consistencia de datos.
* **Pasos:**
    1. Ir a la pantalla de Publicaciones y aplicar múltiples filtros en el GET (ej. Tema + Tipo de Publicación).
    2. Verificar que el backend reciba el query dinámico y devuelva los resultados filtrados.
    3. Cambiar a la página 2 o 3 de los resultados.
* **Resultado Esperado:** El backend procesa el query de forma dinámica. Al cambiar de página, los filtros aplicados deben mantenerse activos y la data debe corresponder al filtro de origen.

### CP-03: Modal de Publicaciones (2 Tabs y Asignación Dinámica)
* **Objetivo:** Probar el rediseño del formulario de publicaciones en dos pestañas con comportamiento condicional.
* **Pasos:**
    1. Abrir el Modal de Publicaciones en el frontend (React).
    2. Confirmar que el campo 'Select de Secciones' ya **no existe** de manera explícita.
    3. Seleccionar un 'Tipo de Publicación' específico.
    4. Completar los datos de la Pestaña 1 y guardar individualmente; luego hacer lo mismo con la Pestaña 2.
* **Resultado Esperado:** El sistema asigna internamente la Sección de forma automática basada en el Tipo de Publicación seleccionado. Cada pestaña permite el guardado de forma independiente sin perder consistencia.

### CP-04: CRUD y Estado Activo/Inactivo (Todos los Módulos)
* **Objetivo:** Asegurar el comportamiento de las reglas de negocio y consistencia visual en Temas, Tipo de Publicación, Artículo, Afiliaciones, Autores y Secciones.
* **Pasos:**
    1. Ingresar a cada uno de los submódulos mencionados.
    2. Crear y editar registros alternando su estado entre "Activo" e "Inactivo".
    3. Validar que los registros inactivos dejen de aparecer en los selectores del sistema pero sigan visibles en las pantallas de administración de configuraciones.
* **Resultado Esperado:** Registro correcto en BD, validación de UI consistente en todos los módulos y comportamiento exacto del flag activo/inactivo.

### CP-05: Auditoría de Tablas en Ambiente de Desarrollo
* **Objetivo:** Confirmar el registro de trazas de auditoría al manipular la información.
* **Pasos:**
    1. Crear un nuevo registro en cualquier tabla (ej. Autores).
    2. Modificar un registro existente (ej. Afiliaciones).
    3. Consultar la base de datos o log de auditoría para verificar los campos de control (UsuarioCreador, FechaCreacion, UsuarioModificacion, FechaModificacion).
* **Resultado Esperado:** Cada operación de inserción o edición debe registrar de forma obligatoria los datos de auditoría correspondientes al usuario logueado.

### CP-06: Despliegue, CORS y Build de Producción/Desarrollo
* **Objetivo:** Validar la conectividad e infraestructura con los nuevos parámetros de red.
* **Pasos:**
    1. Ejecutar el build de la aplicación de React.
    2. Levantar los servicios en el ambiente de desarrollo usando las rutas y puertos configurados en las planillas de despliegue (.NET Core 8 Api).
    3. Realizar peticiones desde el frontend y verificar que no existan bloqueos de políticas CORS.
    4. Verificar la correcta visualización de las rutas de navegación (breadcrumbs).
* **Resultado Esperado:** Build exitoso sin errores de consola, sin código comentado remanente, peticiones HTTP exitosas (CORS ok) y navegación fluida por breadcrumbs.

---
*Documento generado automáticamente para el repositorio de documentación de **PublicacionBD/docs/testing***