using Microsoft.Extensions.Caching.Memory;



namespace BCRA.Oficios.Api.Helpers;

/// <summary>
/// Descripcion : Se usa un Generic para hacer que cualquier metodo use un memorycache. 
/// </summary>
public static class MemoizationHelper
{
    private static readonly MemoryCache _cache = new MemoryCache(new MemoryCacheOptions());

    public static Func<TInput, Task<TOutput>> MemAsync<TInput, TOutput>(Func<TInput, Task<TOutput>> fn, TimeSpan cacheDuration)
    {
        return async (key) =>
        {
            // Chequea si la clave ya está en la cache
            if (_cache.TryGetValue(key, out TOutput cachedValue))
            {
                // Console.WriteLine($"YA EXISTE {key}");
                return cachedValue;
            }

            // Si no existe, realiza la operación
            //Console.WriteLine($"NO EXISTE la clave {key}");
            TOutput value = await fn(key);

            // Almacena en la cache por el tiempo definido
            _cache.Set(key, value, cacheDuration);

            return value;
        };
    }
}

