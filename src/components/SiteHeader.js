import React from "react";
import { Link } from "react-router-dom";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="shell nav-shell">
        <Link className="wordmark" to="/" aria-label="Kai Indigo Wolf, home">
          k<span>i</span>w.
        </Link>
        <nav aria-label="Main navigation">
          <Link to="/#work">Work</Link>
          <Link to="/#tiny-lab">Experiment</Link>
          <Link to="/#collection">All projects</Link>
          <Link to="/#about">About</Link>
        </nav>
      </div>
    </header>
  );
}
