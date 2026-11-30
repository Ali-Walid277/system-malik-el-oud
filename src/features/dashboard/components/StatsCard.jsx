function StatsCard({ title, value, icon: Icon }) {
  return (
    <div className="rounded-xl border border-border bg-surface p-5 shadow-card">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-text-secondary">{title}</p>

        {Icon && <Icon size={22} className="text-primary" />}
      </div>
      {value !== undefined && (
        <p className="mt-4 text-2xl font-bold text-text-primary">{value}</p>
      )}{" "}
    </div>
  );
}

export default StatsCard;
