import { useState } from "react";

type Column<T, K extends keyof T = keyof T> = {
  key: K;
  label: string;
  render?: (value: T[K], row: T) => React.ReactNode;
};

type Props<T> = {
  data: T[];
  columns: Column<T>[];
};


export function DataTable<T extends { id: number }>({ data, columns }: Props<T>) {
  const [search, setSearch] = useState("");
  const [editando, setEditando] = useState<Partial<T>>({});

  const filtrados = data.filter(row =>
    Object.values(row).some(val =>
      String(val).toLowerCase().includes(search.toLowerCase())
    )
  );

  return (
    <div>
      <input
        placeholder="Buscar..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <table border={1}>
        <thead>
          <tr>
            {columns.map(col => (
              <th key={String(col.key)}>{col.label}</th>
            ))}
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {filtrados.map(row => (
            <tr key={row.id}>
              {columns.map(col => (
                <td key={String(col.key)}>
                  {col.render
                    ? col.render(row[col.key], row)
                    : String(row[col.key])}
                </td>
              ))}

              <td>
                <button onClick={() => setEditando(row)}>
                  Editar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <pre>{JSON.stringify(editando, null, 2)}</pre>
    </div>
  );
}