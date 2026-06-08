import { useEffect, useMemo, useState } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { LANDING } from "@/constants/testIds";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

/* pastel "wash" per chapter — used as page tint + numeral plate bg */
const WASH = {
  "market-pulse":     "#FFD15C", // amber
  "customer-signals": "#FFAFC1", // hot pink
  "risk-frontier":    "#9AE6B4", // mint
  "growth-engine":    "#BFD2FF", // sky
  "ai-operations":    "#E2B0FF", // lilac
};

/* override the backend accents with more editorial / brutalist tones */
const ACCENT = {
  "market-pulse":     "#C2410C", // burnt orange
  "customer-signals": "#BE185D", // raspberry
  "risk-frontier":    "#047857", // forest
  "growth-engine":    "#1D4ED8", // royal
  "ai-operations":    "#6D28D9", // deep violet
};

const useTheme = (id) => {
  useEffect(() => {
    if (!id) return;
    const root = document.documentElement;
    root.style.setProperty("--wash", WASH[id] || "#FFD15C");
    root.style.setProperty("--accent", ACCENT[id] || "#C2410C");
  }, [id]);
};

/* tiny markdown — **bold** and *italic* */
const Markdown = ({ text }) => {
  const html = useMemo(() => {
    if (!text) return "";
    return text
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/(^|[^*])\*([^*]+)\*/g, "$1<em>$2</em>");
  }, [text]);
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
};

/* ─────────────────────────── ticker strip ─────────────────────── */
const TopStrip = ({ active }) => (
  <div className="v2-strip">
    <div className="v2-strip__row">
      <span><span className="blink" />Live · Vol. 09 · Released Jan 2026</span>
      <span style={{ opacity: 0.7 }}>Currently reading — {active?.category || "Macro Outlook"}</span>
      <span style={{ opacity: 0.7 }}>412 operators · 5 chapters · 38% cycle Δ</span>
    </div>
  </div>
);

/* ─────────────────────────── masthead ─────────────────────────── */
const Mast = () => (
  <header className="v2-mast" data-testid={LANDING.header}>
    <div className="v2-mast__row">
      <div className="v2-brand" data-testid={LANDING.brandLogo}>
        Helix<i>·</i>Insights<b>09</b>
      </div>
      <div className="v2-mast__center">An Editorial Field Study</div>
      <div className="v2-mast__right">
        <button className="btn btn--ghost" data-testid={LANDING.navContact}>Contact</button>
        <button className="btn btn--dark" data-testid={LANDING.navRequestDemo}>
          Request briefing <ArrowUpRight size={14} />
        </button>
      </div>
    </div>
  </header>
);

/* ─────────────────────────── hero ─────────────────────────────── */
const Hero = ({ active }) => (
  <section className="v2-hero" data-testid={LANDING.hero}>
    <div className="v2-hero__grid">
      <div>
        <div className="v2-hero__kicker" data-testid={LANDING.heroEyebrow}>
          The 2026 Enterprise Outlook · 412 operators · 5 chapters
        </div>
        <h1 className="v2-hero__h1" data-testid={LANDING.heroTitle}>
          Field notes from the <i>operating edge</i> of the modern enterprise.
        </h1>
        <p className="v2-hero__sub" data-testid={LANDING.heroSubtitle}>
          Not a forecast — a forensic study of what is already shipping in
          production. Read it the way it was written: chapter by chapter, with
          one provocation per page.
        </p>
        <div className="v2-hero__cta">
          <button className="btn btn--accent" data-testid={LANDING.heroCtaPrimary}>
            Open the report <ArrowRight size={14} />
          </button>
          <button className="btn btn--ghost" data-testid={LANDING.heroCtaSecondary}>
            Download the dataset
          </button>
        </div>
      </div>

      <aside className="v2-dossier" data-testid={LANDING.heroStatBlock}>
        <div className="v2-dossier__head">
          <span>Dossier · Now Reading</span>
          <span>{active?.num || "01"} / 05</span>
        </div>
        <div className="v2-dossier__num">{active?.num || "01"}</div>
        <div className="v2-dossier__rows">
          <div className="v2-dossier__cell">
            <div className="v2-dossier__k">Chapter</div>
            <div className="v2-dossier__v">{active?.chapter_label || "Chapter 01"}</div>
          </div>
          <div className="v2-dossier__cell">
            <div className="v2-dossier__k">Theme</div>
            <div className="v2-dossier__v">{active?.category || "Macro Outlook"}</div>
          </div>
        </div>
      </aside>
    </div>
  </section>
);

