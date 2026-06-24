export function LiquidDivider({ variant = "cyan" }) {
  return (
    <div className={`liquid-divider divider-${variant}`} aria-hidden="true">
      <span />
      <span />
      <span />
    </div>
  );
}
