import React from "react";

// Projects with no public screenshot or sketch say so plainly.
export default function ProjectVisual({ project }) {
  if (project.cover) {
    return (
      <figure className="project-visual">
        <img
          src={project.cover.src}
          alt=""
          width={project.cover.width}
          height={project.cover.height}
          loading="lazy"
        />
      </figure>
    );
  }
  return (
    <p className="no-image">
      No public screenshot for this one yet. The write-up below covers how it
      was built.
    </p>
  );
}
