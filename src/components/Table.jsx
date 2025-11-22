import React from 'react';

const Table = ({ columns, data, page = 1, perPage = 10 }) => {
  // Add serial number column at the beginning
  const tableColumns = [
    {
      key: 'serial',
      label: '#',
      render: (value, row, index) => {
        const globalIndex = (page - 1) * perPage + index + 1;
        return (
          <span className="text-sm text-gray-500 dark:text-neutral-400 font-normal">
            {globalIndex.toString().padStart(2, '0')}
          </span>
        );
      }
    },
    ...columns
  ];

  return (
    <div className="rounded-2xl border border-gray-200 dark:border-neutral-900 bg-white/80 dark:bg-black/80 overflow-hidden app-gradient-border">
      {/* Desktop Table View */}
      <div className="hidden md:block overflow-x-auto max-h-96 overflow-y-auto">
        <table className="min-w-full text-sm">
          <thead className="sticky top-0 bg-gray-100 dark:bg-neutral-900 backdrop-blur-sm">
            <tr>
              {tableColumns.map((column) => (
                <th
                  key={column.key}
                  className="px-4 py-4 text-left text-sm text-black dark:text-white uppercase tracking-[0.1em] font-semibold"
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-neutral-900">
            {data.map((row, rowIndex) => (
              <tr
                key={row.member_id || row.id || rowIndex}
                className="hover:bg-gray-100/40 dark:hover:bg-neutral-900/40 transition-colors"
              >
                {tableColumns.map((column) => (
                  <td
                    key={column.key}
                    className="px-4 py-4 text-sm text-gray-900 dark:text-neutral-100"
                  >
                    {column.render
                      ? column.render(row[column.key], row, rowIndex)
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
      <div className="md:hidden space-y-3 p-2 max-h-96 overflow-y-auto">
        {data.map((row, rowIndex) => (
          <div
            key={row.member_id || row.id || rowIndex}
            className="rounded-xl border border-gray-200 dark:border-neutral-800 bg-gray-50/50 dark:bg-neutral-950/50 p-4 hover:bg-gray-100/50 dark:hover:bg-neutral-900/50 transition-colors"
          >
            <div className="flex justify-between items-center py-2 mb-2 border-b border-gray-200 dark:border-neutral-700">
              <span className="text-sm text-gray-500 dark:text-neutral-400 font-normal">
                #{(rowIndex + 1).toString().padStart(2, '0')}
              </span>
            </div>
            {columns.map((column) => (
              <div key={column.key} className="flex justify-between items-center py-2">
                <span className="text-sm text-gray-600 dark:text-neutral-400 uppercase tracking-[0.1em]">
                  {column.label}
                </span>
                <span className="text-sm text-gray-900 dark:text-neutral-100">
                  {column.render
                    ? column.render(row[column.key], row, rowIndex)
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