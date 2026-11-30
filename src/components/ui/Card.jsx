function Card({
  children,
  title,
  description,
  action,
  className = "",
  contentClassName = "",
}) {
  return (
    <section
      className={`
        rounded-xl border border-border
        bg-surface shadow-card
        transition-colors duration-200
        ${className}
      `}
    >
      {(title || description || action) && (
        <div className="flex items-start justify-between gap-4 border-b border-border p-5">
          <div>
            {title && (
              <h2 className="text-lg font-semibold text-text-primary">
                {title}
              </h2>
            )}

            {description && (
              <p className="mt-1 text-sm text-text-secondary">{description}</p>
            )}
          </div>

          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}

      <div className={`p-5 ${contentClassName}`}>{children}</div>
    </section>
  );
}

export default Card;
