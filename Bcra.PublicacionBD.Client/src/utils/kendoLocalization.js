import { load, loadMessages } from '@progress/kendo-react-intl';

// --- Archivos de datos de localización (CLDR) e internacionalización (i18n) ---

// Datos suplementarios globales de CLDR
import likelySubtags from 'cldr-core/supplemental/likelySubtags.json';
import currencyData from 'cldr-core/supplemental/currencyData.json';
import weekData from 'cldr-core/supplemental/weekData.json';
import numberingSystems from 'cldr-core/supplemental/numberingSystems.json';
import timeZoneNames from 'cldr-dates-full/main/es/timeZoneNames.json';
import dateFields from 'cldr-dates-full/main/es/dateFields.json';

// Datos específicos para la localización en español ('es')
import numbers from 'cldr-numbers-full/main/es/numbers.json';
import currencies from 'cldr-numbers-full/main/es/currencies.json';
import caGregorian from 'cldr-dates-full/main/es/ca-gregorian.json';

// Mensajes traducidos para los componentes de Kendo UI
import esMessages from './globalization/es.json';

/**
 * Inicializa la localización y globalización para todos los componentes de Kendo UI en la aplicación.
 * Esta función debe ser llamada una única vez en el punto de entrada de la aplicación (ej. index.jsx).
 * Carga los datos de formato de fechas, números, monedas y los mensajes de la interfaz en español.
 */
export const initKendoLocalization = () => {
  // 1. Cargar datos suplementarios globales de CLDR
  load(likelySubtags, currencyData, weekData, numberingSystems, timeZoneNames, dateFields);

  // 2. Cargar datos específicos de la localización 'es' (español)
  // Se envuelven en un objeto para que Kendo sepa a qué idioma pertenecen.
  load({
    main: {
      es: {
        numbers: numbers,
        currencies: currencies,
        'ca-gregorian': caGregorian
      }
    }
  });

  // 3. Cargar los mensajes traducidos para los componentes de Kendo UI al idioma 'es-ES'
  loadMessages(esMessages, 'es-ES');
};
