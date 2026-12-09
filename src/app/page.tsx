import Link from "next/link";
import { Media } from "@/components/home/Mockups";
import { HcpCover } from "@/components/home/HcpCover";
import { FundCover } from "@/components/home/covers/FundCover";
import { GfmCover } from "@/components/home/covers/GfmCover";
import { TzCover } from "@/components/home/covers/TzCover";
import { CleanUrl } from "@/components/home/CleanUrl";
import { Intro } from "@/components/home/Intro";
import { PhotoReel } from "@/components/home/PhotoReel";
import { GuestBook } from "@/components/home/GuestBook";
import { MiniMarble } from "@/components/home/MiniMarble";
import { site } from "@/lib/site";
import { BackToTop } from "@/components/home/BackToTop";
import { SectionTabs } from "@/components/home/SectionTabs";
import { Sidebar } from "@/components/home/Sidebar";
import { coverTints, education, howIWork, jobs, projects, work, type Cover, type ProjectCard, type WorkCard } from "@/content/home";
import "./home.css";

// Homepage: a pinned sidebar on the left; work, projects and about on the
// right. Styles live in home.css, scoped under .home.
export default function Home() {
  return (
    <div className="home landing">
      <CleanUrl />
      <Intro />
      <div className="shell">
        <Sidebar />

        <main id="content" tabIndex={-1} className="main">
          <SectionTabs />
          <section id="work" aria-label="Work">
            <div className="cases">
              {work.map((c) => (
                <Case key={c.id} card={c} />
              ))}
            </div>
          </section>

          <section id="projects" className="lab" aria-labelledby="lab-h">
            <div className="labhead">
              <h2 className="sec-title" id="lab-h">
                Play
              </h2>
              <Link href="/play" className="labmore">
                Playground
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </Link>
              <p className="labsub">I&rsquo;ve always loved learning about new technology by building fast and diving into tools through niche side projects. I have so many thoughts on what makes a side project good: in a time when it&rsquo;s possible to build virtually anything in minutes, intentionality and care in design feel more important than ever. Here are the side builds I&rsquo;ve enjoyed most this last year.</p>
            </div>
            <ul className="fan">
              {projects.map((p, i) => (
                <Project key={i} card={p} i={i} />
              ))}
            </ul>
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
                      {j.logo.img ? <img src={j.logo.img} alt="" className={j.logo.white ? "white" : undefined} style={{ width: j.logo.size, height: j.logo.size }} /> : j.company[0]}
                    </span>
                    <b>{j.company}</b>
                    <span className="yr">{j.years}</span>
                    <span className="rl">{j.role}</span>
                    <span className="ds">{j.long}</span>
                  </div>
                ))}
                <p className="alabel asub">Education</p>
                <div className="ed">
                  <div>
                    <b>{education.school}</b>
                    <span>{education.degree}</span>
                  </div>
                  {education.year && <span className="yr">{education.year}</span>}
                </div>
              </div>
              <div>
                <PhotoReel />
              </div>
            </div>

            <div className="howsec">
            <h2 className="sec-title">How I work</h2>
            <ol className="how">
              {howIWork.map((p, i) => (
                <li key={p.title} style={{ "--i": i } as React.CSSProperties}>
                  <span className="how-top">
                    <MiniMarble index={i % 3} turn={i * 70} />
                    <span className="how-n">{String(i + 1).padStart(2, "0")}</span>
                  </span>
                  <b>{p.title}</b>
                  <span>{p.note}</span>
                </li>
              ))}
            </ol>
            </div>
          </section>

          <section className="gbook" aria-label="Stamps from visitors">
            <GuestBook />
          </section>

          <footer className="sfoot">
            <span>&copy; {new Date().getFullYear()} &middot; Designed &amp; built by {site.name}</span>
            <BackToTop />
          </footer>
        </main>
      </div>
    </div>
  );
}

const COVERS: Record<Cover, (props: { bg: string }) => React.ReactNode> = {
  hcp: HcpCover,
  fund: FundCover,
  gfm: GfmCover,
  tz: TzCover,
};

// A case: the product on its tint, then the headline, label and story below.
// The whole card is the link.
function Case({ card }: { card: WorkCard }) {
  const Cover = COVERS[card.cover];
  const logo = jobs.find((j) => j.company === card.company)?.logo;
  return (
    <article className="card case" id={card.id} data-cover={card.cover}>
      <Cover bg={coverTints[card.cover]} />
      <div className="cbody">
        <div className="crow">
          <h3>{card.href ? <Link href={card.href} className="stretch">{card.headline}</Link> : card.headline}</h3>
          <span className="cmeta">
            {logo && (
              <span className="slogo" style={{ background: logo.bg, color: logo.fg }} aria-hidden="true">
                {logo.img ? <img src={logo.img} alt="" className={logo.white ? "white" : undefined} style={{ width: logo.size, height: logo.size }} /> : card.company[0]}
              </span>
            )}
            {card.company} · {card.year}
          </span>
        </div>
        <p className="story">{card.story}</p>
      </div>
    </article>
  );
}

// A print in the fan: the piece on its tint, the name and how it was made
// underneath. Pointing at one straightens it and lifts it above the others.
const TILT = [-4, 1.5, 4.5, -2];
function Project({ card, i }: { card: ProjectCard; i: number }) {
  const href = card.href ?? "/play";
  return (
    <li className="fcard" style={{ "--tilt": `${TILT[i % TILT.length]}deg`, "--i": i } as React.CSSProperties}>
      <Media mock={card.mock} ratio="4 / 3" />
      <div className="fcap">
        <h3>
          <Link href={href} className="stretch">
            {card.title}
          </Link>
        </h3>
        <p className="ptags">{card.tags}</p>
      </div>
    </li>
  );
}
