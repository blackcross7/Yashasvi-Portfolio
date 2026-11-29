import "./Hero.css";

function Hero({ isGlitching }) {
  const heroClassName = ["hero", "hero--active", isGlitching && "hero--glitching"]
    .filter(Boolean)
    .join(" ");

  return (
    <section className={heroClassName} id="top">
      <div className="hero__grid" aria-hidden="true" />

      <div className="hero__content">
        <p className="hero__eyebrow">
          <span className="hero__status-dot" />
          3D ARTIST <span className="hero__separator">/</span> ENVIRONMENT ARTIST
        </p>

        <p className="hero__name">YASHASVI KANDPAL</p>

        <h1 className="hero__title">
          Worlds worth
          <br />
          getting <em>lost in.</em>
        </h1>

        <p className="hero__description">
          I build immersive environments and detailed 3D assets through form,
          texture, light, and visual storytelling.
        </p>

        <div className="hero__skills" aria-label="Specialties">
          <span>ENVIRONMENT ART</span>
          <span>HARD-SURFACE MODELING</span>
          <span>TEXTURING</span>
        </div>

        <div className="hero__actions">
          <a className="hero__button" href="#experience">
            Explore my work <span aria-hidden="true">↗</span>
          </a>
          <a className="hero__contact-link" href="mailto:yashasvikandpal@gmail.com">
            Let’s talk <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <a className="hero__scroll-cue" href="#experience">
        <span>SCROLL TO EXPLORE</span>
        <span className="hero__scroll-line" aria-hidden="true" />
      </a>

      <footer className="hero__footer">
        <span>MAYA · BLENDER · SUBSTANCE PAINTER</span>
        <a href="#experience">VIEW EXPERIENCE ↓</a>
        <span>BA ANIMATION &amp; DESIGN · 2024–2027</span>
      </footer>
    </section>
  );
}

export default Hero;
