
using log4net;
using System;
using System.Diagnostics;


namespace PublicacionBD.Api.Servicios;

public interface ILoggerService
{
    public void INFO(string message, string correlationId);

    public void WARN(string message, string correlationId);

    public void ERROR(string message, string correlationId);

    public void ERROR(string message, Exception ex, string correlationId);

    public void ERROR(Exception ex, string correlationId);

    public void DEBUG(string message, string correlationId);
}

public class Logger : ILoggerService
{
    private static readonly ILog logger = LogManager.GetLogger(System.Reflection.MethodBase.GetCurrentMethod().DeclaringType);
    enum TipoEvento
    {
        ALL = 1,
        DEBUG = 2,
        INFO = 3,
        WARN = 4,
        ERROR = 5,
        FATAL = 6,
        OFF = 7
    };

    private string GetCallingInfo()
    {
        StackTrace stackTrace = new StackTrace(true);
        string callingLine = Convert.ToString(stackTrace.GetFrame(2).GetFileLineNumber());
        string callingMethod = stackTrace.GetFrame(2).GetMethod().Name.ToString();
        string callingClass = stackTrace.GetFrame(2).GetMethod().ReflectedType.FullName;
        string callingInfo = callingClass + ".{" + callingMethod + "*} [L:" + callingLine + "]";

        return callingInfo.Length > 150 ? callingInfo.Substring(0, 150) : callingInfo;
    }

    private string GetDisparador()
    {
        StackTrace stackTrace = new StackTrace();
        string callingMethod = stackTrace.GetFrame(3).GetMethod().ToString();
        string callingClass = stackTrace.GetFrame(3).GetMethod().ReflectedType.FullName;
        return callingClass + " (" + callingMethod + ")";
    }

    private void SetDatabaseParams(string message)
    {
        MDC.Set("tx_evento", message);
        MDC.Set("descripcion", message);
        MDC.Set("tx_disparador", GetDisparador());
    }

    private string ArmarMensaje(string message)
    {

        string userName = System.Environment.UserName;
        MDC.Set("usu", userName);

        return message;
    }

    public void INFO(string message, string correlationId)
    {
        StackTrace st = new StackTrace();
        string metodo = st.GetFrame(0).GetMethod().Name;
        string valor = Convert.ToInt32((TipoEvento)Enum.Parse(typeof(TipoEvento), metodo)).ToString();
        MDC.Set("tip", valor);
        MDC.Set("RequestId", correlationId);

        using (log4net.NDC.Push(GetCallingInfo()))
        {
            logger.Info(ArmarMensaje(message));
        }
    }

    public void ERROR(string message, string correlationId)
    {
        StackTrace st = new StackTrace();
        string metodo = st.GetFrame(0).GetMethod().Name;
        string valor = Convert.ToInt32((TipoEvento)Enum.Parse(typeof(TipoEvento), metodo)).ToString();
        MDC.Set("tip", valor);
        MDC.Set("RequestId", correlationId);

        using (log4net.NDC.Push(GetCallingInfo()))
        {
            logger.Error(ArmarMensaje(message));
        }
    }

    public void ERROR(string message, Exception ex, string correlationId)
    {
        SetDatabaseParams(message + ":" + ex.Message + " |Source: " + ex.Source + " |Data: " + ex.Data + " |InnerException: " + ex.InnerException + " |StackTrace: " + ex.StackTrace);
        MDC.Set("codigoMsg", "0");
        MDC.Set("RequestId", correlationId);

        using (log4net.NDC.Push(GetCallingInfo()))
        {
            logger.Error(message, ex);
        }
    }

    public void ERROR(Exception ex, string correlationId)
    {
        this.ERROR("Ha ocurrido una excepción inesperada. ", ex, correlationId);
    }

    public void DEBUG(string message, string correlationId)
    {
        StackTrace st = new StackTrace();
        string metodo = st.GetFrame(0).GetMethod().Name;
        string valor = Convert.ToInt32((TipoEvento)Enum.Parse(typeof(TipoEvento), metodo)).ToString();
        MDC.Set("tip", valor);
        MDC.Set("RequestId", correlationId);

        using (log4net.NDC.Push(GetCallingInfo()))
        {
            logger.Debug(ArmarMensaje(message));
        }
    }

    public void WARN(string message, string correlationId)
    {
        StackTrace st = new StackTrace();
        string metodo = st.GetFrame(0).GetMethod().Name;
        string valor = Convert.ToInt32((TipoEvento)Enum.Parse(typeof(TipoEvento), metodo)).ToString();
        MDC.Set("tip", valor);
        MDC.Set("RequestId", correlationId);

        using (log4net.NDC.Push(GetCallingInfo()))
        {
            logger.Warn(ArmarMensaje(message));
        }
    }
}
