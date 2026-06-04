import { useState } from "react"
import './Information.css'

export default function Information() {
  const [count, setCount]= useState(1)
  return (
    <div className="information">
      <div className="listas">
        <div className="card-information">
          <h1 className="titulo">ASUS TUF Gaming F15</h1>
          <div className="img">Imagen</div>
          <div className="tarjeta-contador">
            <h1 className="contador">Agregar</h1>
              <button id="disminuir" onClick={() =>count>1 && setCount((count) => count-1)}>-</button>
                <h1>{count}</h1>
              <button id="aumentar" onClick={() => setCount((count) => count+1)}>+</button>
          </div>
        </div>
        <div className="card-information1">
          <h1>Nuevo Diseño</h1>
          <p>El chasis se ha rediseñado para 2023, ahora es un 4,5 % más pequeño que el diseño anterior. Las dos opciones de color tienen cada una el logotipo en una ubicación diferente: la edición Jaeger Gray presenta un gran diseño esculpido con láser y la edición Mecha Gray luce un logotipo en relieve en la tapa. Los indicadores de cuatro direcciones se pueden ver incluso con la tapa bajada, y el panel táctil presenta un logotipo TUF estilo mecha en la esquina.</p>
          <p>Hazte con un teclado optimizado para el gaming similar al de un ordenador de escritorio. La retroiluminación mini LED RGB uniforme te permite expresar tu estilo único para que puedas deslumbrar a todos, mientras que las teclas WASD resaltadas te ayudan a tener una referencia visual para usar los comandos de movimiento clave más rápidamente (algunos modelos cuentan con una estética nueva ahumada). La tecnología Overstroke hace que las teclas se activen más rápido en cada pulsación, lo que aumenta la capacidad de respuesta y el control. Las teclas de un TUF auténtico están diseñadas para resistir más de 20 millones de pulsaciones, así que la precisión y la fiabilidad a largo plazo están garantizadas.</p>
        </div>
      </div>
    </div>
  )
}
