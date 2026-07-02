using Microsoft.EntityFrameworkCore;
using PublicacionBD.Dtos.Parametros;
using PublicacionBD.Repositories.SqlServer.Entities;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Linq.Expressions;
using System.Security.Principal;
using System.Text;
using System.Threading.Tasks;

namespace PublicacionBD.Repositories.SqlServer.Interfaces.Base
{
    public interface IRepository<E, C>
      where E : class, IEntity
      where C : DbContext, new()
    {
        void Create(E entity);
        void Update(E entity);
        Task<E> Read(E entity);
        void Delete(E entity);

        Task<object> GetList(List<FilterElement> filter);
        Task<PagedList<E>> GetAllPaginados(Parametros parametros, List<Expression<Func<E, bool>>>? filters = null, string[] includeProperties = null);

        //TODO
        //Task<IList<E>> GetList(Expression<Func<E, bool>> filter = null, string[] includeProperties = null);
        Task<IList<E>> GetList(List<Expression<Func<E, bool>>> expressions = null, string[] includeProperties = null);

        IQueryable<E> GetQuery(List<Expression<Func<E, bool>>> filters = null, string[] includeProperties = null);

        IQueryable<E> FindAll();
        IQueryable<E> FindByCondition(Expression<Func<E, bool>> expression);

        Task CreateAsync(E entity);

        Task UpdateAsync(E entity);

        Task<E> ReadAsync(E entity);

        Task DeleteAsync(E entity);

    }
}
