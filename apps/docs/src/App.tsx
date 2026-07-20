import { useState } from "react";
import { useWOW } from "next-wow";
import { ThemeToggle } from "./components/ThemeToggle";
import { Home } from "./sections/Home";
import { Api } from "./sections/Api";
import { Demos } from "./sections/Demos";
import { Migration } from "./sections/Migration";

type Section = "home" | "api" | "demos" | "migration";

const NAV: { id: Section; label: string }[] = [
  { id: "home", label: "Install" },
  { id: "api", label: "API" },
  { id: "demos", label: "Demos" },
  { id: "migration", label: "Migration" },
];

export default function App() {
  const [section, setSection] = useState<Section>("home");

  useWOW({ once: false });

  return (
    <div className="app">
      <header className="site-header">
        <a className="brand" href="#home" onClick={() => setSection("home")}>
          next-wow
        </a>
        <nav className="nav">
          {NAV.map((item) => (
            <button
              key={item.id}
              type="button"
              className={section === item.id ? "nav-link active" : "nav-link"}
              onClick={() => setSection(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>
        <div className="header-actions">
          <ThemeToggle />
          <a
            className="icon-link"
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
            className="icon-link"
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
      </header>

      <main className="main">
        {section === "home" && <Home onOpenDemos={() => setSection("demos")} />}
        {section === "api" && <Api />}
        {section === "demos" && <Demos />}
        {section === "migration" && <Migration />}
      </main>

      <footer className="site-footer">
        <p>
          next-wow · MIT · Built on IntersectionObserver + Animate.css v4
        </p>
      </footer>
    </div>
  );
}
