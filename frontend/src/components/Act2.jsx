import React from 'react'

function Act2({ Parámetro }) {
    return (
        <div>
            <div className="contenido-card">
                <h1>Homero o Bart</h1>
                <p>Ve cambiando de personaje</p>
                <button onClick={Parámetro}>Cambiar</button>
            </div>
        </div>
    )
}

export default Act2