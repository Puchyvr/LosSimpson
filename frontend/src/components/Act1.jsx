import React from 'react'

function Act1({ Parámetro }) {
    return (
        <div>
            <div className="contenido-card">
                <h1>Donas</h1>
                <p>Ve sumando las donas de Homero</p>
                <button onClick={Parámetro}>Agregar</button>
            </div>
        </div>
    )
}

export default Act1