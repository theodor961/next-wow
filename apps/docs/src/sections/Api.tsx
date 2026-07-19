import { CodeBlock } from "../components/CodeBlock";

const OPTIONS = [
  {
    name: "boxClass",
    type: "string",
    default: '"wow"',
    description: "Class that marks animatable elements",
  },
  {
    name: "animateClass",
    type: "string",
    default: '"animate__animated"',
    description: "Base class added when playing (makes the element visible)",
  },
  {
    name: "offset",
    type: "number",
    default: "0",
    description: "Extra rootMargin (px) on top/bottom of the viewport",
  },
  {
    name: "mobile",
    type: "boolean",
    default: "true",
    description: "If false, skip animations when UA matches /Mobi/",
  },
  {
    name: "live",
    type: "boolean",
    default: "true",
    description: "Observe elements added after mount (MutationObserver)",
  },
  {
    name: "callback",
    type: "(el: HTMLElement) => void",
    default: "null",
    description: "Called when an animation starts (safe to pass inline)",
  },
  {
    name: "scrollContainer",
    type: "HTMLElement | null",
    default: "null",
    description: "Custom scroll root; null = viewport",
  },
  {
    name: "once",
    type: "boolean",
    default: "true",
    description:
      "true = animate once then unobserve; false = reset when fully out of view and replay",
  },
  {
    name: "refreshTrigger",
    type: "string | number | null",
    default: "null",
    description:
      "Any changing value that rebuilds observers (e.g. pathname)",
  },
] as const;

export function Api() {
  return (
    <section className="section">
      <div className="section-intro wow fadeInUp">
        <h1>API</h1>
        <p className="lede">
          <code>useWOW(options)</code> — mount once near your app root. There is
          no <code>threshold</code> option; play threshold is fixed at 10%
          visible.
        </p>
      </div>

      <div className="content-block wow fadeInUp" data-wow-delay="80ms">
        <h2>Options</h2>
        <div className="table-wrap">
          <table className="api-table">
            <thead>
              <tr>
                <th>Option</th>
                <th>Type</th>
                <th>Default</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              {OPTIONS.map((opt) => (
                <tr key={opt.name}>
                  <td>
                    <code>{opt.name}</code>
                  </td>
                  <td>
                    <code>{opt.type}</code>
                  </td>
                  <td>
                    <code>{opt.default}</code>
                  </td>
                  <td>{opt.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="content-block wow fadeInUp" data-wow-delay="120ms">
        <h2>Data attributes</h2>
        <div className="table-wrap">
          <table className="api-table">
            <thead>
              <tr>
                <th>Attribute</th>
                <th>Example</th>
                <th>Effect</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <code>data-wow-delay</code>
                </td>
                <td>
                  <code>&quot;0.5s&quot;</code> / <code>&quot;200ms&quot;</code>
                </td>
                <td>Sets animation-delay</td>
              </tr>
              <tr>
                <td>
                  <code>data-wow-duration</code>
                </td>
                <td>
                  <code>&quot;1.5s&quot;</code> / <code>&quot;800ms&quot;</code>
                </td>
                <td>Sets animation-duration</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="content-block wow fadeInUp" data-wow-delay="160ms">
        <h2>Behavior notes</h2>
        <ul className="bullets">
          <li>
            <strong>once: true</strong> — plays when ≥10% visible, then
            unobserves.
          </li>
          <li>
            <strong>once: false</strong> — resets only when fully scrolled out
            of view; entrance transforms cannot cancel themselves mid-animation.
          </li>
          <li>
            <strong>live: true</strong> — newly added <code>.wow</code> nodes
            are observed automatically.
          </li>
          <li>
            <strong>refreshTrigger</strong> — pass{" "}
            <code>usePathname()</code> so observers rebuild after App Router
            navigations.
          </li>
        </ul>
        <CodeBlock
          code={`import { useWOW, type WowOptions, ANIMATIONS } from "next-wow"

// ANIMATIONS is a readonly list of supported Animate.css v4 names
useWOW({ once: false, offset: 50 })`}
        />
      </div>
    </section>
  );
}
