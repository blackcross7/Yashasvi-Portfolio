import { useEffect, useRef } from "react";
import "./PortfolioSections.css";

const skillGroups = [
  {
    number: "01",
    title: "Environment & modeling",
    skills: "Autodesk Maya · Blender · 3ds Max · Modular environments · Hard-surface props",
  },
  {
    number: "02",
    title: "UVs & texturing",
    skills: "UV unwrapping · Substance Painter · Procedural texturing · Material detail",
  },
  {
    number: "03",
    title: "Lighting & rendering",
    skills: "Arnold · Scene composition · Lighting · Cel shading",
  },
  {
    number: "04",
    title: "Motion & real-time",
    skills: "Unreal Engine · Basic animation · 3D rigging · Cloth simulation",
  },
];

function PortfolioSections() {
  const sectionsRef = useRef(null);

  useEffect(() => {
    const sections = sectionsRef.current?.querySelectorAll(".portfolio-section");
    if (!sections) return undefined;

    if (!("IntersectionObserver" in window)) {
      sections.forEach((section) => section.classList.add("portfolio-section--visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("portfolio-section--visible", entry.isIntersecting);
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -6% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="portfolio-sections" ref={sectionsRef}>
      <section className="portfolio-section experience-section" id="experience">
        <div className="portfolio-section__heading">
          <p className="portfolio-section__eyebrow">01 / EXPERIENCE</p>
          <h2>Building worlds<br /><em>piece by piece.</em></h2>
          <p className="portfolio-section__intro">Production work shaped by scale, structure, and the details that make a world feel believable.</p>
        </div>

        <article className="experience-card">
          <div className="experience-card__rail">
            <span className="experience-card__index">01</span>
            <span className="experience-card__rule" />
            <span className="experience-card__period">2026 — PRESENT</span>
          </div>
          <div className="experience-card__body">
            <div className="experience-card__topline">
              <span>RURAL GAMES</span>
              <span className="experience-card__type">GAME PRODUCTION</span>
            </div>
            <h3>3D Artist Intern</h3>
            <p className="experience-card__summary">Modular environments · Asset production · Autodesk Maya</p>
            <ul>
              <li>Creating wall, corner, column, floor, door, and dock modules for a game environment.</li>
              <li>Working to project dimensions and kit requirements for consistent, reusable assets.</li>
              <li>Refining models through review, feedback, and production revisions.</li>
            </ul>
          </div>
        </article>
      </section>

      <section className="portfolio-section skills-section" id="skills">
        <div className="portfolio-section__heading">
          <p className="portfolio-section__eyebrow">02 / SKILLS</p>
          <h2>From first shape<br />to <em>final frame.</em></h2>
          <p className="portfolio-section__intro">A practical toolkit for taking an idea from blockout to a finished, lit scene.</p>
        </div>

        <div className="skill-grid">
          {skillGroups.map((group) => (
            <article className="skill-card" key={group.number}>
              <span className="skill-card__number">{group.number}</span>
              <h3>{group.title}</h3>
              <p>{group.skills}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="portfolio-section education-section" id="education">
        <div className="portfolio-section__heading">
          <p className="portfolio-section__eyebrow">03 / EDUCATION</p>
          <h2>Learning by<br /><em>making.</em></h2>
          <p className="portfolio-section__intro">Building a foundation in animation, design, and visual problem solving.</p>
        </div>

        <div className="education-list">
          <article className="education-item">
            <span className="education-item__years">2024 — 2027</span>
            <div>
              <h3>B.A. Animation &amp; Design</h3>
              <p>Gyanarthi Media College · Kashipur, Uttarakhand</p>
              <span className="education-item__status">CURRENTLY PURSUING</span>
            </div>
          </article>

          <article className="education-item">
            <span className="education-item__years">2022 — 2024</span>
            <div>
              <h3>Intermediate · PCM with Computer Science</h3>
              <p>Vision Valley School · 80%</p>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}

export default PortfolioSections;
