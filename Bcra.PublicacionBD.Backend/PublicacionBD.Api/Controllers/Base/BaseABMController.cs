using AutoMapper;

using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.OutputCaching;
using Microsoft.EntityFrameworkCore;
using System.Linq.Expressions;
using System.Net;

using AutoMapper.QueryableExtensions;
using PublicacionBD.Repositories.SqlServer.Entities;
using PublicacionBD.Repositories.SqlServer.Interfaces.Base;
using publicacionBD.Api.Models;
using publicacionBD.Extensions.Interfaces;

namespace publicacionBD.Api.Controllers.Base
{

    [Route("api/[controller]")]
[ApiController]

public abstract class BaseABMController<T, C, TDto> : Controller
     where T : class, IEntity
     where C : DbContext, new()
     where TDto : class
{
    protected readonly IRepository<T, C> _context;
    protected readonly ILogger _logger;
    protected readonly IMapper _mapper;
    protected RespuestaAPI<Boolean> _respuestaApi_add;
    protected RespuestaAPI<Boolean> _respuestaApi_up_del;
    protected RespuestaAPI<IList<TDto>> _respuestaApi_get;
    protected readonly ICurrentUserService _currentUserService;
    private readonly IOutputCacheStore _outputCacheStore;
    private readonly string _cacheTag;
   

    /// <summary>
    /// 
    /// </summary>
    /// <param name="context"></param>
    /// <param name="logger"></param>
    /// <param name="mapper"></param>
    public BaseABMController(IRepository<T, C> context, ILogger<T> logger, IMapper mapper, ICurrentUserService currentUserService, IOutputCacheStore outputCacheStore,
        string cacheTag)
    {
        _context = context;
        _logger = logger;       
        _currentUserService = currentUserService;
        _outputCacheStore = outputCacheStore;
        _cacheTag = cacheTag;
        _mapper = mapper ?? throw new ArgumentNullException(nameof(mapper));
        //----
        var userId = _currentUserService.GetUserId();
        Console.WriteLine($"Usuario actual en BaseABMController: {userId}");


        this._respuestaApi_add = new();
        this._respuestaApi_up_del = new();
        this._respuestaApi_get = new();
      
    }

    /// <summary>
    /// PUT: api/[controller]
    /// </summary>
    /// <param name="t"></param>
    /// <returns></returns>
    [HttpPost]
    [ProducesResponseType(StatusCodes.Status200OK, Type = typeof(RespuestaAPI<int>))]
    [ProducesResponseType(StatusCodes.Status400BadRequest, Type = typeof(RespuestaAPI<int>))]
    //[ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status500InternalServerError)]
    public virtual async Task<IActionResult> Add([FromBody] T t)
    {
        try
        {
            if (t == null)
            {
                _logger.LogError("Object sent from client is null.");
                //return BadRequest("Object is null");
                //------------------------------------------- 
                _respuestaApi_add.StatusCode = HttpStatusCode.BadRequest;
                _respuestaApi_add.IsSuccess = false;
                _respuestaApi_add.ErrorMessages.Add("Object is null");
                return BadRequest(_respuestaApi_add);
            }
            if (!ModelState.IsValid)
            {
                _logger.LogError("Invalid object sent from client.");
                //return BadRequest("Invalid model object");
                //------------------------------------------- 
                _respuestaApi_add.StatusCode = HttpStatusCode.BadRequest;
                _respuestaApi_add.IsSuccess = false;
                _respuestaApi_add.ErrorMessages.Add("Invalid object sent from client.");
                return BadRequest(_respuestaApi_add);
            }

         
            await _context.CreateAsync(t);
            
            await _outputCacheStore.EvictByTagAsync(_cacheTag, default);
        }
        catch (Exception ex)
        {
            _logger.LogError($"Something went wrong in the {nameof(t)} action {ex}");
            //return StatusCode(500, "Internal server error");
            //------------------------------------------- 
            _respuestaApi_add.StatusCode = HttpStatusCode.InternalServerError;
            _respuestaApi_add.IsSuccess = false;
            _respuestaApi_add.ErrorMessages.Add($"Something went wrong in the {nameof(t)} action {ex}");
            return BadRequest(_respuestaApi_add);
        }

        //return Ok(t.CD_ID);
        //------------------------------------------- 
        _respuestaApi_add.StatusCode = HttpStatusCode.OK;
        _respuestaApi_add.IsSuccess = true;
        _respuestaApi_add.Result = true;
        return Ok(_respuestaApi_add);
    }

    /// <summary>
    /// PUT: api/[controller]
    /// </summary>
    /// <param name="t"></param>
    /// <returns>RespuestaAPI_Update_Delete</returns>
    [HttpPut]
    [ProducesResponseType(StatusCodes.Status200OK, Type = typeof(RespuestaAPI<Boolean>))]
    [ProducesResponseType(StatusCodes.Status400BadRequest, Type = typeof(RespuestaAPI<Boolean>))]
    [ProducesResponseType(StatusCodes.Status500InternalServerError)]
    public virtual async Task<IActionResult> Update([FromBody] T t)
    {
        try
        {
            if (t == null)
            {
                _logger.LogError($"{nameof(T)} Object sent from client is null.");
                //return BadRequest($"{nameof(T)} Object is null");
                //------------------------------------------- 
                _respuestaApi_up_del.StatusCode = HttpStatusCode.BadRequest;
                _respuestaApi_up_del.IsSuccess = false;
                _respuestaApi_up_del.ErrorMessages.Add($"{nameof(T)} Object is null");
                return BadRequest(_respuestaApi_up_del);
            }
            if (!ModelState.IsValid)
            {
                _logger.LogError($"Invalid {nameof(T)} object sent from client.");
                //return BadRequest($"Invalid model object");
                _respuestaApi_up_del.StatusCode = HttpStatusCode.BadRequest;
                _respuestaApi_up_del.IsSuccess = false;
                _respuestaApi_up_del.ErrorMessages.Add($"Invalid model object");
                return BadRequest(_respuestaApi_up_del);
            }

            T entity = await _context.ReadAsync(t);

            //T entity = _context.FindByCondition(t => t.CD_ID.Equals(t)).FirstOrDefault();
            if (entity == null)
            {
                _logger.LogError($"{nameof(T)} with id: {t.CD_ID}, hasn't been found in db.");
                //return NotFound();
                _respuestaApi_up_del.StatusCode = HttpStatusCode.NotFound;
                _respuestaApi_up_del.IsSuccess = false;
                _respuestaApi_up_del.ErrorMessages.Add($"{nameof(T)} with id: {t.CD_ID}, hasn't been found in db.");
                return BadRequest(_respuestaApi_up_del);
            }

            //if (_context.Update(t) == false)
            //    return BadRequest();
            await _context.UpdateAsync(t);

            //Borro el ouputcache de ser necesario.
           await  _outputCacheStore.EvictByTagAsync(_cacheTag, default);
            //return Ok(true);
            //------------------------------------------- 
            _respuestaApi_up_del.StatusCode = HttpStatusCode.OK;
            _respuestaApi_up_del.IsSuccess = true;
            _respuestaApi_up_del.Result = true;
            return Ok(_respuestaApi_up_del);
        }
        catch (Exception ex)
        {
            _logger.LogError($"Something went wrong in the {nameof(t)} action {ex}");
            //return StatusCode(500, "Internal server error");
            //------------------------------------------- 
            _respuestaApi_up_del.StatusCode = HttpStatusCode.BadRequest;
            _respuestaApi_up_del.IsSuccess = false;
            _respuestaApi_up_del.ErrorMessages.Add("Update - Error: " + ex.Message);
            return BadRequest(_respuestaApi_up_del);
        }
    }

    /// <summary>
    /// DELETE: api/[controller]
    /// </summary>
    /// <param name="t"></param>
    /// <returns>RespuestaAPI_Update_Delete</returns>
    [HttpDelete]
    [ProducesResponseType(StatusCodes.Status200OK, Type = typeof(RespuestaAPI<Boolean>))]
    [ProducesResponseType(StatusCodes.Status400BadRequest, Type = typeof(RespuestaAPI<Boolean>))]
    [ProducesResponseType(StatusCodes.Status500InternalServerError)]
    public virtual async Task<IActionResult> Delete([FromBody] T t)
    {
        try
        {
            T entity = _context.Read(t).Result;
            //T entity = _context.FindByCondition(t => t.CD_ID.Equals(t)).FirstOrDefault();
            if (entity == null)
            {
                _logger.LogError($"{nameof(T)} with id: {t.CD_ID}, hasn't been found in db.");
                //return NotFound();
                _respuestaApi_up_del.StatusCode = HttpStatusCode.NotFound;
                _respuestaApi_up_del.IsSuccess = false;
                _respuestaApi_up_del.Result = false;
                return Ok(_respuestaApi_up_del);
            }

            /*if (_context.Delete(entity) == false)
                return BadRequest();*/

            //return Ok(true);
            await _context.DeleteAsync(entity);

            await _outputCacheStore.EvictByTagAsync(_cacheTag, default);
            //------------------------------------------- 
            _respuestaApi_up_del.StatusCode = HttpStatusCode.OK;
            _respuestaApi_up_del.IsSuccess = true;
            _respuestaApi_up_del.Result = true;
            return Ok(_respuestaApi_up_del);
        }
        catch (Exception ex)
        {
            _logger.LogError($"Something went wrong in the {nameof(T)} action {ex}");
            //return StatusCode(500, "Internal server error");
            //------------------------------------------- 
            _respuestaApi_up_del.StatusCode = HttpStatusCode.BadRequest;
            _respuestaApi_up_del.IsSuccess = false;
            _respuestaApi_up_del.ErrorMessages.Add("Delete - Error: " + ex.Message);
            return BadRequest(_respuestaApi_up_del);
        }
    }

    /// <summary>
    /// GET: api/[controller]
    /// </summary>
    /// <returns>RespuestaAPI<IList<T>></returns>
    [HttpGet]
    [ProducesResponseType(StatusCodes.Status200OK, Type = typeof(RespuestaAPI<>))]
    [ProducesResponseType(StatusCodes.Status400BadRequest, Type = typeof(RespuestaAPI<>))]
    [ProducesResponseType(StatusCodes.Status500InternalServerError)]
    public virtual async Task<IActionResult> GetAll()
    {
        try
        {
            //var result = await _context.GetList();

            var result =  await _context.GetQuery()        
                    .ProjectTo<TDto>(_mapper.ConfigurationProvider) // <-- convierte a DTO en la query
                    .ToListAsync();


            //return Ok(record);
            //------------------------------------------- 
            _respuestaApi_get.StatusCode = HttpStatusCode.OK;
            _respuestaApi_get.IsSuccess = true;
            _respuestaApi_get.Result = result;
            return Ok(_respuestaApi_get);
        }
        catch (Exception ex)
        {
            _logger.LogError($"Something went wrong in the {nameof(GetAll)} action {ex}");
            //return StatusCode(500, "Internal server error");
            //------------------------------------------- 
            _respuestaApi_get.StatusCode = HttpStatusCode.BadRequest;
            _respuestaApi_get.IsSuccess = false;
            _respuestaApi_get.ErrorMessages.Add("GetAll - Error: " + ex.Message);
            return BadRequest(_respuestaApi_get);
        }
    }

    /// <summary>
    /// GET: api/[controller]
    /// </summary>
    /// <param name="Id"></param>
    /// <returns>RespuestaAPI<IList<T>></returns>
    [HttpGet("{Id}")]
    [ProducesResponseType(StatusCodes.Status200OK, Type = typeof(RespuestaAPI<>))]
    [ProducesResponseType(StatusCodes.Status400BadRequest, Type = typeof(RespuestaAPI<>))]
    [ProducesResponseType(StatusCodes.Status500InternalServerError)]
    public virtual async Task<IActionResult> GetByIdAsync(int Id)
    {
        try
        {
            var filters = new List<Expression<Func<T, bool>>>();
            filters.Add(t => t.CD_ID.Equals(Id));

            var query = _context.GetQuery(filters); // en lugar de GetList, usamos IQueryable
            var result = await query
                .ProjectTo<TDto>(_mapper.ConfigurationProvider)
                .FirstOrDefaultAsync();

            //  var result = _context.GetList(filters).Result;

            //return Ok(result);
            //------------------------------------------- 
            _respuestaApi_get.StatusCode = HttpStatusCode.OK;
            _respuestaApi_get.IsSuccess = true;
            _respuestaApi_get.Result = result != null
                     ? new List<TDto> { result }
                     : new List<TDto>();

            return Ok(_respuestaApi_get);
        }
        catch (Exception ex)
        {
            _logger.LogError($"Something went wrong in the {nameof(T)} action {ex}");
            //return StatusCode(500, "Internal server error");
            //------------------------------------------- 
            _respuestaApi_get.StatusCode = HttpStatusCode.BadRequest;
            _respuestaApi_get.IsSuccess = false;
            _respuestaApi_get.ErrorMessages.Add("GetById - Error: " + ex.Message);
            return BadRequest(_respuestaApi_get);
        }
    }

    /// <summary>
    /// 
    /// </summary>
    /// <param name="Filters"></param>
    /// <returns></returns>
    [HttpGet("{Filters}")]
    [ProducesResponseType(StatusCodes.Status200OK, Type = typeof(RespuestaAPI<>))]
    [ProducesResponseType(StatusCodes.Status400BadRequest, Type = typeof(RespuestaAPI<>))]
    [ProducesResponseType(StatusCodes.Status500InternalServerError)]
    public virtual async Task<IActionResult> GetByFiltersAsync(List<Expression<Func<T, bool>>> Filters)
    {
        try
        {
            
            var query = _context.GetQuery(Filters);

            var result = await query
               .ProjectTo<TDto>(_mapper.ConfigurationProvider)
                .ToListAsync();
            //var result = _context.GetList(Filters).Result;

            //return Ok(result);
            //------------------------------------------- 
            _respuestaApi_get.StatusCode = HttpStatusCode.OK;
            _respuestaApi_get.IsSuccess = true;
            _respuestaApi_get.Result = result;

            return Ok(_respuestaApi_get);
        }
        catch (Exception ex)
        {
            _logger.LogError($"Something went wrong in the {nameof(T)} action {ex}");
            //return StatusCode(500, "Internal server error");
            //------------------------------------------- 
            _respuestaApi_get.StatusCode = HttpStatusCode.BadRequest;
            _respuestaApi_get.IsSuccess = false;
            _respuestaApi_get.ErrorMessages.Add("GetByFilters - Error: " + ex.Message);
            return BadRequest(_respuestaApi_get);
        }
    }
}
}