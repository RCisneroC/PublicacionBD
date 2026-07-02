# Generar-Changelog.ps1

# Buscamos commits desde hace 6 meses, sin merges, formato breve
$FechaInicio = (Get-Date).AddMonths(-6).ToString("yyyy-MM-dd")
$Commits = git log --since="$FechaInicio" --oneline --no-merges 2>$null

# Si sigue vacio, detenemos la ejecucion
if ([string]::IsNullOrWhiteSpace($Commits)) { 
    Write-Host "No se encontraron commits en los ultimos 6 meses."
    exit 
}

# Ruta exacta de tu archivo Markdown
$RutaArchivo = ".\Docs\Testing\Historial_Cambios_Testing.md"

# Formateamos la fecha actual para el encabezado
$FechaActual = Get-Date -Format "dd/MM/yyyy HH:mm"

# Separador limpio
$Separador = "________________________________________________"

# Armamos el contenido
$Contenido = "`n`n" + $Separador + "`n### Historial de cambios desde $FechaInicio ($FechaActual)`n" + $Commits + "`n"

try {
    # Guardamos los commits directamente en el archivo
    Add-Content -Path $RutaArchivo -Value $Contenido -Encoding UTF8
    
    Write-Host "--------------------------------------------------------"
    Write-Host "¡Exito! Historial de 6 meses guardado en $RutaArchivo" -ForegroundColor Green
    Write-Host "--------------------------------------------------------"
} catch {
    Write-Host "Error al escribir el archivo: $_" -ForegroundColor Red
}