import { useMemo, useState } from "react";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";

function Table({
  columns,
  data,
  emptyMessage = "لا توجد بيانات",
  searchable = false,
  searchPlaceholder = "ابحث هنا...",
  pageSize = 5,
}) {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // Filter data based on search
  const filteredData = useMemo(() => {
    if (!search.trim()) return data;

    const query = search.toLowerCase();

    return data.filter((row) =>
      columns.some((column) => {
        const value = row[column.key];

        if (value === null || value === undefined) return false;

        return String(value).toLowerCase().includes(query);
      }),
    );
  }, [data, columns, search]);

  // Pagination calculations
  const totalPages = Math.ceil(filteredData.length / pageSize);

  const startIndex = (currentPage - 1) * pageSize;

  const currentData = filteredData.slice(startIndex, startIndex + pageSize);

  // Reset page when search changes
  function handleSearchChange(e) {
    setSearch(e.target.value);
    setCurrentPage(1);
  }

  return (
    <div className="w-full space-y-4">
      {/* Search */}
      {searchable && (
        <div className="relative max-w-sm">
          <Search
            size={18}
            className="absolute inset-s-3 top-1/2 -translate-y-1/2 text-text-muted"
          />

          <input
            type="text"
            placeholder={searchPlaceholder}
            value={search}
            onChange={handleSearchChange}
            className="w-full rounded-lg border border-border bg-surface py-3 ps-10 pe-4 text-text-primary outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>
      )}

      {/* Table */}
      <div className="w-full overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-150 border-collapse text-right">
          <thead className="bg-surface-secondary">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className="whitespace-nowrap px-5 py-4 text-sm font-semibold text-text-secondary"
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-border bg-surface">
            {currentData.length > 0 ? (
              currentData.map((row, rowIndex) => (
                <tr
                  key={row.id ?? startIndex + rowIndex}
                  className="transition-colors hover:bg-surface-secondary"
                >
                  {columns.map((column) => (
                    <td
                      key={column.key}
                      className="whitespace-nowrap px-5 py-4 text-sm text-text-primary"
                    >
                      {column.render ? column.render(row) : row[column.key]}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-5 py-10 text-center text-sm text-text-secondary"
                >
                  {emptyMessage}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm text-text-secondary">
            الصفحة {currentPage} من {totalPages}
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((page) => page - 1)}
              className="rounded-lg border border-border bg-surface p-2 text-text-primary transition-colors hover:bg-surface-secondary disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="الصفحة السابقة"
            >
              <ChevronRight size={18} />
            </button>

            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((page) => page + 1)}
              className="rounded-lg border border-border bg-surface p-2 text-text-primary transition-colors hover:bg-surface-secondary disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="الصفحة التالية"
            >
              <ChevronLeft size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Table;
