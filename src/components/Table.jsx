import React from 'react';

const Table = ({ columns, data }) => {
  return (
    <div className="rounded-2xl border border-gray-200 dark:border-neutral-900 bg-white/80 dark:bg-black/80 overflow-hidden app-gradient-border">
      {/* Desktop Table View */}
      <div className="hidden md:block overflow-x-auto">
        <table className="min-w-full text-xs">
          <thead>
            <tr className="bg-gray-50/80 dark:bg-neutral-950/80">
              {columns.map((column) => (
                <th
                  key={column.key}
                  className="px-4 py-2 text-left font-medium text-[11px] text-gray-500 dark:text-neutral-400 uppercase tracking-[0.12em]"
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-neutral-900">
            {data.map((row) => (
              <tr
                key={row.id}
                className="hover:bg-gray-100/40 dark:hover:bg-neutral-900/40 transition-colors"
              >
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className="px-4 py-2 text-[11px] text-gray-700 dark:text-neutral-200"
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

      {/* Mobile Card View */}
      <div className="md:hidden space-y-2 p-2">
        {data.map((row) => (
          <div
            key={row.id}
            className="rounded-xl border border-gray-200 dark:border-neutral-800 bg-gray-50/50 dark:bg-neutral-950/50 p-3 hover:bg-gray-100/50 dark:hover:bg-neutral-900/50 transition-colors"
          >
            {columns.map((column) => (
              <div key={column.key} className="flex justify-between items-center py-1">
                <span className="text-[10px] text-gray-500 dark:text-neutral-500 uppercase tracking-[0.12em]">
                  {column.label}
                </span>
                <span className="text-[11px] text-gray-700 dark:text-neutral-200">
                  {column.render
                    ? column.render(row[column.key], row)
                    : row[column.key]
                  }
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Table;