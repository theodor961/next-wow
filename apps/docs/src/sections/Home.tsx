import { CodeBlock } from "../components/CodeBlock";

type HomeProps = {
  onOpenDemos: () => void;
};

export function Home({ onOpenDemos }: HomeProps) {
  return (
    <section className="section">
      <div className="hero wow fadeInUp">
        <p className="eyebrow">React · Next.js · Animate.css v4</p>
        <h1>next-wow</h1>
        <p className="lede">
          Scroll-triggered animations with a single hook. WOW.js reborn on
          IntersectionObserver — SSR-safe, TypeScript-native, tiny.
        </p>
        <div className="cta-row">
          <button type="button" className="btn primary" onClick={onOpenDemos}>
            View demos
          </button>
          <a
            className="btn ghost"
            href="https://www.npmjs.com/package/next-wow"
            target="_blank"
            rel="noreferrer"
          >
            npm
          </a>
        </div>
      </div>

      <div className="content-block wow fadeInUp" data-wow-delay="100ms">
        <h2>Install</h2>
        <CodeBlock language="bash" code="npm i next-wow" />
        <p className="note">
          <code>animate.css</code> is bundled as a dependency — import{" "}
          <code>next-wow/styles.css</code> and you are done.
        </p>
      </div>

      <div className="content-block wow fadeInUp" data-wow-delay="150ms">
        <h2>Quick start (Next.js App Router)</h2>
        <CodeBlock
          code={`"use client"

import { useWOW } from "next-wow"
import "next-wow/styles.css"
import { usePathname } from "next/navigation"

export function AnimationProvider() {
  const pathname = usePathname()

  useWOW({
    refreshTrigger: pathname,
    once: false,
  })

  return null
}`}
        />
      </div>

      <div className="content-block wow fadeInUp" data-wow-delay="200ms">
        <h2>Markup</h2>
        <CodeBlock
          code={`<div className="wow fadeInUp" data-wow-delay="0.3s">
  Hello
</div>

{/* Prefixed Animate.css v4 names also work */}
<div className="wow animate__bounceIn">World</div>`}
        />
      </div>

      <div className="content-block wow fadeInUp" data-wow-delay="250ms">
        <h2>Plain React</h2>
        <CodeBlock
          code={`import { useWOW } from "next-wow"
import "next-wow/styles.css"

function App() {
  useWOW({ once: true })

  return (
    <main>
      <h1 className="wow fadeInDown">Welcome</h1>
    </main>
  )
}`}
        />
      </div>
    </section>
  );
}
