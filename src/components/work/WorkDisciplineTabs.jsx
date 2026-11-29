import workCategories from "./workCategories";

function WorkDisciplineTabs({ activeId, onSelect }) {
  return (
    <nav className="work-discipline-tabs" aria-label="Choose a work discipline" role="tablist">
      {workCategories.map((category, index) => (
        <button
          className={`work-discipline-tab${category.id === activeId ? " is-active" : ""}`}
          key={category.id}
          type="button"
          role="tab"
          id={`work-tab-${category.id}`}
          aria-selected={category.id === activeId}
          aria-controls="work-category-panel"
          onClick={() => onSelect(category.id, category.path)}
        >
          <span className="work-discipline-tab__number">0{index + 1}</span>
          <span className="work-discipline-tab__label">{category.label}</span>
          <span className="work-discipline-tab__arrow" aria-hidden="true">↗</span>
        </button>
      ))}
    </nav>
  );
}

export default WorkDisciplineTabs;