/* ─────────────────────────── rail (sidebar nav) ──────────────── */
const Rail = ({ tabs, activeId, onChange }) => (
  <aside className="v2-rail" data-testid={LANDING.tabBar}>
    <div className="v2-rail__title">Table of Contents</div>
    <div className="v2-rail__list">
      {tabs.map((t) => {
        const isActive = t.id === activeId;
        return (
          <button
            key={t.id}
            className={`v2-tab ${isActive ? "v2-tab--active" : ""}`}
            onClick={() => onChange(t.id)}
            data-testid={LANDING.tabTrigger(t.id)}
          >
            <span className="v2-tab__num">{t.num}</span>
            <span className="v2-tab__cat">{t.category}</span>
            <span className="v2-tab__arrow">→</span>
          </button>
        );
      })}
    </div>
  </aside>
);

/* ─────────────────────────── story card ──────────────────────── */
const StoryCard = ({ chapter }) => {
  if (!chapter) return null;
  // split headline on first period — give last clause italic emphasis
  const parts = chapter.headline.split(/(\.|—)/);
  const head = parts.length > 1
    ? <>{parts.slice(0, -2).join("")}<i>{parts.slice(-2).join("")}</i></>
    : chapter.headline;

  return (
    <motion.section
      className="v2-story"
      data-testid={LANDING.storyCard}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="v2-story__head">
        <span className="tag" data-testid={LANDING.storyChapterPill}>
          {chapter.chapter_label}
        </span>
        <span className="tag tag--ghost">Field study</span>
        <span className="tag tag--bare" data-testid={LANDING.storyCategory}>
          / {chapter.category}
        </span>
      </div>

      <div className="v2-story__grid">
        <div className="v2-story__numwrap">
          <div className="v2-story__numtop">
            <span>Page {chapter.num}</span>
            <span>{chapter.accent_name?.toUpperCase() || ""}</span>
          </div>
          <div className="v2-story__num" data-testid={LANDING.storyNum}>
            {chapter.num}
          </div>
          <div className="v2-story__numbot">
            <span>→ {chapter.category}</span>
            <span>·</span>
          </div>
        </div>

        <div className="v2-story__body">
          <h2 className="v2-story__headline" data-testid={LANDING.storyHeadline}>
            {head}
          </h2>
          <p className="v2-story__intro" data-testid={LANDING.storyIntro}>
            {chapter.intro}
          </p>
        </div>
      </div>

      <div className="v2-watch">
        <div className="v2-watch__head">
          <span className="bar" />
          What to watch for · {chapter.watch_for.length} signals
        </div>
        <div className="v2-watch__grid">
          {chapter.watch_for.map((point, i) => (
            <div
              className="v2-watch__item"
              key={i}
              data-testid={LANDING.storyWatchPoint(i)}
            >
              <span className="ix">SIGNAL · {String(i + 1).padStart(2, "0")}</span>
              <p>{point}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

/* ─────────────────────────── overall (pull-quote) ────────────── */
const OverallCard = ({ text }) => {
  if (!text) return null;
  return (
    <motion.aside
      className="v2-overall"
      data-testid={LANDING.overallCard}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, delay: 0.06 }}
    >
      <div className="v2-overall__label">Editor&apos;s verdict · Overall Insights</div>
      <div className="v2-overall__body">
        <Markdown text={text} />
      </div>
    </motion.aside>
  );
};

/* ─────────────────────────── next chapter ────────────────────── */
const NextCard = ({ next, onTabChange }) => {
  if (!next) return null;
  return (
    <motion.section
      className="v2-next"
      data-testid={LANDING.nextTabCard}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, delay: 0.12 }}
      style={{ "--accent": ACCENT[next.id] }}
    >
      <div className="v2-next__num" style={{ background: ACCENT[next.id] }}>
        {next.num}
      </div>
      <div className="v2-next__mid">
        <div className="v2-next__meta">
          <span>Up next</span>
          <span>·</span>
          <span>{next.chapter_label}</span>
          <span>·</span>
          <span>{next.category}</span>
        </div>
        <div className="v2-next__title">{next.headline}</div>
        <div className="v2-next__intro">{next.intro}</div>
      </div>
      <div className="v2-next__cta">
        <button
          onClick={() => onTabChange(next.id)}
          data-testid={LANDING.nextTabBtn}
        >
          Continue → <ArrowRight size={14} />
        </button>
      </div>
    </motion.section>
  );
};

/* ─────────────────────────── footer ──────────────────────────── */
const Footer = () => (
  <footer className="v2-footer" data-testid={LANDING.footer}>
    <div className="v2-footer__row">
      <div>
        <div className="v2-footer__brand">Helix · Insights</div>
        <p style={{ opacity: 0.75, fontSize: 14, lineHeight: 1.65, maxWidth: 440, margin: 0 }}>
          An editorial research studio publishing operating intelligence for boards
          and operating committees in regulated industries.
        </p>
      </div>
      <div>
        <h4>Report</h4>
        <a href="#">All chapters</a>
        <a href="#">Methodology</a>
        <a href="#">Dataset</a>
      </div>
      <div>
        <h4>Studio</h4>
        <a href="#">About</a>
        <a href="#">Editorial board</a>
        <a href="#">Press</a>
      </div>
      <div>
        <h4>Subscribe</h4>
        <a href="#">Newsletter</a>
        <a href="#">Briefings</a>
        <a href="#">LinkedIn</a>
      </div>
    </div>
    <div className="v2-footer__bottom">
      <span>© 2026 Helix Insights</span>
      <span>v9.0 · Jan 2026</span>
    </div>
  </footer>
);

/* ─────────────────────────── landing ─────────────────────────── */
const Landing = () => {
  const [chapters, setChapters] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const { data } = await axios.get(`${API}/chapters`);
        if (!mounted) return;
        setChapters(data);
        setActiveId(data?.[0]?.id ?? null);
      } catch (e) {
        console.error("Failed to load chapters", e);
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  const active = useMemo(
    () => chapters.find((c) => c.id === activeId),
    [chapters, activeId],
  );
  const next = useMemo(() => {
    if (!active) return null;
    return chapters.find((c) => c.id === active.next_id) || null;
  }, [chapters, active]);

  useTheme(active?.id);

  const handleTabChange = (id) => {
    setActiveId(id);
    const el = document.getElementById("chapter-anchor");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="v2">
      <TopStrip active={active} />
      <Mast />
      <Hero active={active} />

      <div className="v2-shell">
        <Rail tabs={chapters} activeId={activeId} onChange={handleTabChange} />

        <main className="v2-main">
          <div id="chapter-anchor" style={{ position: "relative", top: -80 }} />
          <div className="v2-runlabel">
            <span>Run · <b>The five forces reshaping the operating model</b></span>
            <span>Volume 09 · 30+ signals · Updated Jan 2026</span>
          </div>

          {loading ? (
            <div className="skel" />
          ) : (
            <AnimatePresence mode="wait">
              <div key={activeId}>
                <StoryCard chapter={active} />
                <OverallCard text={active?.overall_assessment} />
                <NextCard next={next} onTabChange={handleTabChange} />
              </div>
            </AnimatePresence>
          )}
        </main>
      </div>

      <Footer />
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
