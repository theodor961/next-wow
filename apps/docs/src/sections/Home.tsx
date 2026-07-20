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
            href="https://github.com/theodor961/next-wow"
            target="_blank"
            rel="noreferrer"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" width="16" height="16">
              <path
                fill="currentColor"
                d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.045-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.66 1.23 1.725 1.23 3.045 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"
              />
            </svg>
            GitHub
          </a>
          <a
            className="btn ghost"
            href="https://www.npmjs.com/package/next-wow"
            target="_blank"
            rel="noreferrer"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" width="16" height="16">
              <path
                fill="currentColor"
                d="M1.763 0C.786 0 0 .786 0 1.763v20.474C0 23.214.786 24 1.763 24h20.474c.977 0 1.763-.786 1.763-1.763V1.763C24 .786 23.214 0 22.237 0zM5.13 5.323l13.837.019-.009 13.836h-3.464l.01-10.382h-3.456L12 19.17H5.113z"
              />
            </svg>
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
