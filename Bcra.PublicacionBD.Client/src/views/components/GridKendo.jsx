import * as React from 'react';
import { Grid as GridKendo, GridColumn as Column, GridToolbar } from '@progress/kendo-react-grid';
import { Button as KendoButton } from '@progress/kendo-react-buttons';
import { IconButton, Tooltip } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';

// Kendo Intl: providers (el init de CLDR se mueve a utils)
import { LocalizationProvider, IntlProvider } from '@progress/kendo-react-intl';
import initKendoIntl from '../../utils/i18n/kendoIntl';

// Estilos
import '@progress/kendo-theme-material/dist/all.scss'; // Estilo base Kendo
import '../../themes/Kendo/style.scss'; // Estilo personalizado

import SecondaryAction from 'ui-component/cards/CardSecondaryAction';
import InfoIcon from '@mui/icons-material/Info';
import { gridSpacing } from 'store/constant';
import { useTheme } from '@mui/material/styles';
import { Paper, Grid } from '@mui/material';
import SubCard from 'ui-component/cards/SubCard';
import MainCard from 'ui-component/cards/MainCard';

import { gridDefaults, buildGridProps } from '../../utils/gridDefaults';

// Inicializar Kendo Intl (CLDR + mensajes) una sola vez para 'es'
initKendoIntl('es');

// --- DATA INICIAL (MOCK) ---
const sampleProducts = [
  { ProductID: 1, ProductName: 'Chai', UnitsInStock: 39, Discontinued: false, FirstOrderedOn: new Date(1996, 8, 20) },
  { ProductID: 2, ProductName: 'Chang', UnitsInStock: 17, Discontinued: false, FirstOrderedOn: new Date(1996, 7, 12) },
  { ProductID: 3, ProductName: 'Aniseed Syrup', UnitsInStock: 13, Discontinued: false, FirstOrderedOn: new Date(1996, 8, 26) },
  {
    ProductID: 4,
    ProductName: "Chef Anton's Cajun Seasoning",
    UnitsInStock: 53,
    Discontinued: false,
    FirstOrderedOn: new Date(1996, 9, 19)
  },
  { ProductID: 5, ProductName: "Chef Anton's Gumbo Mix", UnitsInStock: 0, Discontinued: true, FirstOrderedOn: new Date(1996, 7, 17) },
  {
    ProductID: 6,
    ProductName: "Grandma's Boysenberry Spread",
    UnitsInStock: 120,
    Discontinued: false,
    FirstOrderedOn: new Date(1996, 9, 19)
  },
  {
    ProductID: 7,
    ProductName: "Uncle Bob's Organic Dried Pears",
    UnitsInStock: 15,
    Discontinued: false,
    FirstOrderedOn: new Date(1996, 7, 22)
  },
  { ProductID: 8, ProductName: 'Northwoods Cranberry Sauce', UnitsInStock: 6, Discontinued: false, FirstOrderedOn: new Date(1996, 11, 1) },
  { ProductID: 9, ProductName: 'Mishi Kobe Niku', UnitsInStock: 29, Discontinued: true, FirstOrderedOn: new Date(1997, 1, 21) },
  { ProductID: 10, ProductName: 'Ikura', UnitsInStock: 31, Discontinued: false, FirstOrderedOn: new Date(1996, 8, 5) }
];

// --- SERVICIOS LOCALES ---
let localData = [...sampleProducts];

const ArrayServices = {
  insertItem: (item) => {
    localData.unshift(item);
    return localData;
  },
  getItems: () => localData,
  updateItem: (item) => {
    const index = localData.findIndex((record) => record.ProductID === item.ProductID);
    localData[index] = item;
    return localData;
  },
  deleteItem: (item) => {
    const index = localData.findIndex((record) => record.ProductID === item.ProductID);
    localData.splice(index, 1);
    return localData;
  }
};

// --- COMPONENTES DE CELDA ---
const CustomCell = (props) => {
  const { tdProps, children, color } = props;
  return tdProps ? (
    <td
      {...tdProps}
      style={{
        ...tdProps.style,
        backgroundColor: color
      }}
    >
      {children}
    </td>
  ) : null;
};

