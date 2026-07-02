using PublicacionBD.Repositories.SqlServer.DatabaseModels;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace PublicacionBD.Repositories.SqlServer.Repositories
{
    public class UnitOfWork : IUnitOfWork

    {
        private readonly PUBLICACIONBDContext context;

        public UnitOfWork(PUBLICACIONBDContext context)
        {
            this.context = context;
        }


        public async Task Persistir()
        {
            await context.SaveChangesAsync();
        }

        public Task Reversar()
        {
            return Task.CompletedTask;
        }

        public void Dispose()
        {
            context.Dispose();
        }

    }
}
