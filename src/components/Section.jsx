import React, { useId } from 'react';
import './Section.css';

/**
 * A titled content block used for About, Skills, Experience, etc.
 * Usage: <Section title="About Me">...content...</Section>
 */
function Section({ title, children }) {
  const titleId = useId();
  return (
    <section className="section" aria-labelledby={titleId}>
      <h2 className="section-title" id={titleId}>{title}</h2>
      <div className="section-body">{children}</div>
    </section>
  );
}

export default Section;
