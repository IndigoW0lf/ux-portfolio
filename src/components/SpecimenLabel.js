import React from "react";
import { projects } from "../data/projects";

// The typed card pinned under each project, like a label in a specimen drawer.
// The number is the project's place in the catalog, so it matches everywhere.
export function catalogNumber(project) {
  return `No. ${String(projects.indexOf(project) + 1).padStart(2, "0")}`;
}

export default function SpecimenLabel({ project, detailed = false }) {
  return (
    <dl className={`specimen-label ${detailed ? "specimen-detailed" : ""}`}>
      <div className="specimen-number">
        <dt className="sr-only">Catalog number</dt>
        <dd>{catalogNumber(project)}</dd>
      </div>
      <div>
        <dt>Kind</dt>
        <dd>{project.eyebrow}</dd>
      </div>
      <div>
        <dt>Status</dt>
        <dd>{project.status}</dd>
      </div>
      {detailed && project.role ? (
        <div>
          <dt>My part</dt>
          <dd>{project.role}</dd>
        </div>
      ) : null}
      <div>
        <dt>Built with</dt>
        <dd>
          {(detailed ? project.stack : project.stack.slice(0, 4)).join(", ")}
        </dd>
      </div>
    </dl>
  );
}
