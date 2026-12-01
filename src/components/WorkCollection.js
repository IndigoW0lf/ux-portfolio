import React, { useState } from "react";
import { Link } from "react-router-dom";
import { categories, filterProjects } from "../data/projects";
import { catalogNumber } from "./SpecimenLabel";

export default function WorkCollection() {
  const [category, setCategory] = useState("All work");
  const [query, setQuery] = useState("");
  const visible = filterProjects(category, query);
  return (
    <section
      id="collection"
      className="sheet shell"
      aria-labelledby="collection-title"
    >
      <h2 className="margin-label" id="collection-title">
        All projects
      </h2>
      <div className="sheet-body">
        <p className="sheet-intro">
          Products, prototypes, scripts, and experiments, including the early
          builds that taught me the most. Filter by area or search for a tool.
        </p>
        <div className="collection-tools">
          <div
            className="filters"
            role="group"
            aria-label="Filter projects by area"
          >
            {categories.map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={category === name}
                onClick={() => setCategory(name)}
              >
                {name}
              </button>
            ))}
          </div>
          <div className="search-wrap">
            <label htmlFor="project-search">Search</label>
            <input
              id="project-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="a project or technology"
            />
          </div>
        </div>
        <p className="result-count" role="status">
          {visible.length} {visible.length === 1 ? "project" : "projects"}
          {category !== "All work" ? ` in ${category}` : ""}
        </p>
        <ul className="project-list">
          {visible.map((project) => (
            <li className="project-row" key={project.slug}>
              <span className="row-number">{catalogNumber(project)}</span>
              <div className="row-copy">
                <h3>
                  <Link to={`/projects/${project.slug}`}>{project.title}</Link>
                </h3>
                <p>{project.summary}</p>
              </div>
              <p className="row-meta">
                {project.status}
                <br />
                <span>{project.stack.slice(0, 3).join(", ")}</span>
              </p>
            </li>
          ))}
        </ul>
        {visible.length === 0 ? (
          <div className="empty-state">
            <h3>No projects match that combination.</h3>
            <p>Try another technology or go back to the whole collection.</p>
            <button
              className="button"
              type="button"
              onClick={() => {
                setCategory("All work");
                setQuery("");
              }}
            >
              Show all work
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