const MyInputCustomCell = (props) => {
  const theme = useTheme();
  return <CustomCell {...props} color={theme.palette.primary.main} />;
};
const MyNumericCustomCell = (props) => {
  const theme = useTheme();
  return <CustomCell {...props} color={theme.palette.primary.light} />;
};
const MyDateCustomCell = (props) => {
  const theme = useTheme();
  return <CustomCell {...props} color={theme.palette.secondary.main} />;
};
const MyBooleanCustomCell = (props) => {
  const theme = useTheme();
  return <CustomCell {...props} color={theme.palette.secondary.light} />;
};

// --- CONTEXTO Y CELDAS DE COMANDO ---
const GridContext = React.createContext({});

const MyCommandCell = (props) => {
  const { enterEdit, remove } = React.useContext(GridContext);
  const { dataItem } = props;

  return (
    <td {...props.tdProps}>
      <Tooltip title="Editar">
        <IconButton
          color="primary"
          size="small"
          sx={{ p: 0.5 }}
          aria-label={`Editar registro ${dataItem.ProductID}`}
          onClick={() => enterEdit(dataItem)}
        >
          <EditIcon sx={{ fontSize: 20 }} />
        </IconButton>
      </Tooltip>
      <Tooltip title="Eliminar">
        <IconButton
          size="small"
          sx={{ p: 0.5 }}
          aria-label={`Eliminar registro ${dataItem.ProductID}`}
          onClick={() => window.confirm(`¿Confirmar borrado del item ID: ${dataItem.ProductID}?`) && remove(dataItem)}
        >
          <DeleteIcon sx={{ fontSize: 20 }} />
        </IconButton>
      </Tooltip>
    </td>
  );
};

const MyCommandEditCell = (props) => {
  const { dataItem } = props;
  const { add, update, discard, cancel } = React.useContext(GridContext);
  const isNewItem = dataItem.new;

  return (
    <td>
      <Tooltip title={isNewItem ? 'Agregar' : 'Actualizar'}>
        <IconButton
          color="primary"
          size="small"
          sx={{ p: 0.5 }}
          aria-label={isNewItem ? 'Agregar' : 'Actualizar'}
          onClick={() => {
            isNewItem ? add(dataItem) : update(dataItem);
          }}
        >
          <CheckIcon sx={{ fontSize: 20 }} />
        </IconButton>
      </Tooltip>
      <Tooltip title={isNewItem ? 'Descartar' : 'Cancelar'}>
        <IconButton
          size="small"
          sx={{ p: 0.5 }}
          aria-label={isNewItem ? 'Descartar' : 'Cancelar'}
          onClick={() => {
            isNewItem ? discard(dataItem) : cancel(dataItem);
          }}
        >
          <CloseIcon sx={{ fontSize: 20 }} />
        </IconButton>
      </Tooltip>
    </td>
  );
};

// --- COMPONENTE PRINCIPAL ---
const generateId = (data) => data.reduce((acc, current) => Math.max(acc, current.ProductID), 0) + 1;

