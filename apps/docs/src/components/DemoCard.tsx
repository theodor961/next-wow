type DemoCardProps = {
  name: string;
};

function replay(el: HTMLElement, name: string) {
  const prefixed = `animate__${name}`;
  el.classList.remove("animate__animated", prefixed, name);
  // Force reflow so the browser restarts the keyframes
  void el.offsetWidth;
  el.classList.add("animate__animated", prefixed, name);
}

export function DemoCard({ name }: DemoCardProps) {
  return (
    <button
      type="button"
      className={`demo-card wow ${name}`}
      title={`Click to replay ${name}`}
      aria-label={`Replay ${name} animation`}
      onClick={(e) => replay(e.currentTarget, name)}
    >
      <span className="demo-card-name">{name}</span>
    </button>
  );
}
