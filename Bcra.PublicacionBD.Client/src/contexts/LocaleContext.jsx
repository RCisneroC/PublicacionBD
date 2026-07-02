import PropTypes from 'prop-types';
import { useMemo } from 'react';
import { IntlProvider, load } from '@progress/kendo-react-intl';

// Importar locales de Kendo
import likelySubtags from 'cldr-core/supplemental/likelySubtags.json';
import currencyData from 'cldr-core/supplemental/currencyData.json';
import weekData from 'cldr-core/supplemental/weekData.json';

import esNumbers from 'cldr-numbers-full/main/es/numbers.json';
import esCurrencies from 'cldr-numbers-full/main/es/currencies.json';
import esCaGregorian from 'cldr-dates-full/main/es/ca-gregorian.json';
import esDateFields from 'cldr-dates-full/main/es/dateFields.json';

import enNumbers from 'cldr-numbers-full/main/en/numbers.json';
import enCurrencies from 'cldr-numbers-full/main/en/currencies.json';
import enCaGregorian from 'cldr-dates-full/main/en/ca-gregorian.json';
import enDateFields from 'cldr-dates-full/main/en/dateFields.json';

import useConfig from 'hooks/useConfig';

// Cargar datos CLDR
load(
  likelySubtags,
  currencyData,
  weekData,
  esNumbers,
  esCurrencies,
  esCaGregorian,
  esDateFields,
  enNumbers,
  enCurrencies,
  enCaGregorian,
  enDateFields
);

// ==============================|| LOCALE PROVIDER ||============================== //

export function LocaleProvider({ children }) {
  const {
    state: { i18n }
  } = useConfig();

  const locale = useMemo(() => (i18n === 'en' ? 'en' : 'es'), [i18n]);

  return <IntlProvider locale={locale}>{children}</IntlProvider>;
}

LocaleProvider.propTypes = { children: PropTypes.node };
