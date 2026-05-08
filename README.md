# Módulo 3: TypeScript + React + Vite

Demostración completa de integración de TypeScript en un ecosistema moderno con React y Vite, implementando patrones arquitectónicos avanzados que reducen significativamente la carga de errores en tiempo de ejecución.

## Lo que el ejercicio pide

1. **Uniones discriminadas (Tagged Unions):** Modelar estados complejos con seguridad de tipos.
2. **Análisis exhaustivo con `never`:** Garantizar que todos los casos de un estado se manejan.
3. **Genéricos `<T>` para componentes reutilizables:** Crear componentes que funcionen con cualquier tipo de dato.
4. **Tipos de utilidad (`Partial<T>`, `Omit<T, K>`):** Optimizar patrones comunes como edición y privacidad de datos.
5. **`readonly` para inmutabilidad:** Prevenir mutaciones accidentales de datos críticos.
6. **Integración con React hooks:** `useState`, `useEffect` con tipado completo.
7. **Utilidades de fechas con `date-fns`:** Manejo seguro de fechas en componentes.

## Lo que tenemos hecho

### Estructura del proyecto

```
src/
├── domain/
│   ├── types/
│   │   └── index.ts          # Tipos: Estudiante, Asignatura, EstadoMatricula
│   └── reportes.ts           # Función generarReporte con análisis exhaustivo
├── App.tsx                   # Componente principal con toggle para demo
├── ComponenteUniversitario.tsx # Demostración: sistema universitario con estados
├── DataTable.tsx             # Componente genérico <T> reutilizable
├── date-utils.ts             # Utilidades con date-fns
└── main.tsx
```

### Implementaciones clave

#### 1. Unión discriminada `EstadoMatricula`
- **Problema resuelto:** Acceso seguro a propiedades específicas de cada estado.
- **Implementado en:** `src/domain/types/index.ts`
- **Estados:** `ACTIVA`, `SUSPENDIDA`, `FINALIZADA` (unión discriminada por campo `tipo`).

#### 2. DataTable genérico `<T>`
- **Problema resuelto:** Eliminar duplicación de código para diferentes tablas.
- **Implementado en:** `src/DataTable.tsx`
- **Características:** Búsqueda, edición con `Partial<T>`, renderizado personalizable.

#### 3. Análisis exhaustivo en `generarReporte()`
- **Problema resuelto:** Garantizar que nuevos estados se manejen en el futuro.
- **Implementado en:** `src/domain/reportes.ts`
- **Técnica:** `never` en `default` del switch obliga a actualizar si se añaden estados.

#### 4. Componente de demo `ComponenteUniversitario`
- **Demuestra:** Estados universitarios con edición de datos usando DataTable.
- **Implementado en:** `src/ComponenteUniversitario.tsx`
- **Datos simulados:** Estudiantes y asignaturas con estados de matrícula.

#### 5. Manejo de fechas con `date-fns`
- **Implementado en:** `src/date-utils.ts`
- **Funciones:** Parsing, comparación y formateo de fechas con tipos seguros.

## Cómo usar

```bash
# Instalar dependencias
npm install

# Desarrollo con HMR
npm run dev

# Compilar (verificar tipos)
npm run build

# Vista previa de build
npm run preview
```

## Configuración de TypeScript

- `strict: true` activado (modo estricto)
- `verbatimModuleSyntax: true` para imports de tipos correctos
- `noUncheckedIndexedAccess: true` para seguridad en accesos a arrays/objetos
- `resolveJsonModule: true` para importar JSON

## Documentación detallada

Consulta [docs/arquitectura-final.md](docs/arquitectura-final.md) para explicación profunda de cada patrón implementado.
