export function ActionLink({ children, href, icon: Icon, variant = "primary", label }) {
  const external = href.startsWith("https://");

  return (
    <a
      className={`action-link action-link--${variant}`}
      href={href}
      aria-label={label}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
    >
      {Icon && <Icon aria-hidden="true" />}
      {children}
    </a>
  );
}
