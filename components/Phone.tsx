/* A phone frame drawn in CSS around a screen drawn in CSS (components/Screens.tsx). */
export function Phone({
  children,
  label,
  className = "",
  reveal,
}: {
  children: React.ReactNode;
  label?: string;
  className?: string;
  reveal?: string;
}) {
  return (
    <div
      className={`phone ${className}`}
      data-reveal={reveal}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <div className="screen">{children}</div>
    </div>
  );
}
