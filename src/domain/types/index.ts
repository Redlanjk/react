/**
 * Tipos de dominio para el sistema de gestión universitario
 * Módulo 3: Ecosistema moderno con React y TypeScript
 */

// ========== ENTIDADES BASE ==========

interface Asignatura {
  readonly id: string;
  nombre: string;
  codigo: string;
  creditos: number;
  profesor: string;
}

interface Estudiante {
  readonly id: string;
  nombreCompleto: string;
  email: string;
  matricula: string;
  fechaUltimoAcceso?: Date;
}

// ========== UNIÓN DISCRIMINADA: EstadoMatricula ==========
/**
 * Patrón de Unión Discriminada (Tagged Union).
 * Garantiza que solo existan estados válidos y permite análisis exhaustivo.
 * Cada estado tiene una propiedad 'tipo' única que actúa como discriminante.
 */

interface MatriculaActiva {
  tipo: "ACTIVA";
  asignaturas: Asignatura[];
  inicioSemestre: Date;
}

interface MatriculaSuspendida {
  tipo: "SUSPENDIDA";
  motivoSuspension: string;
  fechaSuspension: Date;
}

interface MatriculaFinalizada {
  tipo: "FINALIZADA";
  notaMedia: number;
  fechaFinalizacion: Date;
}

/**
 * Union type que agrupa todos los estados posibles de matrícula.
 * Usando esta unión discriminada, TypeScript puede estrechar el tipo
 * de forma 100% segura sin necesidad de aserciones.
 */
export type EstadoMatricula = MatriculaActiva | MatriculaSuspendida | MatriculaFinalizada;

// ========== TIPOS DE UTILIDAD ==========

/**
 * DTO para actualización parcial de Estudiante.
 * Útil para operaciones PATCH donde no todos los campos son requeridos.
 */
export type ActualizacionEstudiante = Partial<Omit<Estudiante, "id">>;

/**
 * Respuesta API genérica reutilizable.
 */
export interface RespuestaAPI<T> {
  codigoEstado: number;
  exito: boolean;
  datos: T;
  errores?: string[];
}

// ========== EXPORTACIONES ==========

export type { Estudiante, Asignatura, MatriculaActiva, MatriculaSuspendida, MatriculaFinalizada };
