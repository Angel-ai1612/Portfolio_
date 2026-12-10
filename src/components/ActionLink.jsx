export function ActionLink({ children, href, icon: Icon, variant = "primary" }) {
  const external = href.startsWith("https://");

  return (
    <a
      className={`action-link action-link--${variant}`}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
    >
      {Icon && <Icon aria-hidden="true" />}
      {children}
    </a>
  );
}
