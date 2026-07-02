using Microsoft.EntityFrameworkCore;
using PublicacionBD.Dtos.Parametros;
using PublicacionBD.Repositories.SqlServer.Entities;
using PublicacionBD.Repositories.SqlServer.Interfaces.Base;
using System.Data;
using System.Data.Common;

using System.Linq.Expressions;
using System.Text;
using static PublicacionBD.Repositories.SqlServer.Interfaces.Base.FilterElement;
using System.Linq.Dynamic.Core;



namespace PublicacionBD.Repositories.SqlServer.Repositories
{
    public abstract class RepositoryBase<E, C> : IRepository<E, C>, IDisposable
where E : class, IEntity
where C : DbContext, new()
    {
        private readonly bool _usaUnitOfWork;
        private C _Context;

        protected RepositoryBase(C context, bool usaUnitOfWork)
        {
            _Context = context;
            _usaUnitOfWork = usaUnitOfWork;
        }

        protected C Context
        {
            get
            {
                if (_Context == null)
                {
                    _Context = new C();
                    //se puede habilitar en Startup
                    //_Context.Lazy.LazyLoadingEnabled = true;
                    // _Context.ContextOptions.ProxyCreationEnabled = true;
                }
                return _Context;
            }
        }

        public void Dispose()
        {
            Dispose(true);

            //GC.SuppressFinalize(this);
        }

        protected virtual void Dispose(bool disposing)
        {
            if (disposing)
            {
                if (_Context != null)
                {
                    _Context.Dispose();
                    _Context = null;
                }
            }
        }

        #region IRepository<E> Members

        public virtual void Create(E entity)
        {
            Context.Set<E>().Add(entity);
            if (!_usaUnitOfWork)
                Context.SaveChanges();
        }


        public virtual void Update(E entity)
        {
            if (entity == null) throw new ArgumentNullException(nameof(entity), "The parameter Entity cannot be null");

            var dbSet = Context.Set<E>();
            var entityType = Context.Model.FindEntityType(typeof(E));

            // Obtén las propiedades de la clave primaria
            var keyProperties = entityType.FindPrimaryKey().Properties;
            var keyValues = keyProperties.Select(p => p.PropertyInfo.GetValue(entity)).ToArray();

            // Busca la entidad existente en el contexto o en la base de datos
            var existingEntity = dbSet.Find(keyValues); // Usa Find para buscar en memoria o en la base

            if (existingEntity != null)
            {
                // Copia los valores de la nueva entidad a la existente
                Context.Entry(existingEntity).CurrentValues.SetValues(entity);

                // Marca solo las propiedades que realmente cambiaron como modificadas
                foreach (var property in Context.Entry(existingEntity).Properties)
                {
                    if (!Equals(property.OriginalValue, property.CurrentValue))
                    {
                        property.IsModified = true;
                    }
                }
            }
            else
            {
                // Si no se encuentra, adjunta la nueva entidad como modificada
                dbSet.Attach(entity);
                Context.Entry(entity).State = EntityState.Modified;
            }
            if (!_usaUnitOfWork)
                Context.SaveChanges();

        }

        public virtual async Task<E> Read(E entity)
        {
            var dbSet = Context.Set<E>();
            try
            {
                // Obtén el tipo de la entidad
                var entityType = Context.Model.FindEntityType(typeof(E));

                // Obtén las propiedades de la clave primaria
                var keyProperties = entityType.FindPrimaryKey().Properties;

                // Extrae los valores de las propiedades de la clave primaria
                var keyValues = keyProperties.Select(p => p.PropertyInfo.GetValue(entity)).ToArray();

                // Usa los valores de las claves primarias para encontrar la entidad
                return await dbSet.FindAsync(keyValues);

                //return await dbSet.FindAsync(entity);
            }
            catch (Exception)
            {
                return null;
            }
        }

        public virtual void Delete(E entity)
        {
            var dbSet = Context.Set<E>();

            // Asegúrate de que la entidad esté siendo rastreada por el contexto
            if (Context.Entry(entity).State == EntityState.Detached)
            {
                dbSet.Attach(entity); // Adjunta la entidad si no está siendo rastreada
            }

            // Marca la entidad para eliminación
            dbSet.Remove(entity);

            if (!_usaUnitOfWork)
                Context.SaveChanges();
        }

        public virtual async Task<object> GetList(List<FilterElement> filter)
        {
            return await this.ApplyFilter<E>((IQueryable<E>)Context.Set<E>(), filter).ToArrayAsync();
        }


        public virtual async Task<IList<E>> GetList(Expression<Func<E, bool>> filter = null, string[] includeProperties = null)
        {
         

            IQueryable<E> query = Context.Set<E>();

            if (includeProperties != null)
                foreach (string includeProperty in includeProperties)
                {
                    query = query.Include(includeProperty);
                }

            if (filter != null)
                query = query.Where(filter);

            return await query.ToArrayAsync();
        }



        public virtual async Task<IList<E>> GetList(List<Expression<Func<E, bool>>> filters = null, string[] includeProperties = null)
        {
            // Obtén el DbSet para el tipo de entidad E
            IQueryable<E> query = Context.Set<E>();

            // Incluye propiedades relacionadas si se especifican
            if (includeProperties != null)
            {
                foreach (string includeProperty in includeProperties)
                {
                    query = query.Include(includeProperty);
                }
            }
            // Aplica los filtros si se especifican
            if (filters != null && filters.Count > 0)
            {
                foreach (var filter in filters)
                {
                    query = query.Where(filter);
                }
            }
            // Ejecuta la consulta y convierte los resultados a una lista
            return await query.ToListAsync();
        }


        public virtual IQueryable<E> GetQuery(List<Expression<Func<E, bool>>> filters = null, string[] includeProperties = null)
        {
            // Obtén el DbSet para el tipo de entidad E
            IQueryable<E> query = Context.Set<E>();

            // Incluye propiedades relacionadas si se especifican
            if (includeProperties != null)
            {
                foreach (string includeProperty in includeProperties)
                {
                    query = query.Include(includeProperty);
                }
            }
            // Aplica los filtros si se especifican
            if (filters != null && filters.Count > 0)
            {
                foreach (var filter in filters)
                {
                    query = query.Where(filter);
                }
            }
            // Ejecuta la consulta y convierte los resultados a una lista
            return query;
        }




        public IQueryable<E> FindAll()
        {
            return Context.Set<E>().AsNoTracking();
        }
        public IQueryable<E> FindByCondition(Expression<Func<E, bool>> expression)
        {
            return this.Context.Set<E>()
                .Where(expression).AsNoTracking();
        }

        #endregion

        protected string PrepareDynamicFilter(List<FilterElement> filter)
        {
            if (filter == null || filter.Count == 0)
                return string.Empty;
            else
            {
                StringBuilder where = new StringBuilder();
                int i = 0;
                foreach (FilterElement f in filter)
                {
                    if (f.Operation == FilterElement.FilterOperation.Contains)
                    {
                        switch (f.LOperation)
                        {
                            case FilterLogicalOperators.And:
                                where.Append(string.Format("{0}{1}(@{2}) AND ", f.Member, f.GetOperationString(), i));
                                break;
                            case FilterLogicalOperators.Or:
                                where.Append(string.Format("{0}{1}(@{2}) OR ", f.Member, f.GetOperationString(), i));
                                break;
                            default:
                                where.Append(string.Format("{0}{1}(@{2}) AND ", f.Member, f.GetOperationString(), i));
                                break;
                        }
                        i++;
                    }
                    else
                    {
                        switch (f.LOperation)
                        {
                            case FilterLogicalOperators.And:
                                where.Append(string.Format("{0} {1} @{2} AND ", f.Member, f.GetOperationString(), i));
                                break;
                            case FilterLogicalOperators.Or:
                                where.Append(string.Format("{0} {1} @{2} OR ", f.Member, f.GetOperationString(), i));
                                break;
                            default:
                                where.Append(string.Format("{0} {1} @{2} AND ", f.Member, f.GetOperationString(), i));
                                break;
                        }
                        i++;
                    }
                }

                return where.ToString().Substring(0, where.ToString().Length - 4);
            }
        }

        protected IQueryable<T> ApplyFilter<T>(IQueryable<T> query, List<FilterElement> filter)
        {

            if (filter != null && filter.Count > 0)
                return query.Where((PrepareDynamicFilter(filter)), filter.Select(f => f.Value).ToArray());
            else
                return query;
        }

        public async Task<List<T>> RawSqlQuery<T>(string query, Func<DbDataReader, T> map, Dictionary<string, object> Parameters)
        {

            using (var command = Context.Database.GetDbConnection().CreateCommand())
            {
                command.CommandText = query;
                command.CommandType = CommandType.Text;

                await Context.Database.OpenConnectionAsync();

                foreach (KeyValuePair<string, object> param in Parameters)
                {
                    DbParameter dbParameter = command.CreateParameter();
                    dbParameter.ParameterName = param.Key;
                    dbParameter.Value = param.Value;
                    command.Parameters.Add(dbParameter);
                }

                using (var result = await command.ExecuteReaderAsync())
                {
                    var entities = new List<T>();

                    while (await result.ReadAsync())
                    {
                        entities.Add(map(result));
                    }

                    return entities;
                }
            }
        }

        public async Task<PagedList<E>> GetAllPaginados(Parametros parametros, List<Expression<Func<E, bool>>> filters = null, string[] includeProperties = null)
        {

            //Context.ContextOptions.ProxyCreationEnabled = false;
            IQueryable<E> query = Context.Set<E>();
            // Incluye propiedades relacionadas si se especifican
            if (includeProperties != null)
            {
                foreach (string includeProperty in includeProperties)
                {
                    query = query.Include(includeProperty);
                }
            }
            // Aplica los filtros si se especifican
            if (filters != null && filters.Count > 0)
            {
                foreach (var filter in filters)
                {
                    query = query.Where(filter);
                }
            }

            // Aplica ordenación con Dynamic LINQ
            if (parametros.Sort != null && parametros.Sort.Count() > 0)
            {
                string orderingString = string.Join(", ", parametros.Sort.Select(s => $"{s.Field} {s.Dir}"));
                query = query.OrderBy(orderingString);
            }

            return await PagedList<E>.ToPagedList(query, parametros.PageNumber, parametros.PageSize); ;
        }



        public virtual async Task CreateAsync(E entity)
        {
            await Context.Set<E>().AddAsync(entity);

            if (!_usaUnitOfWork)
                await Context.SaveChangesAsync();
        }
        public virtual async Task UpdateAsync(E entity)
        {
            if (entity == null) throw new ArgumentNullException(nameof(entity), "The parameter Entity cannot be null");

            var dbSet = Context.Set<E>();
            var entityType = Context.Model.FindEntityType(typeof(E));

            var keyProperties = entityType.FindPrimaryKey().Properties;
            var keyValues = keyProperties.Select(p => p.PropertyInfo.GetValue(entity)).ToArray();

            var existingEntity = await dbSet.FindAsync(keyValues);

            if (existingEntity != null)
            {
                Context.Entry(existingEntity).CurrentValues.SetValues(entity);

                foreach (var property in Context.Entry(existingEntity).Properties)
                {
                    if (!Equals(property.OriginalValue, property.CurrentValue))
                    {
                        property.IsModified = true;
                    }
                }
            }
            else
            {
                dbSet.Attach(entity);
                Context.Entry(entity).State = EntityState.Modified;
            }

            if (!_usaUnitOfWork)
                await Context.SaveChangesAsync();
        }
        public virtual async Task<E> ReadAsync(E entity)
        {
            var dbSet = Context.Set<E>();
            try
            {
                var entityType = Context.Model.FindEntityType(typeof(E));
                var keyProperties = entityType.FindPrimaryKey().Properties;
                var keyValues = keyProperties.Select(p => p.PropertyInfo.GetValue(entity)).ToArray();

                return await dbSet.FindAsync(keyValues);
            }
            catch (Exception)
            {
                return null;
            }
        }
        public virtual async Task DeleteAsync(E entity)
        {
            var dbSet = Context.Set<E>();

            if (Context.Entry(entity).State == EntityState.Detached)
            {
                dbSet.Attach(entity);
            }

            dbSet.Remove(entity);

            if (!_usaUnitOfWork)
                await Context.SaveChangesAsync();

        }


    }
}
