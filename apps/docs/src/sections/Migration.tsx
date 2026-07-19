import { CodeBlock } from "../components/CodeBlock";

export function Migration() {
  return (
    <section className="section">
      <div className="section-intro wow fadeInUp">
        <h1>Migration from WOW.js</h1>
        <p className="lede">
          Existing markup usually works unchanged. Swap the initializer for the
          hook.
        </p>
      </div>

      <div className="content-block wow fadeInUp" data-wow-delay="80ms">
        <h2>Markup</h2>
        <CodeBlock
          language="html"
          code={`<div class="wow fadeInLeftBig" data-wow-delay="400ms">…</div>`}
        />
      </div>

      <div className="content-block wow fadeInUp" data-wow-delay="120ms">
        <h2>Before / after</h2>
        <CodeBlock
          code={`// WOW.js
new WOW({ boxClass: "wow", offset: 100, mobile: true }).init()

// useWOW
useWOW({ boxClass: "wow", offset: 100, mobile: true })`}
        />
        <p className="note">
          The hook normalizes bare animation names to{" "}
          <code>animate__*</code> for Animate.css v4.
        </p>
      </div>
    </section>
  );
}
