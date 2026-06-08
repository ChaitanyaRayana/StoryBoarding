import { useEffect, useMemo, useState } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import axios from "axios";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  TrendingUp,
  ShieldCheck,
  Users,
  Cpu,
  Activity,
} from "lucide-react";
import { LANDING } from "@/constants/testIds";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

/* ─────────────────────────── helpers ─────────────────────────── */
const hexToRgba = (hex, a) => {
  const h = hex.replace("#", "");
  const r = parseInt(h.substring(0, 2), 16);
  const g = parseInt(h.substring(2, 4), 16);
  const b = parseInt(h.substring(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${a})`;
};

const useAccent = (color) => {
  useEffect(() => {
    if (!color) return;
    document.documentElement.style.setProperty("--accent", color);
    document.documentElement.style.setProperty(
      "--accent-soft",
      hexToRgba(color, 0.12),
    );
  }, [color]);
};

const TAB_ICONS = {
  "market-pulse": TrendingUp,
  "customer-signals": Users,
  "risk-frontier": ShieldCheck,
  "growth-engine": Activity,
  "ai-operations": Cpu,
};

/* ─────────────────────────── small bits ──────────────────────── */
const MarkdownText = ({ text }) => {
  // bold **x** and italics *x*
  const html = useMemo(() => {
    if (!text) return "";
    return text
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/(^|[^*])\*([^*]+)\*/g, "$1<em>$2</em>");
  }, [text]);
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
};

/* ─────────────────────────── Header ──────────────────────────── */
const Header = ({ onCta }) => (
  <header className="hx-header" data-testid={LANDING.header}>
    <div className="shell hx-header__row">
      <div className="hx-brand" data-testid={LANDING.brandLogo}>
        <div className="hx-brand__mark" />
        <span>Helix<span style={{ color: "var(--accent)", fontStyle: "italic" }}>.</span>Insights</span>
      </div>
      <nav className="hx-nav">
        <a href="#chapters">Report</a>
        <a href="#method">Method</a>
        <a href="#about">About</a>
        <a href="#contact" data-testid={LANDING.navContact}>Contact</a>
        <button
          className="hx-btn hx-btn--primary"
          onClick={onCta}
          data-testid={LANDING.navRequestDemo}
        >
          Request briefing <ArrowUpRight size={14} />
        </button>
      </nav>
    </div>
  </header>
);

/* ─────────────────────────── Hero ────────────────────────────── */
const Hero = ({ activeNum, activeAccentName }) => (
  <section className="hx-hero" data-testid={LANDING.hero}>
    <div className="shell">
      <div className="hx-hero__grid">
        <div>
          <span className="hx-hero__eyebrow fade-in" data-testid={LANDING.heroEyebrow}>
            <span className="dot" />
            The 2026 Enterprise Outlook · Vol. 09
          </span>
          <h1 className="hx-hero__title fade-in" data-testid={LANDING.heroTitle}>
            Five chapters on the
            <br />
            <em>operating edge</em> of the
            <br />
            modern enterprise.
          </h1>
          <p className="hx-hero__sub fade-in" data-testid={LANDING.heroSubtitle}>
            A field study of how 412 operators are turning real-time signal into
            durable margin. Not a forecast — a forensic look at what is
            already shipping in production across markets, customers, risk,
            growth, and AI.
          </p>
          <div className="hx-hero__cta">
            <button className="hx-btn hx-btn--accent" data-testid={LANDING.heroCtaPrimary}>
              Read the report <ArrowRight size={14} />
            </button>
            <button className="hx-btn hx-btn--ghost" data-testid={LANDING.heroCtaSecondary}>
              <Sparkles size={14} /> Download the dataset
            </button>
          </div>
        </div>

        <div className="hx-orb" aria-hidden>
          <div className="hx-orb__rings" />
          <div className="hx-orb__num">{activeNum || "01"}</div>
          <div style={{
            position: "absolute",
            bottom: 18, left: 22,
            fontSize: 11, letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "var(--text-3)", fontWeight: 600,
          }}>
            Live chapter — {activeAccentName}
          </div>
        </div>
      </div>

      <div style={{ height: 56 }} />

      <div className="hx-stats" data-testid={LANDING.heroStatBlock}>
        <div className="hx-stat">
          <div className="hx-stat__k">412</div>
          <div className="hx-stat__l">Operators interviewed</div>
        </div>
        <div className="hx-stat">
          <div className="hx-stat__k">38<span style={{ fontSize: 20, marginLeft: 4 }}>%</span></div>
          <div className="hx-stat__l">Avg. cycle compression</div>
        </div>
        <div className="hx-stat">
          <div className="hx-stat__k">5</div>
          <div className="hx-stat__l">Chapters · 30+ signals</div>
        </div>
      </div>
    </div>
  </section>
);

/* ─────────────────────────── Tab bar ─────────────────────────── */
const TabBar = ({ tabs, activeId, onChange }) => (
  <div className="hx-tabs" data-testid={LANDING.tabBar}>
    <div className="shell">
      <LayoutGroup>
        <div className="hx-tabs__inner">
          {tabs.map((t) => {
            const Icon = TAB_ICONS[t.id] || Activity;
            const isActive = t.id === activeId;
            return (
              <motion.button
                key={t.id}
                onClick={() => onChange(t.id)}
                className={`hx-tab ${isActive ? "hx-tab--active" : ""}`}
                style={{
                  "--tab-color": t.accent,
                  background: isActive ? t.accent : undefined,
                  borderColor: isActive ? t.accent : undefined,
                  color: isActive ? "#fff" : undefined,
                }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 380, damping: 28 }}
                data-testid={LANDING.tabTrigger(t.id)}
              >
                <Icon size={14} />
                <span className="hx-tab__num" style={isActive ? { color: "rgba(255,255,255,0.85)" } : undefined}>
                  {t.num}
                </span>
                <span>{t.category}</span>
              </motion.button>
            );
          })}
        </div>
      </LayoutGroup>
    </div>
  </div>
);

/* ─────────────────────────── Story card ──────────────────────── */
function TabStoryCard({ chapter }) {
  if (!chapter) return null;
  return (
    <motion.div
      className="story-card"
      data-testid={LANDING.storyCard}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="story-card__ghost-num">{chapter.num}</div>

      <div className="story-card__head">
        <span className="pill" data-testid={LANDING.storyChapterPill}>
          {chapter.chapter_label}
        </span>
        <span className="category" data-testid={LANDING.storyCategory}>
          {chapter.category}
        </span>
      </div>

      <div className="story-card__num" data-testid={LANDING.storyNum}>
        {chapter.num}
      </div>

      <h3 className="story-card__headline" data-testid={LANDING.storyHeadline}>
        {chapter.headline}
      </h3>

      <p className="story-card__intro" data-testid={LANDING.storyIntro}>
        {chapter.intro}
      </p>

      <div className="story-card__divider">
        <div className="watch-label">What to watch for</div>
        <div className="watch-grid">
          {chapter.watch_for.map((point, i) => (
            <div
              key={i}
              className="watch-item"
              data-testid={LANDING.storyWatchPoint(i)}
            >
              <span className="arrow">→</span>
              <span>{point}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

/* ─────────────────────────── Overall card ────────────────────── */
function OverallAssessmentCard({ text }) {
  if (!text) return null;
  return (
    <motion.div
      className="overall-card"
      data-testid={LANDING.overallCard}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.08 }}
    >
      <div className="overall-card__label">Overall Insights</div>
      <div className="overall-card__body">
        <MarkdownText text={text} />
      </div>
    </motion.div>
  );
}

/* ─────────────────────────── Next card ───────────────────────── */
function NextTabCard({ nextChapter, onTabChange }) {
  if (!nextChapter || !onTabChange) return null;
  return (
    <motion.div
      className="next-card"
      data-testid={LANDING.nextTabCard}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.16 }}
      style={{
        borderLeftColor: nextChapter.accent,
      }}
    >
      <div className="next-card__left">
        <div className="next-card__ghost" style={{ color: nextChapter.accent }}>
          {nextChapter.num}
        </div>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
            <span
              className="pill"
              style={{ background: nextChapter.accent }}
            >
              Up Next
            </span>
            <span className="category">{nextChapter.category}</span>
          </div>
          <div className="next-card__title">{nextChapter.headline}</div>
          <div className="next-card__intro">{nextChapter.intro}</div>
        </div>
      </div>
      <button
        onClick={() => onTabChange(nextChapter.id)}
        className="next-card__btn"
        style={{ background: nextChapter.accent }}
        data-testid={LANDING.nextTabBtn}
      >
        Continue reading <ArrowRight size={14} />
      </button>
    </motion.div>
  );
}

/* ─────────────────────────── Footer ──────────────────────────── */
const Footer = () => (
  <footer className="hx-footer" data-testid={LANDING.footer}>
    <div className="shell">
      <div className="hx-footer__grid">
        <div>
          <div className="hx-brand" style={{ marginBottom: 16 }}>
            <div className="hx-brand__mark" />
            <span>Helix<span style={{ color: "var(--accent)", fontStyle: "italic" }}>.</span>Insights</span>
          </div>
          <p style={{ color: "var(--text-2)", fontSize: 14, lineHeight: 1.7, maxWidth: 420 }}>
            Field research and operating intelligence for boards and operating
            committees in regulated industries.
          </p>
        </div>
        <div>
          <h4>Report</h4>
          <a href="#">All chapters</a>
          <a href="#">Methodology</a>
          <a href="#">Dataset access</a>
          <a href="#">Citations</a>
        </div>
        <div>
          <h4>Company</h4>
          <a href="#">About</a>
          <a href="#">Editorial board</a>
          <a href="#">Careers</a>
          <a href="#">Press</a>
        </div>
        <div>
          <h4>Connect</h4>
          <a href="#">Newsletter</a>
          <a href="#">Briefings</a>
          <a href="#">Contact sales</a>
          <a href="#">LinkedIn</a>
        </div>
      </div>
      <div className="hx-footer__bottom">
        <span>© 2026 Helix Insights · An editorial research studio</span>
        <span>v9.0 · Released Jan 2026</span>
      </div>
    </div>
  </footer>
);

/* ─────────────────────────── Landing page ────────────────────── */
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
  const nextChapter = useMemo(() => {
    if (!active) return null;
    return chapters.find((c) => c.id === active.next_id) || null;
  }, [chapters, active]);

  useAccent(active?.accent);

  const handleTabChange = (id) => {
    setActiveId(id);
    const el = document.getElementById("chapter-anchor");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="App">
      <div className="grain" />
      <Header onCta={() => handleTabChange(chapters[0]?.id)} />
      <Hero
        activeNum={active?.num}
        activeAccentName={active?.accent_name || "Cobalt"}
      />

      <TabBar tabs={chapters} activeId={activeId} onChange={handleTabChange} />

      <main className="shell" id="chapters">
        <div id="chapter-anchor" style={{ position: "relative", top: -100 }} />
        <div className="hx-sect-head">
          <h2>
            The five forces<br />reshaping the operating model.
          </h2>
          <div className="hx-sect-head__meta">
            Vol. 09 · {chapters.length} chapters · Updated Jan 2026
          </div>
        </div>

        {loading ? (
          <div className="hx-skeleton" />
        ) : (
          <AnimatePresence mode="wait">
            <div key={activeId}>
              <TabStoryCard chapter={active} />
              <OverallAssessmentCard text={active?.overall_assessment} />
              <NextTabCard
                nextChapter={nextChapter}
                onTabChange={handleTabChange}
              />
            </div>
          </AnimatePresence>
        )}
      </main>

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
