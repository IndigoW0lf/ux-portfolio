import React from "react";
import { Link, useParams } from "react-router-dom";
import { projects } from "../data/projects";
import { buildNotes } from "../data/build-notes";
import ProjectVisual from "./ProjectVisual";
import ProjectGallery from "./ProjectGallery";
import SpecimenLabel from "./SpecimenLabel";
import EngineeringDemo from "./EngineeringDemo";

function Sheet({ id, title, children }) {
  return (
    <section
      className="sheet case-sheet"
      id={id}
      aria-labelledby={`${id}-title`}
    >
      <h2 className="margin-label" id={`${id}-title`}>
        {title}
      </h2>
      <div className="sheet-body">{children}</div>
    </section>
  );
}

export default function ProjectPage() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);
  if (!project)
    return (
      <section className="shell not-found">
        <h1>That project isn’t here.</h1>
        <p>The full list is a good place to start.</p>
        <Link className="button" to="/#collection">
          Browse all projects
        </Link>
      </section>
    );
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const note = buildNotes.find((n) => n.slug === project.slug);
  return (
    <article className="case-study shell">
      <Link className="back-link" to="/#collection">
        ← All projects
      </Link>
      <header className="case-header">
        <div>
          <h1>{project.title}</h1>
          <p className="case-summary">{project.summary}</p>
          <ul className="case-links">
            {project.live ? (
              <li>
                <a href={project.live} target="_blank" rel="noreferrer">
                  Visit the site
                </a>
              </li>
            ) : null}
            {project.source ? (
              <li>
                <a href={project.source} target="_blank" rel="noreferrer">
                  Read the source
                </a>
              </li>
            ) : (
              <li className="source-note">Source is private</li>
            )}
            {project.slug === "agent-behavior-lab" ? (
              <li>
                <Link to="/#tiny-lab">Try the experiment</Link>
              </li>
            ) : null}
          </ul>
        </div>
        <SpecimenLabel project={project} detailed />
      </header>

      {project.screenshots ? (
        <ProjectGallery key={project.slug} project={project} />
      ) : project.illustration ? (
        <figure className="system-illustration">
          <img
            src={project.illustration.src}
            alt={project.illustration.alt}
            width={project.illustration.width}
            height={project.illustration.height}
          />
          <figcaption>
            <p>
              <span className="typed">Sketch.</span>{" "}
              {project.illustration.caption}
            </p>
            <a href={project.illustration.src} target="_blank" rel="noreferrer">
              Open full size
            </a>
          </figcaption>
        </figure>
      ) : (
        <ProjectVisual project={project} />
      )}

      {project.problem ? (
        <Sheet id="problem" title="The problem">
          <p className="case-lead">{project.problem}</p>
        </Sheet>
      ) : null}

      <Sheet id="implementation" title="How it works">
        <p>{project.approach}</p>
        {project.flow ? (
          <ol className="system-flow" aria-label="System flow">
            {project.flow.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        ) : null}
      </Sheet>

      {project.decisions ? (
        <Sheet id="decisions" title={project.decisionsTitle || "Decisions"}>
          <dl className="decisions">
            {project.decisions.map(([title, text]) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </Sheet>
      ) : null}

      {note ? (
        <Sheet id="note" title="From my notes">
          <h3 className="note-title">{note.title}</h3>
          <p>{note.body}</p>
          <p>{note.followUp}</p>
        </Sheet>
      ) : null}

      {project.slug === "lunara-publishing" ? (
        <Sheet id="try-it" title="Try the rule">
          <EngineeringDemo />
        </Sheet>
      ) : null}

      <Sheet id="status" title="Where it stands">
        <p>{project.outcome}</p>
        {project.nextStep ? (
          <p>
            <span className="typed">
              {project.status === "Earlier iteration" ||
              project.slug === "homeschool-haven"
                ? "Direction:"
                : "Next:"}
            </span>{" "}
            {project.nextStep}
          </p>
        ) : null}
        {project.limits ? (
          <p className="case-limits">
            <span className="typed">Limits:</span> {project.limits}
          </p>
        ) : null}
      </Sheet>

      <nav className="next-project" aria-label="Next project">
        <span className="typed">Next in the catalog</span>
        <Link to={`/projects/${next.slug}`}>{next.title}</Link>
      </nav>
    </article>
  );
}
