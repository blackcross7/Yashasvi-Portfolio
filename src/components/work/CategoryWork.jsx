function CategoryWork({ category }) {
  return (
    <section
      className="category-work"
      id="work-category-panel"
      role="tabpanel"
      aria-labelledby={`work-tab-${category.id}`}
      tabIndex={0}
    >
      <header className="category-work__header">
        <div>
          <p className="category-work__eyebrow">{category.eyebrow}</p>
          <h2>{category.title}</h2>
        </div>
        <p className="category-work__description">{category.description}</p>
      </header>

      {category.focus?.length > 0 && (
        <div className="category-work__focus" aria-label="Areas of focus">
          {category.focus.map((item) => <span key={item}>{item}</span>)}
        </div>
      )}

      {category.projects.length > 0 ? (
        <div className="project-grid">
          {category.projects.map((project, index) => (
            <article className="project-card" key={project.title}>
              {project.image ? (
                <img className="project-card__image" src={project.image} alt={project.imageAlt ?? ""} />
              ) : (
                <div className={`project-card__visual project-card__visual--${project.visual ?? "default"}`} aria-hidden="true">
                  <span>{project.visualLabel ?? category.shortLabel}</span>
                  <i />
                  <b>{String(index + 1).padStart(2, "0")}</b>
                </div>
              )}
              <div className="project-card__details">
                <div className="project-card__meta">
                  <span>{project.type}</span>
                  <span>{project.status}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-card__tags">
                  {project.tools.map((tool) => <span key={tool}>{tool}</span>)}
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="category-empty-state">
          <span className="category-empty-state__index">{category.shortLabel} / 00</span>
          <div>
            <h3>This collection is taking shape.</h3>
            <p>Selected {category.title.toLowerCase()} work will be featured here.</p>
          </div>
          <span className="category-empty-state__mark" aria-hidden="true">↗</span>
        </div>
      )}
    </section>
  );
}

export default CategoryWork;
