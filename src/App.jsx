import { useEffect, useState } from "react";
import { navigation, siteContent } from "./content";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  GithubIcon,
  iconMap,
} from "./components/Icons";

function SectionHeading({ eyebrow, title, body }) {
  return (
    <div className="section-heading reveal">
      <p className="section-eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {body ? <p className="section-body">{body}</p> : null}
    </div>
  );
}

function LinkButton({ href, label, variant = "secondary", external = false }) {
  const icon = external ? <ArrowUpRightIcon className="button-icon" /> : <ArrowRightIcon className="button-icon" />;

  return (
    <a
      className={`button button-${variant}`}
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      <span>{label}</span>
      {icon}
    </a>
  );
}

function FocusTile({ area }) {
  const Icon = iconMap[area.icon];

  return (
    <a className="focus-tile reveal" href={area.href}>
      <div className="focus-tile-top">
        <span className="focus-badge">{area.eyebrow}</span>
        <span className="focus-icon-wrap">
          <Icon className="focus-icon" />
        </span>
      </div>
      <h3>{area.title}</h3>
      <p className="focus-summary">{area.description}</p>
      <div className="focus-reveal">
        <p>{area.reveal}</p>
        <span className="focus-link">
          <span>Open section</span>
          <ArrowRightIcon className="focus-link-icon" />
        </span>
      </div>
    </a>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="project-card reveal">
      <div className="project-card-head">
        <div>
          <p className="project-category">{project.category}</p>
          <h3>{project.title}</h3>
        </div>
        <span className="project-status">{project.status}</span>
      </div>
      <p className="project-description">{project.description}</p>
      <dl className="project-meta">
        <div>
          <dt>Role</dt>
          <dd>{project.role}</dd>
        </div>
        <div>
          <dt>Outcome</dt>
          <dd>{project.outcome}</dd>
        </div>
      </dl>
      <div className="chip-row">
        {project.stack.map((item) => (
          <span key={item} className="chip">
            {item}
          </span>
        ))}
      </div>
      <div className="project-links">
        {project.links.map((link) => (
          <LinkButton
            key={`${project.title}-${link.label}`}
            href={link.href}
            label={link.label}
            variant="ghost"
            external={link.external}
          />
        ))}
      </div>
    </article>
  );
}

