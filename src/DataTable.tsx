import { useState } from "react";

/**
 * Columna de tabla genérica
 * @template T - El tipo de dato de cada fila
 * @template K - Una clave que debe existir en T
 */
type Column<T, K extends keyof T = keyof T> = {
  key: K;
  label: string;
  render?: (value: T[K], row: T) => React.ReactNode;
};

/**
 * Props del componente DataTable
 * @template T - El tipo de dato de cada fila (debe tener un campo 'id' de tipo string o number)
 */
type Props<T> = {
  data: T[];
  columns: Column<T>[];
  onSave?: (item: T) => void; // Callback opcional para guardar cambios
};

/**
 * Componente DataTable genérico reutilizable
 *
 * Características:
 * - Tipado genérico <T> que garantiza consistencia entre datos y columnas
 * - Búsqueda en tiempo real
 * - Edición de filas con estado temporal usando Partial<T>
 * - Renders personalizados por columna
 *
 * Ejemplo de uso:
 * ```
 * const columns = [
 *   { key: "id", label: "ID" },
 *   { key: "nombre", label: "Nombre", render: (v) => <strong>{v}</strong> }
 * ];
 * <DataTable<Usuario> data={usuarios} columns={columns} onSave={guardar} />
 * ```
 */
export function DataTable<T extends { id: string | number }>({
  data,
  columns,
  onSave,
}: Props<T>) {
  const [search, setSearch] = useState("");
  /**
   * Estado de edición usando Partial<T>.
   * Permite que el usuario edite solo algunas propiedades sin completar todas.
   * Tipo de utilidad clave en operaciones PATCH/parciales.
   */
  const [editando, setEditando] = useState<Partial<T> | null>(null);
  const [indiceEditando, setIndiceEditando] = useState<number | null>(null);

  const filtrados = data.filter((row) =>
    Object.values(row).some((val) =>
      String(val).toLowerCase().includes(search.toLowerCase())
    )
  );

  const handleGuardar = () => {
    if (editando && indiceEditando !== null && onSave) {
      const itemActualizado = { ...filtrados[indiceEditando], ...editando };
      onSave(itemActualizado);
      setEditando(null);
      setIndiceEditando(null);
    }
  };

  const handleCancelar = () => {
    setEditando(null);
    setIndiceEditando(null);
  };

  return (
    <div style={{ padding: "1rem" }}>
      <input
        placeholder="Buscar..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: "1rem", padding: "0.5rem", width: "100%" }}
      />

      <table border={1} cellPadding={8} style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ backgroundColor: "#f0f0f0" }}>
            {columns.map((col) => (
              <th key={String(col.key)} style={{ textAlign: "left" }}>
                {col.label}
              </th>
            ))}
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {filtrados.map((row, indice) => (
            <tr key={row.id}>
              {columns.map((col) => (
                <td key={String(col.key)}>
                  {editando && indiceEditando === indice ? (
                    <input
                      type="text"
                      value={String(editando[col.key] ?? row[col.key] ?? "")}
                      onChange={(e) =>
                        setEditando({
                          ...editando,
                          [col.key]: e.target.value,
                        })
                      }
                      style={{ width: "100%", padding: "0.25rem" }}
                    />
                  ) : col.render ? (
                    col.render(row[col.key], row)
                  ) : (
                    String(row[col.key])
                  )}
                </td>
              ))}

              <td>
                {editando && indiceEditando === indice ? (
                  <>
                    <button onClick={handleGuardar} style={{ marginRight: "0.5rem" }}>
                      Guardar
                    </button>
                    <button onClick={handleCancelar}>Cancelar</button>
                  </>
                ) : (
                  <button
                    onClick={() => {
                      setEditando({ ...row });
                      setIndiceEditando(indice);
                    }}
                  >
                    Editar
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}