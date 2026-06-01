export const Table = ({ columns, rows, renderActions }) => (
  <div className="overflow-hidden rounded-lg border border-slate-800">
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-slate-800">
        <thead className="bg-slate-900/80">
          <tr>
            {columns.map((column) => (
              <th key={column.key} className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-400">
                {column.label}
              </th>
            ))}
            {renderActions && <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-slate-400">Acciones</th>}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800 bg-slate-950/60">
          {rows.map((row) => (
            <tr key={row.id} className="hover:bg-slate-900/60">
              {columns.map((column) => (
                <td key={column.key} className="px-4 py-3 text-sm text-slate-200">
                  {column.render ? column.render(row) : row[column.key]}
                </td>
              ))}
              {renderActions && <td className="px-4 py-3 text-right">{renderActions(row)}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);
