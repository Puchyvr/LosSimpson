import React, { use, useState } from 'react'
import './Layouts.css'
import Logo from '../assets/Header/logo.png'
import Banner from '../assets/Banner/img1.png'
import Act1 from './Act1'
import Act2 from './Act2'
import Act3 from './Act3'
import Act4 from './Act4'

function Layouts() {
    //Función para el contador de donas
    const [Donas, setDonas] = useState(0)
    function mostrarDonas() {
        setDonas(Donas + 2);
    }
    //Función para Homero y Bart
    const [Personaje, setPersonaje] = useState("Homero")
    function cambiarPersonaje() {
        if (Personaje === "Bart") {
            setPersonaje("Homero");
        } else {
            setPersonaje("Bart");
        }
    }
    //Función para sumar cervezas
    const [Cervezas, setCervezas] = useState(0)
    function sumarCervezas() {
        setCervezas(Cervezas + 1);
    }
    //Funciones para puntos
    const[Puntos, setPuntos] = useState(0)
    function sumarPuntos() {
        setPuntos(Puntos + 10);
    }
    function restarPuntos() {
        setPuntos(Puntos - 5);
    }
    return (
        <div>
            <header>
                <img src={Logo} alt="Logo de la página" />
                <nav>
                    <a href="">Lalala</a>
                    <a href="">Lelele</a>
                    <a href="">Lilili</a>
                    <a href="">Lololo</a>
                    <a href="">Lululu</a>
                </nav>
            </header>
            <main>
                <div className="banner">
                    <div className="banner-contenido">
                        <div className="banner-img">
                            <img src={Banner} alt="Imagen" />
                        </div>
                        <div className="banner-texto">
                            <h1>Bienvenido!</h1>
                            <p>Hola, podes interactuar con las actividades abajo :D</p>
                        </div>
                    </div>
                </div>
                <div className="contenedor-cards">
                    <div className="card">
                        < Act1 Parámetro={mostrarDonas} />
                        <h2>🍩Contador:{Donas}</h2>
                    </div>
                    <div className="card">
                        <Act2 Parámetro={cambiarPersonaje} />
                        <h2>❓El personaje es:{Personaje}</h2>
                    </div>
                    <div className="card">
                        <Act3 Parámetro={sumarCervezas} />
                        <h2>🍻Cervezas:{Cervezas >= 20 ? alert('*Eructo* Ya son suficientes cervezas Homero') : Cervezas}</h2>
                    </div>
                    <div className="card">
                        <Act4 Suma={sumarPuntos} Resta={restarPuntos}/>
                        <h2>💯Puntaje:{Puntos}</h2>
                    </div>
                </div>
            </main>
        </div>
    )
}

export default Layouts