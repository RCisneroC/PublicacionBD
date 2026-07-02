import { useState, useEffect } from "react";
import dashboard from "./dashboard";
import pages from "./pages";
import utilities from "./utilities";
import other from "./other";
import implementados from "./implementado";
import components from "./components";
import home from "./home";
import documentation from "./documentation";
import configuracion from "./configuracion";
import publicacionesMenu from "./publicaciones";
//import { Home } from "@mui/icons-material";

// ==============================|| MENU ITEMS ||============================== //

//DESCOMENTAR SI NO TENES LAS OPCIONES DE MENU EN ACUA
// const menuItems = {
//   items: [components, implementados, documentation,configuracion,publicacionesMenu,home],
// };

//export default menuItems;

const Components = components;
const Implementados = implementados;
const Documentation = documentation;
const Configuracion = configuracion;
const PublicacionesMenu = publicacionesMenu;
const Home = home;

const menuMapping = {
 
  'Administracion':Configuracion,
  'Publicaciones':PublicacionesMenu,
  Components: Components,
  Implementados: Implementados,
  Documentation: Documentation,
  Configuracion : Configuracion,
  Home : Home
};

const useMenuItems = () => {
  const [menuItems, setMenuItems] = useState({ items: [] });

  const loadMenuItems = () => {
    const profileData = JSON.parse(
      sessionStorage.getItem("profileData") || "{}",
    );
    let itemsMenu = [];

    if (
      !profileData ||
      !Array.isArray(profileData.roles) ||
      profileData.roles.length === 0
    ) {
      itemsMenu = [home]; // Menú por defecto si no hay perfil o rol
    } else {
      const usuario = profileData;
      const listaMenu = usuario.menu.itemsMenu.map((menu) => menu.url);
//       console.log("URLs obtenidas:", listaMenu);
// console.log("Mapeo encontrado:", listaMenu.map(n => menuMapping[n]));
      itemsMenu = listaMenu
        .map((nombreMenu) => menuMapping[nombreMenu] || null)
        .filter(Boolean);
    }

    setMenuItems({ items: itemsMenu });
  };
  useEffect(() => {
    loadMenuItems(); // Carga inicial del menú

    const handleStorageChange = (event) => {
      if (event.key === "profileData") {
        loadMenuItems(); // Actualiza los ítems cuando cambie el sessionStorage
      }
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  return  menuItems
};

export default useMenuItems;
