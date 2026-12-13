import { useState } from "react";
import {
  Search, FileText, Table2, Presentation,
  Image, Video, Music2, Newspaper, Settings,
  Globe, Monitor, Maximize
} from "lucide-react";

type Module = "search" | "writer" | "sheets" | "slides";
type Mode = "online" | "local";

const modules = [
  { id: "search" as Module, name: "GLOBORA Search", icon: Search },
  { id: "writer" as Module, name: "GLOBORA Writer", icon: FileText },
  { id: "sheets" as Module, name: "GLOBORA Sheets", icon: Table2 },
  { id: "slides" as Module, name: "GLOBORA Slides", icon: Presentation }
];

function App() {
  const [active, setActive] = useState<Module>("search");
  const [mode, setMode] = useState<Mode>("online");

  const current = modules.find(item => item.id === active)!;

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">G</div>
          <div>
            <strong>GLOBORA</strong>
            <small>DESKTOP</small>
          </div>
        </div>

        <div className="section-label">WORKSPACE</div>

        <nav>
          {modules.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className={`nav-item ${active === item.id ? "active" : ""}`}
                onClick={() => setActive(item.id)}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <button className="nav-item" onClick={() => setMode(mode === "online" ? "local" : "online")}>
            <Settings size={19} />
            <span>Connection Mode</span>
          </button>
          <div className="mode-indicator">
            {mode === "online" ? <Globe size={15} /> : <Monitor size={15} />}
            {mode === "online" ? "Online Mode" : "Local Mode"}
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="breadcrumb">GLOBORA / {current.name}</div>
          <div className="top-actions">
            <span className="connection">
              <span className="dot" />
              {mode === "online" ? "Online" : "Local"}
            </span>
            <button className="icon-button" title="Fullscreen" onClick={() => {
              if (!document.fullscreenElement) document.documentElement.requestFullscreen();
              else document.exitFullscreen();
            }}>
              <Maximize size={18} />
            </button>
          </div>
        </header>

        <section className="content">
          {active === "search" && (
            <>
              <div className="hero">
                <div className="hero-mark">G</div>
                <h1>Search anything.</h1>
                <p>Explore the web, images, videos, audio and news.</p>
                <div className="search-box">
                  <Search size={20} />
                  <input placeholder="Search GLOBORA" />
                  <button>Search</button>
                </div>
                <div className="search-tabs">
                  <span><Globe size={15}/> Web</span>
                  <span><Image size={15}/> Images</span>
                  <span><Video size={15}/> Videos</span>
                  <span><Music2 size={15}/> Audio</span>
                  <span><Newspaper size={15}/> News</span>
                </div>
              </div>
            </>
          )}

          {active === "writer" && (
            <ModuleIntro icon={<FileText />} title="GLOBORA Writer"
              description="Create and edit documents, format text, insert tables and export PDF or DOCX files." />
          )}

          {active === "sheets" && (
            <ModuleIntro icon={<Table2 />} title="GLOBORA Sheets"
              description="Manage data, spreadsheets, formulas, sorting, filters, charts and Excel-compatible files." />
          )}

          {active === "slides" && (
            <ModuleIntro icon={<Presentation />} title="GLOBORA Slides"
              description="Create presentations with slides, text, images, layouts and presentation tools." />
          )}
        </section>

        <footer>
          GLOBORA Desktop · Search & Office Workspace
        </footer>
      </main>
    </div>
  );
}

function ModuleIntro({ icon, title, description }: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="module-intro">
      <div className="module-icon">{icon}</div>
      <h1>{title}</h1>
      <p>{description}</p>
      <span className="coming">EDITOR MODULE — FOUNDATION CREATED</span>
    </div>
  );
}

export default App;
