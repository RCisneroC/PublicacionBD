using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace PublicacionBD.Repositories.SqlServer.Repositories
{
    public interface IUnitOfWork : IDisposable
    {
        
        Task Persistir();
        Task Reversar();
    }
}
