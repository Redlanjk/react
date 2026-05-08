/**
 * Servicio de reportes para gestión universitaria
 * Implementa análisis exhaustivo (exhaustiveness checking) usando el tipo 'never'
 * Módulo 3: Garantiza escalabilidad arquitectónica
 */

import type { EstadoMatricula } from "./types";

/**
 * Genera un reporte descriptivo basado en el estado de matrícula.
 *
 * IMPORTANTE: Utiliza el patrón de análisis exhaustivo con 'never' en el bloque default.
 * Si en el futuro se añade un nuevo estado a la unión EstadoMatricula,
 * el compilador de TypeScript forzará un ERROR en tiempo de compilación,
 * obligando a actualizar esta función para manejar el nuevo caso.
 *
 * Esto garantiza que ningún estado se queda sin manejar inadvertidamente.
 *
 * @param estado - El estado actual de la matrícula
 * @returns Una cadena descriptiva del estado
 * @throws Error si el estado no es reconocido (nunca debería ocurrir en producción)
 */
export function generarReporte(estado: EstadoMatricula): string {
  switch (estado.tipo) {
    case "ACTIVA":
      return `Matrícula activa desde ${estado.inicioSemestre.toLocaleDateString("es-ES")}. 
Asignaturas inscritas: ${estado.asignaturas.length}. 
Detalle: ${estado.asignaturas.map((a) => a.nombre).join(", ") || "Sin asignaturas"}`;

    case "SUSPENDIDA":
      return `Matrícula suspendida desde ${estado.fechaSuspension.toLocaleDateString(
        "es-ES"
      )}. 
Motivo: ${estado.motivoSuspension}`;

    case "FINALIZADA":
      return `Matrícula finalizada el ${estado.fechaFinalizacion.toLocaleDateString(
        "es-ES"
      )}. 
Nota media: ${estado.notaMedia.toFixed(2)}/10`;

    /**
     * Bloque default con análisis exhaustivo.
     * Si se añade un nuevo estado a EstadoMatricula, TypeScript detectará
     * que 'estado.tipo' NO puede ser asignado a 'never', generando un error de compilación.
     */
    default:
      const comprobacionExhaustiva: never = estado;
      throw new Error(
        `Estado de matrícula no manejado: ${comprobacionExhaustiva}`
      );
  }
}
