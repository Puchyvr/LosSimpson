import React from 'react'

function Act4({ Suma, Resta }) {
    return (
        <div>
            <div className="contenido-card">
                <h1>Juego de puntos</h1>
                <p>Suma y resta puntos, y mira tu contador</p>
                <div className="botones">
                    <button onClick={Suma}>Sumar</button>
                    <button onClick={Resta}>Restar</button>
                </div>

            </div>
        </div>
    )
}

export default Act4