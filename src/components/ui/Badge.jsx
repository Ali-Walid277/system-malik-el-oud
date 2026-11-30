const variants = {
  success: "bg-success/10 text-success",

  danger: "bg-danger/10 text-danger",

  warning: "bg-warning/10 text-warning",

  info: "bg-info/10 text-info",

  neutral: "bg-surface-secondary text-text-secondary",

  primary: "bg-primary/10 text-primary",
};

function Badge({ children, variant = "neutral", className = "" }) {
  return (
    <span
      className={`
        inline-flex items-center gap-1.5
        rounded-full px-3 py-1
        text-xs font-semibold
        ${variants[variant] || variants.neutral}
        ${className}
      `}
    >
      {children}
    </span>
  );
}

export default Badge;
