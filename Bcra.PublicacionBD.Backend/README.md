# PublicacionBD - Backend API

Proyecto backend desarrollado en .NET 8 siguiendo arquitectura Clean Architecture/Onion.

## Estructura del Proyecto

- PublicacionBD.Api: Capa de presentacion (Controllers, Middleware)
- PublicacionBD.Dtos: DTOs y contratos de datos
- PublicacionBD.Repositories.SqlServer: Acceso a datos con Entity Framework Core
- PublicacionBD.Extensions: Utilidades y metodos de extension
- PublicacionBD.Notifications: Sistema de notificaciones

## Proximos Pasos

1. Configurar la cadena de conexion en appsettings.json
2. Ejecutar scaffold de EF Core para generar el modelo desde la base de datos
3. Configurar Templates T4 para generacion automatica de repositorios
4. Implementar AutoMapper profiles en el proyecto Api
5. Crear controllers y servicios segun los requisitos del negocio

## Tecnologias

- .NET 8
- Entity Framework Core 8
- AutoMapper
- JWT Authentication
- Swagger/OpenAPI
- Log4Net

## 🛠️ Tecnologías Principales

### Backend (.NET)
- **.NET 8.0** - Framework principal
- **C# 12.0** - Lenguaje de programación
- **Entity Framework Core 8.0.8** - ORM para acceso a datos
- **AutoMapper 13.0.1** - Mapeo de objetos
- **JWT Bearer Authentication** - Autenticación y autorización
- **log4net 3.3.0** - Sistema de logging
- **Swagger/Swashbuckle 6.6.2** - Documentación de API
- **System.Linq.Dynamic.Core 1.7.1** - Consultas LINQ dinámicas

### Frontend (React)
- **React** - Biblioteca de interfaz de usuario
- **React Router** - Enrutamiento
- **Context API** - Gestión de estado

### Base de Datos
- **SQL Server** - Base de datos principal
- **Entity Framework Core InMemory** - Testing

## ✨ Características Principales

### Auditoría Automática
- **AuditInterceptor**: Interceptor de EF Core que registra automáticamente:
  - Usuario que crea/modifica registros
  - Fecha de creación/modificación
  - Integración con `IHttpContextAccessor` para obtener el usuario actual
  - Soporte para contextos sin HTTP (migraciones, jobs en segundo plano)

### Gestión de Archivos
- Upload y descarga de archivos
- Almacenamiento de metadatos (nombre, extensión, tamaño)
- Soporte para múltiples tipos MIME:
  - Documentos: PDF, Word (DOC/DOCX), Excel (XLS/XLSX)
  - Imágenes: PNG, JPG, etc.
  - Texto plano

### Seguridad
- Autenticación basada en JWT
- Sistema de roles y permisos
- Integración con Active Directory (dominio BCRA)
- Menús dinámicos según perfil de usuario

## 🚀 Configuración del Proyecto

### Requisitos Previos
- .NET 8.0 SDK
- SQL Server
- Node.js y npm (para el cliente)
- Visual Studio 2022 (recomendado)

### Configuración Backend

1. **Configurar cadena de conexión** en `appsettings.json`:
2. **Aplicar migraciones**:
3. **Ejecutar la API**:

La API estará disponible en: `https://localhost:5001` (o el puerto configurado)

### Configuración Frontend

1. **Instalar dependencias**:
2. **Configurar variables de entorno** en `.env`:

## 🤝 Contribución

Este es un proyecto interno del BCRA. Para contribuir:
1. Crea una rama feature desde `main`
2. Realiza tus cambios siguiendo las convenciones del proyecto
3. Envía un Pull Request para revisión

## 📄 Licencia

Uso interno - Banco Central de la República Argentina (BCRA)

## 👥 Contacto

Para consultas sobre el proyecto, contacta al equipo de desarrollo del BCRA.
