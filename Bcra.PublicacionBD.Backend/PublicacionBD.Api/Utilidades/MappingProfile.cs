using AutoMapper;
using PublicacionBD.Dtos.Afiliacion;
using PublicacionBD.Dtos.Archivo;
using PublicacionBD.Dtos.Autor;
using PublicacionBD.Dtos.Publicacion;
using PublicacionBD.Dtos.Seccion;
using PublicacionBD.Dtos.Tema;
using PublicacionBD.Dtos.TipoArticulo;
using PublicacionBD.Dtos.TipoPublicacion;
using PublicacionBD.Dtos.Vinculo;
using PublicacionBD.Repositories.SqlServer.DatabaseModels;

public class MappingProfile : Profile
{
    public MappingProfile()
    {
        // ==========================================
        // 1. MAPEOS DE PUBLICACIÓN
        // ==========================================
        CreateMap<PUBLICACION, PublicacionDto>()
         
            .ForMember(dest => dest.Autores, opt => opt.MapFrom(src => src.PublicacionAutors.Select(pa => new PublicacionAutorDto
            {
                CdAutor = pa.CdAutor,
                TxNombreApellido = pa.CdAutorNavigation != null ? pa.CdAutorNavigation.TxNombreApellido : "Sin Nombre"
            })));

        CreateMap<CrearPublicacionDto, PUBLICACION>();
        CreateMap<ActualizarPublicacionDto, PUBLICACION>();
        CreateMap<PublicacionDto, PUBLICACION>();

        // ==========================================
        // 2. VÍNCULOS Y RELACIONES (Optimizado para Archivos sin Binario)
        // ==========================================

        CreateMap<CrearVinculoDto, VINCULO>();
        CreateMap<ActualizarVinculoDto, VINCULO>();
        
        CreateMap<CrearVinculoDto, PUBLICACION_VINCULO>()
            .ForMember(dest => dest.CdPublicacion, opt => opt.MapFrom(src => src.CdPublicacion));

        CreateMap<ActualizarVinculoDto, PUBLICACION_VINCULO>();
   
        CreateMap<PUBLICACION_VINCULO, PublicacionVinculoDto>()
          .ForMember(dest => dest.Archivos, opt => opt.MapFrom(src => src.Archivos));

        // Mapeo de la entidad intermedia al DTO de archivos
        // Si quieres que el listado NO traiga el binario, ignóralo aquí también
        CreateMap<PUBLICACION_ARCHIVO, ArchivoDto>()
 
            .ForMember(dest => dest.TxArchivo, opt => opt.Ignore());
        // ==========================================
        // 3. MAPEOS DE AUTOR, ARCHIVOS Y MAESTRAS (Restaurado)
        // ==========================================

        // --- AUTORES ---
        CreateMap<AUTOR, AutorDto>()
            .ForMember(dest => dest.Afiliaciones, opt => opt.MapFrom(src => src.AutorAfiliacions.Select(pa => new AutorAfiliacionDto
            {
                CdAfiliacion = pa.CdAfiliacion,
                TxNombreAfiliacion = pa.CdAfiliacionNavigation != null ? pa.CdAfiliacionNavigation.TxNombreAfiliacion : "Sin Nombre"
            })));

        CreateMap<AUTOR, AutorAfiliacionDto>();
        CreateMap<AUTOR, PublicacionAutorDto>().ForMember(dest => dest.TxNombreApellido, opt => opt.MapFrom(src => src.TxNombreApellido));

        // ✅ AQUÍ ESTABA EL ERROR: Se cambió a ARCHIVO por error, ya lo puse de vuelta a AUTOR
        CreateMap<CrearAutorDto, AUTOR>();
        CreateMap<ActualizarAutorDto, AUTOR>();

    

        CreateMap<CrearArchivoDto, PUBLICACION_ARCHIVO>()
            .ForMember(dest => dest.TxArchivo, opt => opt.MapFrom(src => src.TxArchivo));
        CreateMap<ActualizarArchivoDto, PUBLICACION_ARCHIVO>();
        CreateMap<PUBLICACION_ARCHIVO, ArchivoDetalleDto>();
        // --- MAESTRAS ---
        CreateMap<AFILIACION, AfiliacionDto>();
        CreateMap<CrearAfiliacionDto, AFILIACION>();
        CreateMap<ActualizarAfiliacionDto, AFILIACION>();

        CreateMap<TIPO_PUBLICACION, TipoPublicacionDto>();
        CreateMap<TIPO_ARTICULO, TipoArticuloDto>();
        CreateMap<TEMA, TemaDto>();
        CreateMap<SECCION, SeccionDto>();

        CreateMap<CrearTipoPublicacionDto, TIPO_PUBLICACION>();
        CreateMap<ActualizarTipoPublicacionDto, TIPO_PUBLICACION>();
        CreateMap<CrearTipoArticuloDto, TIPO_ARTICULO>();
        CreateMap<ActualizarTipoArticuloDto, TIPO_ARTICULO>();
        CreateMap<CrearTemaDto, TEMA>();
        CreateMap<ActualizarTemaDto, TEMA>();
        CreateMap<CrearSeccionDto, SECCION>();
        CreateMap<ActualizarSeccionDto, SECCION>();
    }
}