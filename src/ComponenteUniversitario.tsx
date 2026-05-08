/**
 * Componente que demuestra el uso de tipos del modelo universitario
 * Integración completa de:
 * - Tipos de dominio (Estudiante, Asignatura, EstadoMatricula)
 * - Función generarReporte con análisis exhaustivo
 * - DataTable genérico
 */

import type { Estudiante, Asignatura, EstadoMatricula } from "./domain/types";
import { generarReporte } from "./domain/reportes";
import { DataTable } from "./DataTable";
import { diasEntre } from "./date-utils";

/**
 * Datos de ejemplo: Asignaturas
 */
const asignaturas: Asignatura[] = [
  {
    id: "ASG-001",
    nombre: "Programación Avanzada",
    codigo: "CS-301",
    creditos: 6,
    profesor: "Dr. García",
  },
  {
    id: "ASG-002",
    nombre: "Bases de Datos",
    codigo: "CS-302",
    creditos: 4,
    profesor: "Dra. López",
  },
  {
    id: "ASG-003",
    nombre: "Ingeniería de Software",
    codigo: "CS-303",
    creditos: 5,
    profesor: "Prof. Martínez",
  },
];

/**
 * Datos de ejemplo: Estudiantes
 */
const estudiantes: Estudiante[] = [
  {
    id: "EST-001",
    nombreCompleto: "Ana García Rodríguez",
    email: "ana.garcia@universidad.edu",
    matricula: "2024-EST-001",
    fechaUltimoAcceso: new Date("2026-05-06"),
  },
  {
    id: "EST-002",
    nombreCompleto: "Juan Pérez López",
    email: "juan.perez@universidad.edu",
    matricula: "2024-EST-002",
    fechaUltimoAcceso: new Date("2026-05-05"),
  },
  {
    id: "EST-003",
    nombreCompleto: "María Fernández Díaz",
    email: "maria.fernandez@universidad.edu",
    matricula: "2024-EST-003",
    fechaUltimoAcceso: new Date("2026-05-03"),
  },
];

/**
 * Ejemplos de estados de matrícula
 * Demuestra la Unión Discriminada con sus 3 variantes
 */
const estadosMatricula: EstadoMatricula[] = [
  {
    tipo: "ACTIVA",
    asignaturas: asignaturas.slice(0, 2),
    inicioSemestre: new Date("2026-02-01"),
  },
  {
    tipo: "SUSPENDIDA",
    motivoSuspension: "Falta de documentación",
    fechaSuspension: new Date("2026-04-15"),
  },
  {
    tipo: "FINALIZADA",
    notaMedia: 8.5,
    fechaFinalizacion: new Date("2025-12-20"),
  },
];

export function ComponenteUniversitario() {
  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Sistema de Gestión Universitaria</h1>
      <p>Demostración de tipos de utilidad, uniones discriminadas y análisis exhaustivo</p>

      {/* ========== SECCIÓN 1: REPORTES CON ANÁLISIS EXHAUSTIVO ========== */}
      <section style={{ marginBottom: "2rem", border: "1px solid #ccc", padding: "1rem" }}>
        <h2>Reportes de Matrícula</h2>
        <p>
          <em>
            Utiliza el patrón de análisis exhaustivo con <code>never</code>
          </em>
        </p>
        {estadosMatricula.map((estado, i) => (
          <div key={i} style={{ marginBottom: "1rem", padding: "1rem", backgroundColor: "#f9f9f9", borderRadius: "4px" }}>
            <h4>Estado {i + 1}: {estado.tipo}</h4>
            <p style={{ whiteSpace: "pre-wrap" }}>{generarReporte(estado)}</p>
          </div>
        ))}
      </section>

      {/* ========== SECCIÓN 2: TABLA DE ESTUDIANTES (DATATBLE GENÉRICO) ========== */}
      <section style={{ marginBottom: "2rem", border: "1px solid #ccc", padding: "1rem" }}>
        <h2>Tabla de Estudiantes</h2>
        <p>
          <em>
            DataTable&lt;T&gt; genérico con edición usando Partial&lt;T&gt;
          </em>
        </p>
        <DataTable<Estudiante>
          data={estudiantes}
          columns={[
            { key: "id", label: "ID Estudiante" },
            { key: "nombreCompleto", label: "Nombre Completo" },
            { key: "email", label: "Email" },
            { key: "matricula", label: "Matrícula" },
            {
              key: "fechaUltimoAcceso",
              label: "Último Acceso",
              render: (value) => {
                const fecha =
                  value instanceof Date
                    ? value
                    : value
                    ? new Date(value)
                    : null;

                return fecha ? (
                  <span>
                    {fecha.toLocaleDateString("es-ES")} (
                    {diasEntre(fecha, new Date())} días atrás)
                  </span>
                ) : (
                  "Nunca"
                );
              },
            },
          ]}
          onSave={(estudiante) => {
            console.log("Estudiante actualizado:", estudiante);
          }}
        />
      </section>

      {/* ========== SECCIÓN 3: TABLA DE ASIGNATURAS ========== */}
      <section style={{ marginBottom: "2rem", border: "1px solid #ccc", padding: "1rem" }}>
        <h2>Tabla de Asignaturas</h2>
        <p>
          <em>Otro ejemplo de DataTable&lt;T&gt; con diferentes tipos</em>
        </p>
        <DataTable<Asignatura>
          data={asignaturas}
          columns={[
            { key: "id", label: "ID" },
            { key: "nombre", label: "Nombre de Asignatura" },
            { key: "codigo", label: "Código" },
            {
              key: "creditos",
              label: "Créditos",
              render: (value) => <strong>{value}</strong>,
            },
            { key: "profesor", label: "Profesor/a" },
          ]}
        />
      </section>

      {/* ========== SECCIÓN 4: EXPLICACIÓN ARQUITECTÓNICA ========== */}
      <section style={{ border: "1px solid #2196F3", padding: "1rem", backgroundColor: "#E3F2FD", borderRadius: "4px" }}>
        <h2>Conceptos TypeScript Aplicados</h2>
        <ul>
          <li>
            <strong>Unión Discriminada:</strong> EstadoMatricula utiliza una propiedad
            'tipo' para garantizar que TypeScript siempre sabe qué estado es.
          </li>
          <li>
            <strong>Análisis Exhaustivo:</strong> La función generarReporte() usa el
            tipo 'never' en el default, forzando error de compilación si se añade un
            nuevo estado sin actualizar la función.
          </li>
          <li>
            <strong>Genéricos &lt;T&gt;:</strong> El DataTable es completamente
            reutilizable para cualquier tipo que tenga un campo 'id'.
          </li>
          <li>
            <strong>Tipos de Utilidad:</strong> Partial&lt;T&gt; permite edición
            parcial sin completar todos los campos. Omit&lt;T, K&gt; crea vistas
            personalizadas de los datos.
          </li>
          <li>
            <strong>Readonly:</strong> Los IDs en interfaces Asignatura y Estudiante
            son readonly, previniendo mutaciones accidentales.
          </li>
        </ul>
      </section>
    </div>
  );
}
