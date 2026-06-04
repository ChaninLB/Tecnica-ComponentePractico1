import './Abaut.css'

export default function Abaut() {
  return (
    <abaut className="hero">
      <h1>¿Qué es un Componente en React?</h1>
        <p className="p">En React, un componente es un bloque de código independiente, modular y reutilizable que define la apariencia (HTML/CSS) y el comportamiento (JavaScript) de una parte específica de la interfaz de usuario (UI).</p>
        <p className="p">Básicamente, en lugar de escribir toda la página web en un solo archivo gigante de HTML, React te permite "partir" la página en pedazos más pequeños y manejables. En tu proyecto, cada una de las secciones requeridas (Navbar, Hero, Card, Footer) será un componente individual.</p>
      <h1 className="h1">¿Cómo funciona un Componente?</h1>
        <p className='p'>En las versiones modernas de React, los componentes se escriben como funciones de JavaScript que retornan código JSX (una sintaxis especial que mezcla JavaScript con HTML).</p>
      <h1 className='h1'>¿Cómo React reutiliza los Componentes?</h1>
        <p className='p'>La reutilización es la mayor ventaja de React. Una vez que diseñas y programas un componente (como la estructura de una Card), puedes invocarlo tantas veces como quieras en diferentes partes de tu aplicación, pasándole datos distintos a través de sus props. Por ejemplo, si tu landing page necesita mostrar 3 servicios o características diferentes, no duplicas el código HTML tres veces. Simplemente llamas al componente Card tres veces cambiando su contenido:</p>
      <h1 className='h1'>¿Cómo se estructura una aplicación en React?</h1>
        <p className='p'>Una aplicación en React se estructura como un árbol de componentes. Existe un componente raíz (usualmente llamado App), del cual se desprenden todos los demás componentes en forma de cascada (padres e hijos).</p>
    </abaut>
  )
}
