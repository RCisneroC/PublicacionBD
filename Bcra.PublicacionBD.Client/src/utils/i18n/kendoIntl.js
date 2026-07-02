// Utilidad de internacionalización para Kendo React
// Carga datasets CLDR y mensajes una sola vez y expone initKendoIntl

import { load, loadMessages } from '@progress/kendo-react-intl';

// CLDR necesarios para español
import likelySubtags from 'cldr-core/supplemental/likelySubtags.json';
import numberingSystems from 'cldr-core/supplemental/numberingSystems.json';
import currencyData from 'cldr-core/supplemental/currencyData.json';
import weekData from 'cldr-core/supplemental/weekData.json';
import timeData from 'cldr-core/supplemental/timeData.json';
import caGregorian from 'cldr-dates-full/main/es/ca-gregorian.json';
import dateFields from 'cldr-dates-full/main/es/dateFields.json';
import timeZoneNames from 'cldr-dates-full/main/es/timeZoneNames.json';
import numbers from 'cldr-numbers-full/main/es/numbers.json';

// Mensajes traducidos de Kendo
import esMessages from '../globalization/es.json';

let kendoIntlReady = false;

export function initKendoIntl(locale = 'es') {
  if (kendoIntlReady) return;
  try {
    load(likelySubtags, numberingSystems, currencyData, weekData, timeData, caGregorian, dateFields, timeZoneNames, numbers);
  } catch (e) {
    // Silencioso si ya están cargados o faltan partes menores
  }
  try {
    loadMessages(esMessages, locale);
  } catch (e) {
    // Silencioso si ya están cargados
  }
  kendoIntlReady = true;
}

export default initKendoIntl;
