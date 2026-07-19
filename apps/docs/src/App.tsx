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
            className="github-link"
            href="https://github.com/flyeventsdubai-dev/next-wow"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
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
