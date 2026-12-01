import { profile, about, facts, projects, skills, contact } from "@/data/portfolio";
import ThemeToggle from "@/components/ThemeToggle";
import Typer from "@/components/Typer";
import Effects from "@/components/Effects";
import CopyEmail from "@/components/CopyEmail";

const nav = ["about", "projects", "skills", "contact"];
const delay = (i: number) => ({ "--d": i } as React.CSSProperties);

export default function Home() {
  const firstName = profile.name.split(" ")[0];

  return (
    <>
      <Effects />

      <header className="nav">
        <a href="#top" className="logo" aria-label="Back to top">
          <span>&lt;</span>{firstName} <span>/&gt;</span>
        </a>
        <nav className="nav-links">
          {nav.map((id, i) => (
            <a key={id} href={`#${id}`}>
              <span>0{i + 1}.</span>{id}
            </a>
          ))}
        </nav>
        {profile.cvUrl && (
          <a className="nav-cv" href={profile.cvUrl} target="_blank" rel="noreferrer">
            CV <span>↓</span>
          </a>
        )}
        <ThemeToggle />
      </header>

      <main id="top">
        {/* ================= HERO ================= */}
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-text">
              {profile.available && (
                <p className="badge load" style={delay(0)}>
                  <span className="dot" /> {profile.availableText}
                </p>
              )}
              <p className="kicker load" style={delay(1)}>Hi, I&apos;m</p>
              <h1 className="hero-name">
                {profile.name.split(" ").map((w, i) => (
                  <span className="word" key={w}>
                    <span style={delay(i + 2)}>{w}</span>
                  </span>
                ))}
              </h1>
              <p className="hero-role load" style={delay(4)}>
                <span className="prompt">~$</span> <Typer words={profile.roles} />
              </p>
              <p className="tagline load" style={delay(5)}>{profile.tagline}</p>
              <div className="actions load" style={delay(6)}>
                <a className="btn" href="#projects">View projects <span>→</span></a>
                {profile.cvUrl && (
                  <a className="btn btn-ghost" href={profile.cvUrl} target="_blank" rel="noreferrer">
                    Download CV <span>↓</span>
                  </a>
                )}
                <a className="btn btn-ghost" href="#contact">Get in touch</a>
              </div>
            </div>

            <div className="code-card load" style={delay(5)} aria-hidden="true">
              <div className="code-top">
                <i /><i /><i />
                <span>developer.ts</span>
              </div>
              <pre>
                <code>
                  <span className="t-k">const</span> <span className="t-v">developer</span> = {"{"}{"\n"}
                  {"  "}<span className="t-p">name</span>: <span className="t-s">&quot;{profile.name}&quot;</span>,{"\n"}
                  {"  "}<span className="t-p">role</span>: <span className="t-s">&quot;{profile.roles[0]}&quot;</span>,{"\n"}
                  {"  "}<span className="t-p">stack</span>: [{profile.stack.map((s, i) => (
                    <span key={s}>{i > 0 && ", "}<span className="t-s">&quot;{s}&quot;</span></span>
                  ))}],{"\n"}
                  {"  "}<span className="t-p">location</span>: <span className="t-s">&quot;{profile.location}&quot;</span>,{"\n"}
                  {"  "}<span className="t-p">available</span>: <span className="t-k">{String(profile.available)}</span>,{"\n"}
                  {"}"};{"\n"}{"\n"}
                  <span className="t-c">{"// let's build something great"}</span>
                </code>
              </pre>
            </div>
          </div>

          <a href="#about" className="scroll-hint" aria-label="Scroll down">
            <span>scroll</span>
            <i />
          </a>
        </section>

        {/* ================= ABOUT ================= */}
        <section id="about" className="section">
          <div className="container">
            <div className="section-head reveal">
              <span className="label">01 — about</span>
              <h2>About me</h2>
            </div>
            <div className="about-grid">
              <div className="about-text">
                {about.map((p, i) => (
                  <p key={i} className="reveal" style={delay(i)}>{p}</p>
                ))}
              </div>
              <dl className="facts">
                {facts.map((f, i) => (
                  <div key={f.label} className="fact reveal" style={delay(i)}>
                    <dt>{f.label}</dt>
                    <dd>{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* ================= PROJECTS ================= */}
        <section id="projects" className="section">
          <div className="container">
            <div className="section-head reveal">
              <span className="label">02 — work</span>
              <h2>Selected projects</h2>
            </div>
            <ul className="projects">
              {projects.map((p, i) => {
                const row = (
                  <>
                    <span className="project-num">{String(i + 1).padStart(2, "0")}</span>
                    <span className="project-main">
                      <span className="project-title">{p.title}</span>
                      <span className="project-info">{p.info}</span>
                    </span>
                    <span className="project-tag">{p.tag}</span>
                    <span className="project-year">{p.year}</span>
                    <span className="project-arrow">{p.url ? "↗" : ""}</span>
                  </>
                );
                return (
                  <li key={p.title} className="reveal" style={delay(i)}>
                    {p.url ? (
                      <a href={p.url} target="_blank" rel="noreferrer" className="project">{row}</a>
                    ) : (
                      <div className="project project-static">{row}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* ================= SKILLS ================= */}
        <section id="skills" className="section">
          <div className="container">
            <div className="section-head reveal">
              <span className="label">03 — stack</span>
              <h2>Skills &amp; tools</h2>
            </div>
            <div className="skills">
              {skills.map((g, i) => (
                <div key={g.group} className="skill-group reveal" style={delay(i)}>
                  <h3><span>{String(i + 1).padStart(2, "0")}</span>{g.group}</h3>
                  <ul>
                    {g.items.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= CONTACT ================= */}
        <section id="contact" className="contact">
          <div className="container">
            <span className="label reveal">04 — contact</span>
            <h2 className="contact-title reveal">
              Let&apos;s build something <em>great</em> together.
            </h2>
            <p className="contact-lead reveal">
              Have a project, a role or just an idea? My inbox is always open.
            </p>
            <div className="contact-row reveal">
              <a className="email" href={`mailto:${contact.email}`}>{contact.email}</a>
              <CopyEmail email={contact.email} />
            </div>
            <div className="socials reveal">
              {profile.cvUrl && (
                <a className="social-cv" href={profile.cvUrl} target="_blank" rel="noreferrer">
                  Download CV <span>↓</span>
                </a>
              )}
              {contact.links.map((l) => (
                <a key={l.label} href={l.url} target="_blank" rel="noreferrer">
                  {l.label} <span>↗</span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span className="footer-mono">Designed &amp; built with Next.js</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
