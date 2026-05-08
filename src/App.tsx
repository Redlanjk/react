import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { DataTable } from "./DataTable";
import { ComponenteUniversitario } from "./ComponenteUniversitario";

type Usuario = {
  id: number;
  nombre: string;
  edad: number;
};

const data: Usuario[] = [
  { id: 1, nombre: "Juan", edad: 20 },
  { id: 2, nombre: "Ana", edad: 30 }
];

export default function App() {
  const [count, setCount] = useState(0)
  const [mostrarUniversidad, setMostrarUniversidad] = useState(false);

  return (
    <>
      {!mostrarUniversidad ? (
        <>
          <section id="center">
            <div className="hero">
              <img src={heroImg} className="base" width="170" height="179" alt="" />
              <img src={reactLogo} className="framework" alt="React logo" />
              <img src={viteLogo} className="vite" alt="Vite logo" />
            </div>
            <div>
              <h1>Get started</h1>
              <p>
                Edit <code>src/App.tsx</code> and save to test <code>HMR</code>
              </p>
            </div>
            <button
              className="counter"
              onClick={() => setCount((count) => count + 1)}
            >
              Count is {count}
            </button>
          </section>

          <div className="ticks"></div>

          <section id="next-steps">
            <div id="docs">
              <svg className="icon" role="presentation" aria-hidden="true">
                <use href="/icons.svg#documentation-icon"></use>
              </svg>
              <h2>Documentation</h2>
              <p>Your questions, answered</p>
              <ul>
                <li>
                  <a href="https://vite.dev/" target="_blank">
                    <img className="logo" src={viteLogo} alt="" />
                    Explore Vite
                  </a>
                </li>
                <li>
                  <a href="https://react.dev/" target="_blank">
                    <img className="button-icon" src={reactLogo} alt="" />
                    Learn more
                  </a>
                </li>
              </ul>
            </div>
            <div id="social">
              <svg className="icon" role="presentation" aria-hidden="true">
                <use href="/icons.svg#social-icon"></use>
              </svg>
              <h2>Connect with us</h2>
              <p>Join the Vite community</p>
              <ul>
                <li>
                  <a href="https://github.com/vitejs/vite" target="_blank">
                    <svg
                      className="button-icon"
                      role="presentation"
                      aria-hidden="true"
                    >
                      <use href="/icons.svg#github-icon"></use>
                    </svg>
                    GitHub
                  </a>
                </li>
                <li>
                  <a href="https://chat.vite.dev/" target="_blank">
                    <svg
                      className="button-icon"
                      role="presentation"
                      aria-hidden="true"
                    >
                      <use href="/icons.svg#discord-icon"></use>
                    </svg>
                    Discord
                  </a>
                </li>
                <li>
                  <a href="https://x.com/vite_js" target="_blank">
                    <svg
                      className="button-icon"
                      role="presentation"
                      aria-hidden="true"
                    >
                      <use href="/icons.svg#x-icon"></use>
                    </svg>
                    X.com
                  </a>
                </li>
              </ul>
            </div>
          </section>

          <div style={{ padding: "2rem", textAlign: "center" }}>
            <h2>Ejemplo: DataTable Genérico</h2>
            <p>Tabla de usuarios con búsqueda y edición usando Partial&lt;T&gt;</p>
            <DataTable
              data={data}
              columns={[
                { key: "id", label: "ID" },
                { key: "nombre", label: "Nombre" },
                {
                  key: "edad",
                  label: "Edad",
                  render: (value) => <b>{value} años</b>
                }
              ]}
            />
          </div>

          <div style={{ padding: "2rem", textAlign: "center", backgroundColor: "#f0f0f0" }}>
            <button onClick={() => setMostrarUniversidad(true)} style={{ padding: "1rem 2rem", fontSize: "1.2rem", cursor: "pointer" }}>
              Ver Ejemplo: Sistema Universitario (Módulo 3)
            </button>
          </div>
        </>
      ) : (
        <>
          <button onClick={() => setMostrarUniversidad(false)} style={{ margin: "1rem", padding: "0.5rem 1rem", cursor: "pointer" }}>
            Volver
          </button>
          <ComponenteUniversitario />
        </>
      )}
    </>
  )
}


