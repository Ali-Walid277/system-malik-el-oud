function SalesChart({ title, children }) {
  return (
    <div className="rounded-xl border border-border bg-surface p-5 shadow-card">
      <h2 className="mb-5 text-lg font-semibold text-text-primary">{title}</h2>

      <div className="min-h-75">{children}</div>
    </div>
  );
}

export default SalesChart;
