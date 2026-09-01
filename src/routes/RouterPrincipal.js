import React from 'react';
import { Routes, Route, HashRouter, Navigate } from "react-router-dom";
import { Inicio } from '../components/Inicio';
import { About } from '../components/About';
import { Portafolio } from '../components/Portafolio';
import { Contacto } from '../components/Contacto';
import { HeaderNav } from '../components/layout/HeaderNav';
import { Footer } from '../components/layout/Footer';
import { Servicios } from '../components/Servicios';
import { ScrollTop } from '../components/ScrollTop';
import { Granizo } from '../components/proyectos/Granizo';
import { Moneyapp } from '../components/proyectos/Moneyapp';
import { Firsttrain } from '../components/proyectos/Firsttrain';
import { Noticiero } from '../components/proyectos/Noticiero';
import { Videojuego } from '../components/proyectos/Videojuego';
import { Portafolioweb } from '../components/proyectos/Portafolioweb';
import { Error } from '../components/Error';
import { Blog } from '../components/proyectos/Blog';
import { Rrss } from '../components/proyectos/Rrss';
import { AvisoLegal } from '../components/AvisoLegal';
import { AvisoCookies } from '../components/AvisoCookies';


export const RouterPrincipal = () => {
  return (
    <HashRouter>
    {/*Con este componente conseguimos que al cambiar de página no haya scroll*/}
    <ScrollTop/>
        {/*CABECERA Y NAVEGACIÓN*/}
        <HeaderNav/>
        {/*Contendo*/}
        <Routes>
            <Route path="/" element={<Navigate to="/inicio"/>} />
            <Route path="/inicio" element={<Inicio />} />
            <Route path="/about" element={<About />}/>
            <Route path="/about/:id" element={<About/>}/>
            <Route path="/servicios" element={<Servicios/>}/>
            <Route path="/servicios/:id" element={<Servicios/>}/>
            <Route path="/portafolio" element={<Portafolio />} />
            <Route path="/elgranizo" element={<Granizo/>}/>
            <Route path="/moneyapp" element={<Moneyapp/>}/>
            <Route path="/firsttrain" element={<Firsttrain/>}/>
            <Route path="/noticiero" element={<Noticiero/>}/>
            <Route path="/portafolioweb" element={<Portafolioweb/>}/>
            <Route path="/videojuego" element={<Videojuego />}/>
            <Route path="/blog" element={<Blog/>}/>
            <Route path="/rrss" element={<Rrss />}/>
            <Route path="/contacto" element={<Contacto />}/>
            <Route path="/aviso-legal" element={<AvisoLegal />}/>
            <Route path="*" element={<Error/>}/>
        </Routes>
        {/*Footer*/}
        <Footer/>
        <AvisoCookies/>
    </HashRouter>
  )
}