const GrillaKendoComponent = () => {
  const [data, setData] = React.useState(sampleProducts.slice(0));
  const [edit, setEdit] = React.useState({});
  // i18n Kendo inicializado en módulo (sin efectos asíncronos)

  const enterEdit = (dataItem) => {
    setEdit((oldEdit) => ({ ...oldEdit, [dataItem.ProductID]: true }));
  };

  const exitEdit = (dataItem) => {
    setEdit((oldEdit) => ({ ...oldEdit, [dataItem.ProductID]: false }));
  };

  const add = (dataItem) => {
    dataItem.new = false;
    ArrayServices.insertItem(dataItem);
    exitEdit(dataItem);
  };

  const update = (dataItem) => {
    ArrayServices.updateItem(dataItem);
    exitEdit(dataItem);
  };

  const discard = (dataItem) => {
    const newData = data.filter((item) => item.ProductID !== dataItem.ProductID);
    setData(newData);
    exitEdit(dataItem);
  };

  const cancel = (dataItem) => {
    const originalItem = ArrayServices.getItems().find((p) => p.ProductID === dataItem.ProductID);
    if (originalItem) {
      const newData = data.map((item) => (item.ProductID === originalItem.ProductID ? originalItem : item));
      setData(newData);
      exitEdit(dataItem);
    }
  };

  const remove = (dataItem) => {
    ArrayServices.deleteItem(dataItem);
    setData((prevData) => prevData.filter((item) => item.ProductID !== dataItem.ProductID));
  };

  const itemChange = (event) => {
    const { value, field } = event;
    if (!field) return;

    const newData = data.map((item) => (item.ProductID === event.dataItem.ProductID ? { ...item, [field]: value } : item));
    setData(newData);
  };

  const addNew = () => {
    const newDataItem = {
      ProductID: generateId(data),
      Discontinued: false,
      new: true,
      ProductName: ''
    };
    setData([newDataItem, ...data]);
    enterEdit(newDataItem);
  };

  return (
    <Paper elevation={3} sx={{ padding: 2, margin: 2 }}>
      <MainCard
        title="Componente"
        secondary={<SecondaryAction title="Referencia" link="https://www.telerik.com/kendo-react-ui/components/grid" icon={<InfoIcon />} />}
      >
        <Grid container spacing={gridSpacing}>
          <Grid item xs={12} sm={8}>
            <SubCard title="Grilla Kendo basica">
              <Grid container direction="column" spacing={1}></Grid>
              {/* Providers de Kendo para localización:
                  - IntlProvider: aplica locale y reglas de formato (fechas/números)
                    a los componentes Kendo dentro de este árbol.
                  - LocalizationProvider: aplica textos/etiquetas traducidas (español).
                  Alcance: solo afecta componentes Kendo bajo estos providers; no
                  modifica MUI ni inputs HTML nativos fuera de este árbol. */}
              <IntlProvider locale="es">
                <LocalizationProvider language="es">
                  <GridContext.Provider value={{ enterEdit, remove, add, discard, update, cancel }}>
                    <GridKendo
                      {...buildGridProps({})}
                      style={{ height: gridDefaults.height }}
                      data={data}
                      autoProcessData={true}
                      onItemChange={itemChange}
                      dataItemKey="ProductID"
                      edit={edit}
                      editable={true}
                      defaultSkip={0}
                      defaultTake={10}
                      cells={{
                        edit: {
                          text: MyInputCustomCell,
                          numeric: MyNumericCustomCell,
                          boolean: MyBooleanCustomCell,
                          date: MyDateCustomCell
                        }
                      }}
                    >
                      <GridToolbar>
                        <KendoButton title="Agregar nuevo" onClick={addNew}>
                          Agregar nuevo
                        </KendoButton>
                      </GridToolbar>
                      <Column
                        headerClassName="custom-header-class"
                        field="ProductID"
                        title={<span className="custom-header-title-class">ProductID</span>}
                        editable={false}
                        width="100px"
                      />
                      <Column headerClassName="custom-header-class" field="ProductName" title="Product Name" editor="text" />
                      <Column
                        headerClassName="custom-header-class"
                        field="UnitsInStock"
                        title="Units In Stock"
                        editor="numeric"
                        width="150px"
                      />
                      <Column
                        headerClassName="custom-header-class"
                        field="FirstOrderedOn"
                        title="Order Date"
                        editor="date"
                        format="{0:d}"
                        width="150px"
                      />
                      <Column
                        headerClassName="custom-header-class"
                        title="Acciones"
                        cells={{
                          data: MyCommandCell,
                          edit: { text: MyCommandEditCell }
                        }}
                        width="110px"
                        sortable={false}
                      />
                    </GridKendo>
                  </GridContext.Provider>
                </LocalizationProvider>
              </IntlProvider>
            </SubCard>
          </Grid>
        </Grid>
      </MainCard>
    </Paper>
  );
};

export default GrillaKendoComponent;
