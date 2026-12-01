import React from "react";
import { Link } from "react-router-dom";
import { projects } from "../data/projects";
import WorkCollection from "./WorkCollection";
import CuriosityNotes from "./CuriosityNotes";
import TinyLab from "./TinyLab";
import SpecimenLabel from "./SpecimenLabel";

const email = "kai.indigo.wolf@gmail.com";

export default function HomePage() {
  const resumeUrl = `${process.env.PUBLIC_URL || ""}/resume/Kai-Indigo-Wolf-Resume.pdf`;
  const featured = projects.filter((p) => p.featured);
  return (
    <>
      <section className="intro shell" id="home">
        <div className="intro-copy">
          <h1>Kai Indigo Wolf</h1>
          <p className="intro-role">
            Software engineer at Pantheon. Founder of Lunara LLC.
          </p>
          <p className="intro-text">
            I build tools for learning, reading, and publishing: a homeschool
            platform for my family, a news site for young readers, a reading
            journal for my book community, and small experiments with data and
            AI. I have a UX background and I study psychology, so I usually
            start by asking where people get stuck.
          </p>
          <ul className="intro-links">
            <li>
              <Link to="/#work">See the work</Link>
            </li>
            <li>
              <a href={`mailto:${email}`}>Email me</a>
            </li>
            <li>
              <a
                href="https://github.com/IndigoW0lf"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </li>
            <li>
              <a href={resumeUrl} download="Kai-Indigo-Wolf-Resume.pdf">
                Résumé (PDF)
              </a>
            </li>
          </ul>
        </div>
        <CuriosityNotes />
      </section>

      <section className="sheet shell" id="work" aria-labelledby="work-title">
        <h2 className="margin-label" id="work-title">
          Work
        </h2>
        <div className="sheet-body">
          <p className="sheet-intro">
            Five things I’m building now. Each one links to a write-up of the
            problem, the decisions, and what still isn’t finished.
          </p>
          <ol className="specimens">
            {featured.map((project) => (
              <li className="specimen" key={project.slug}>
                <Link
                  className="specimen-image"
                  to={`/projects/${project.slug}`}
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  <img
                    src={project.cover.src}
                    alt=""
                    width={project.cover.width}
                    height={project.cover.height}
                    loading="lazy"
                  />
                </Link>
                <div className="specimen-text">
                  <SpecimenLabel project={project} />
                  <h3>
                    <Link to={`/projects/${project.slug}`}>
                      {project.title}
                    </Link>
                  </h3>
                  <p>{project.summary}</p>
                  <Link
                    className="read-link"
                    to={`/projects/${project.slug}`}
                    aria-label={`Read about ${project.title}`}
                  >
                    Read the write-up
                  </Link>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <TinyLab />

      <WorkCollection />

      <section className="sheet shell" id="about" aria-labelledby="about-title">
        <h2 className="margin-label" id="about-title">
          About
        </h2>
        <div className="sheet-body about">
          <div className="about-copy">
            <p>
              I’m a frontend software engineer at Pantheon and the founder of
              Lunara LLC. Outside my day job I build products around the
              questions and everyday problems that keep catching my attention.
            </p>
            <p>
              My UX background still shapes how I work. I care about readable
              interfaces, instructions people can follow, and what happens when
              someone gets stuck. Studying psychology and homeschooling my kids
              give me plenty of chances to check whether something actually
              works for the person using it.
            </p>
            <p className="about-note">
              AI tools are part of how I build. I make the product decisions,
              review the code, test the behavior, and take responsibility for
              what ships.
            </p>
          </div>
          <dl className="experience">
            <div>
              <dt>Pantheon · 2025 to now</dt>
              <dd>
                Software engineer, frontend. React, TypeScript, Apollo,
                authentication, routing, and automated testing. Led the Unified
                Notifications Hub, which won People’s Choice (1st) and Overall
                (2nd) at the 2026 Pantheon Hackathon.
              </dd>
            </div>
            <div>
              <dt>Lunara LLC · independent</dt>
              <dd>
                Founder. Product direction, full-stack development, learning
                resources, publishing, and day-to-day operations.
              </dd>
            </div>
          </dl>
          <div className="contact" id="contact">
            <p>
              The best way to reach me is email:{" "}
              <a href={`mailto:${email}`}>{email}</a>
            </p>
            <ul className="contact-links">
              <li>
                <a
                  href="https://github.com/IndigoW0lf"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/indigowolf"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={resumeUrl} download="Kai-Indigo-Wolf-Resume.pdf">
                  Résumé (PDF)
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
