import React from 'react';

const Table = ({ columns, data }) => {
  return (
    <div className="rounded-2xl border border-neutral-900 bg-black/80 overflow-hidden app-gradient-border">
      <div className="overflow-x-auto">
        <table className="min-w-full text-xs">
          <thead>
            <tr className="bg-neutral-950/80">
              {columns.map((column) => (
                <th
                  key={column.key}
                  className="px-4 py-2 text-left font-medium text-[11px] text-neutral-400 uppercase tracking-[0.12em]"
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-900">
            {data.map((row) => (
              <tr
                key={row.id}
                className="hover:bg-neutral-900/40 transition-colors"
              >
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className="px-4 py-2 text-[11px] text-neutral-200"
                  >
                    {column.render
                      ? column.render(row[column.key], row)
                      : row[column.key]
                    }
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Table;