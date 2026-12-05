import Link from "next/link";
import { Media } from "@/components/home/Mockups";
import { HcpCover } from "@/components/home/HcpCover";
import { Reel } from "@/components/home/Reel";
import { SectionTabs } from "@/components/home/SectionTabs";
import { Sidebar } from "@/components/home/Sidebar";
import { education, jobs, offClock, projects, tints, work, type ProjectCard, type WorkCard } from "@/content/home";
import "./home.css";

// Homepage: a pinned sidebar on the left; work, projects and about on the
// right. Styles live in home.css, scoped under .home.
export default function Home() {
  const [left, right] = [
    projects.filter((_, i) => i % 2 === 0),
    projects.filter((_, i) => i % 2 === 1),
  ];

  return (
    <div className="home">
      <div className="shell">
        <Sidebar />

        <main id="content" tabIndex={-1} className="main">
          <SectionTabs />
          <section id="work" aria-label="Work">
            <div className="cases">
              {work.map((c, i) => (
                <Case key={i} card={c} />
              ))}
            </div>
          </section>

          <section id="projects" className="lab" aria-labelledby="lab-h">
            <h2 className="sec-title" id="lab-h">
              Projects
            </h2>
            <div className="labg">
              <div className="labcol">
                {left.map((p) => (
                  <Project key={p.title} card={p} />
                ))}
              </div>
              <div className="labcol">
                {right.map((p) => (
                  <Project key={p.title} card={p} />
                ))}
              </div>
            </div>
          </section>

          <section id="about" className="about" aria-labelledby="about-h">
            <h2 className="sec-title" id="about-h">
              About
            </h2>
            <div className="aboutg">
              <div>
                <p className="alabel">Experience</p>
                {jobs.map((j) => (
                  <div key={j.company} className="xp">
                    <span className="logo" style={{ background: j.logo.bg, color: j.logo.fg }} aria-hidden="true">
                      {j.company[0]}
                    </span>
                    <b>{j.company}</b>
                    <span className="yr">{j.years}</span>
                    <span className="rl">{j.role}</span>
                    <span className="ds">{j.long}</span>
                  </div>
                ))}
              </div>
              <div>
                <p className="alabel">Education</p>
                <div className="ed">
                  <div>
                    <b>{education.school}</b>
                    <span>{education.degree}</span>
                  </div>
                  <span className="yr">{education.year}</span>
                </div>
                <p className="alabel" style={{ marginTop: 28 }}>
                  Off the clock
                </p>
                {offClock.map((o) => (
                  <div key={o.title} className="ed">
                    <div>
                      <b>{o.title}</b>
                      <span>{o.note}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

        </main>
      </div>
    </div>
  );
}

function Case({ card }: { card: WorkCard }) {
  if (card.split) return <SplitCase card={card} split={card.split} />;
  return (
    <article className={`card${card.wide ? " wide" : ""}`} id={card.id}>
      <Media mock={card.mock} ratio={card.wide ? "16 / 8" : "4 / 3"} />
      <div className="cbody">
        <div className="crow">
          <h3>{card.href ? <Link href={card.href} className="stretch">{card.title}</Link> : card.title}</h3>
          <span className="cmeta">{card.meta}</span>
        </div>
        <p>{card.description}</p>
      </div>
    </article>
  );
}

function SplitCase({ card, split }: { card: WorkCard; split: NonNullable<WorkCard["split"]> }) {
  const logo = jobs.find((j) => j.company === card.title)?.logo;
  return (
    <article className="card wide lead" id={card.id}>
      <div className="sbody">
        <p className="sid">
          {logo && (
            <span className="slogo" style={{ background: logo.bg, color: logo.fg }} aria-hidden="true">
              {card.title[0]}
            </span>
          )}
          {card.title} · {split.role} · {split.year}
        </p>
        <div>
          <h3>{card.href ? <Link href={card.href} className="stretch">{split.headline}</Link> : split.headline}</h3>
          <p className="story">{split.story}</p>
        </div>
        <dl className="stats">
          {split.stats.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
        {card.href && (
          <span className="more" aria-hidden="true">
            Read case study <span className="arr">→</span>
          </span>
        )}
      </div>
      {card.mock === "hcp" ? (
        <HcpCover bg={tints[card.mock]} />
      ) : split.reel ? <Reel screens={split.reel} bg={tints[card.mock]} /> : <Media mock={card.mock} ratio="4 / 3.4" />}
    </article>
  );
}

function Project({ card }: { card: ProjectCard }) {
  return (
    <article className="pcard">
      <div className="prow">
        <div>
          <h3>{card.href ? <Link href={card.href} className="stretch">{card.title}</Link> : card.title}</h3>
          <p className="ptags">{card.tags}</p>
        </div>
        {card.href && (
          <span className="ext" aria-hidden="true">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 3h7v7M13 3 4 12" />
            </svg>
          </span>
        )}
      </div>
      <p className="pdesc">{card.description}</p>
      <Media mock={card.mock} ratio="16 / 10" />
    </article>
  );
}