function ExperienceItem({ item }) {
  return (
    <article className="experience-card reveal">
      <div className="experience-head">
        <div>
          <p className="experience-org">{item.organization}</p>
          <h3>{item.role}</h3>
        </div>
        <span className="experience-period">{item.period}</span>
      </div>
      <p className="experience-summary">{item.summary}</p>
      <ul className="experience-list">
        {item.highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>
    </article>
  );
}

function SkillGroup({ group }) {
  return (
    <article className="skill-card reveal">
      <h3>{group.title}</h3>
      <div className="chip-row">
        {group.items.map((item) => (
          <span key={item} className="chip chip-muted">
            {item}
          </span>
        ))}
      </div>
    </article>
  );
}

function EducationCard({ card }) {
  return (
    <article className="education-card reveal">
      <p className="education-meta">{card.meta}</p>
      <h3>{card.title}</h3>
      <p>{card.text}</p>
    </article>
  );
}

function ContactChannel({ channel }) {
  return (
    <a
      className="contact-channel reveal"
      href={channel.href}
      {...(channel.external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      <div className="contact-channel-top">
        <h3>{channel.title}</h3>
        {channel.title.toLowerCase().includes("github") ? (
          <GithubIcon className="contact-icon" />
        ) : (
          <ArrowUpRightIcon className="contact-icon" />
        )}
      </div>
      <p>{channel.detail}</p>
    </a>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState("hero");
  const [signalIndex, setSignalIndex] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setSignalIndex((current) => (current + 1) % siteContent.hero.rotatingSignals.length);
    }, 2800);

    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    const revealNodes = document.querySelectorAll(".reveal");
    const sectionNodes = document.querySelectorAll("[data-section-id]");

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -10% 0px" },
    );

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          setActiveSection(visible.target.id);
        }
      },
      { threshold: [0.2, 0.35, 0.5], rootMargin: "-12% 0px -48% 0px" },
    );

    revealNodes.forEach((node) => revealObserver.observe(node));
    sectionNodes.forEach((node) => sectionObserver.observe(node));

    return () => {
      revealObserver.disconnect();
      sectionObserver.disconnect();
    };
  }, []);

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="container nav-shell">
          <a className="brand" href="#hero" aria-label="Go to hero section">
            <span className="brand-mark">DS</span>
            <span className="brand-name">{siteContent.name}</span>
          </a>
          <nav className="nav-links" aria-label="Primary navigation">
            <a
              className={`nav-link ${activeSection === "hero" ? "active" : ""}`}
              href="#hero"
            >
              Home
            </a>
            {navigation.map((item) => (
              <a
                key={item.id}
                className={`nav-link ${activeSection === item.id ? "active" : ""}`}
                href={`#${item.id}`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main>
        <section id="hero" className="hero-section" data-section-id="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="hero-eyebrow">{siteContent.hero.eyebrow}</p>
              <h1>{siteContent.name}</h1>
              <p className="hero-headline">{siteContent.hero.headline}</p>
              <div className="hero-signal-bar" aria-live="polite">
                <span className="hero-signal-label">Current lens</span>
                <span className="signal-window">{siteContent.hero.rotatingSignals[signalIndex]}</span>
              </div>
              <p className="hero-intro">{siteContent.hero.intro}</p>
              <div className="button-row">
                {siteContent.hero.actions.map((action) => (
                  <LinkButton
                    key={action.label}
                    href={action.href}
                    label={action.label}
                    variant={action.variant}
                    external={action.external}
                  />
                ))}
              </div>
              <div className="hero-facts">
                {siteContent.hero.quickFacts.map((fact) => (
                  <article key={fact.label} className="fact-card reveal">
                    <p className="fact-label">{fact.label}</p>
                    <p className="fact-value">{fact.value}</p>
                  </article>
                ))}
              </div>
            </div>

            <aside className="hero-panel reveal">
              <div className="monogram-card">
                <div className="monogram-grid" aria-hidden="true">
                  <span className="monogram-line" />
                  <span className="monogram-line" />
                </div>
                <div className="monogram-badge">DS</div>
                <p className="monogram-label">Technical identity</p>
                <h2>{siteContent.hero.panelHeadline}</h2>
                <div className="panel-divider" />
                <p className="panel-title">{siteContent.hero.panelTitle}</p>
                <ul className="panel-list">
                  {siteContent.hero.panelItems.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </section>

        <section id="about" className="section" data-section-id="about">
          <div className="container">
            <SectionHeading
              eyebrow={siteContent.about.eyebrow}
              title={siteContent.about.title}
              body={siteContent.about.body}
            />
            <div className="about-grid">
              {siteContent.about.proofPoints.map((point) => (
                <article key={point.title} className="about-card reveal">
                  <h3>{point.title}</h3>
                  <p>{point.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="focus" className="section" data-section-id="focus">
          <div className="container">
            <SectionHeading
              eyebrow="Core focus"
              title="Six areas that define the portfolio story"
              body="These tiles are designed as compact signals of what David works on now and where that work is heading next."
            />
            <div className="focus-grid">
              {siteContent.focusAreas.map((area) => (
                <FocusTile key={area.title} area={area} />
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section" data-section-id="projects">
          <div className="container">
            <SectionHeading
              eyebrow="Selected projects"
              title="Structured work that balances technical range with believable scope"
              body="The section supports both public builds and private case-study work, so the portfolio can stay polished while documentation grows."
            />
            <div className="project-grid">
              {siteContent.projects.map((project) => (
                <ProjectCard key={project.title} project={project} />
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="section" data-section-id="experience">
          <div className="container">
            <SectionHeading
              eyebrow="Experience"
              title="Professional experience translated into technical value"
              body="This is not presented as a pasted resume. The emphasis is on how work experience strengthens judgment, clarity, and execution."
            />
            <div className="experience-grid">
              {siteContent.experience.map((item) => (
                <ExperienceItem key={`${item.organization}-${item.role}`} item={item} />
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="section" data-section-id="skills">
          <div className="container">
            <SectionHeading
              eyebrow="Skills and tools"
              title="A focused skill set grouped by how the work actually gets done"
              body="The grouping avoids badge clutter and keeps the emphasis on capability rather than quantity."
            />
            <div className="skills-grid">
              {siteContent.skills.map((group) => (
                <SkillGroup key={group.title} group={group} />
              ))}
            </div>
          </div>
        </section>

        <section id="education" className="section" data-section-id="education">
          <div className="container">
            <SectionHeading
              eyebrow={siteContent.education.eyebrow}
              title={siteContent.education.title}
              body="The education story is framed with restraint: a solid base, international ambition, and a clear next technical step."
            />
            <div className="education-grid">
              {siteContent.education.cards.map((card) => (
                <EducationCard key={card.title} card={card} />
              ))}
            </div>
          </div>
        </section>

        <section id="direction" className="section direction-section" data-section-id="direction">
          <div className="container">
            <div className="direction-callout reveal">
              <p className="section-eyebrow">What this portfolio is saying</p>
              <h2>
                David is not positioning as a vague AI enthusiast. He is positioning as a
                disciplined technical builder moving from analytical engineering into software
                and applied AI with intent.
              </h2>
            </div>
          </div>
        </section>

        <section id="contact" className="section" data-section-id="contact">
          <div className="container contact-layout">
            <div className="contact-copy reveal">
              <p className="section-eyebrow">{siteContent.contact.eyebrow}</p>
              <h2>{siteContent.contact.title}</h2>
              <p className="section-body">{siteContent.contact.body}</p>
            </div>

            <div className="contact-grid">
              {siteContent.contact.channels.map((channel) => (
                <ContactChannel key={channel.title} channel={channel} />
              ))}
            </div>

            <div className="launch-note reveal">
              <p className="launch-note-title">Launch notes before publishing</p>
              <ul>
                {siteContent.contact.pendingFields.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-shell">
          <p>
            {new Date().getFullYear()} David Sandoval. Built with React, Vite, and a static GitHub
            Pages workflow.
          </p>
          <a href="#hero" className="footer-link">
            Back to top
          </a>
        </div>
      </footer>
    </div>
  );
}
