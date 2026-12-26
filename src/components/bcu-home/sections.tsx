import Link from "next/link";
import { CareerTabs } from "./career-tabs";
import { cssVars } from "./css-vars";
import { faqItems } from "./home-content";
import { Chev } from "./icons";
import { projectCategories, projects } from "./projects-data";
import { TestimonialVideo } from "./testimonial-video";

const NUM_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
const numWord = (n: number) => NUM_WORDS[n] ?? String(n);

const whyRows = [
  {
    title: "Cooperative Education Model",
    body: (
      <>
        Follow a structured journey from <strong>learning to earning</strong>. Master <strong>professional standards</strong> and internal workflows to
        transition from an intern role to a <strong>paid contributor</strong>.
      </>
    ),
    img: "var(--img-tw_desk)",
    pos: "50% 50%",
    alt: "A person at a desk with printed planning sheets, in a video call with a remote team on a laptop"
  },
  {
    title: "Hands-on Projects",
    body: (
      <>
        Focus on <strong>execution over theory</strong>. Build a portfolio of <strong>real-world deliverables</strong> that provide{" "}
        <strong>tangible proof</strong> of your capabilities to global employers.
      </>
    ),
    img: "var(--img-tw_caipo)",
    pos: "50% 50%",
    alt: "The CAIPO device, a black capsule-shaped unit on a light background"
  },
  {
    title: "Global Community",
    body: (
      <>
        Join an <strong>international network</strong> of ambitious peers. Build your <strong>professional circle</strong> from day one by collaborating
        with a <strong>diverse community</strong> from all over the world.
      </>
    ),
    img: "var(--img-tw_call)",
    pos: "50% 50%",
    alt: "A video call on a laptop screen with a diverse group of remote participants"
  },
  {
    title: "Industry-Recognized Skills",
    body: (
      <>
        Gain the technical expertise and credentials currently in <strong>high demand</strong>. Master the <strong>tools and workflows</strong> that{" "}
        <strong>top companies</strong> actually use to get results.
      </>
    ),
    img: "var(--img-tw_g1)",
    pos: "50% 50%",
    alt: "A silver and black humanoid robot standing against a dark background"
  },
  {
    title: "Interdisciplinary Collaboration",
    body: (
      <>
        Work where <strong>different fields</strong> meet. Learn to synchronize your skills with students and experts from{" "}
        <strong>design, tech, and business teams</strong> to solve <strong>complex problems</strong> together.
      </>
    ),
    img: "var(--img-tw_eeg)",
    pos: "50% 40%",
    alt: "A woman relaxing in an armchair wearing the MoodChanger EEG headband and an ear sensor"
  }
];

export function WhySection() {
  return (
    <section className="sec sec--why" id="why" aria-labelledby="why-h">
      <div className="wrap">
        <header className="why-head">
          <div>
            <p className="eyebrow">What Makes Us Different</p>
            <h2 id="why-h">Why Choose Bootcamp University</h2>
          </div>
          <p className="sec-sub">
            Most programs teach you skills and send you into the job market alone. We place you inside real work from day one, so your education and your
            career start at the same time.
          </p>
        </header>
        <div className="why-grid">
          <article className="why-feat rv">
            <div
              className="proof"
              role="img"
              aria-label="Real project work: the first row of BCU's Projects page, and the FloLabs Innovations Group and FloStudios websites"
            >
              <span className="m m1" style={cssVars({ "--img": "var(--img-w_projects)" })}></span>
              <span className="m m2" style={cssVars({ "--img": "var(--img-w_figroup)" })}></span>
              <span className="m m3" style={cssVars({ "--img": "var(--img-w_flostudios)" })}></span>
            </div>
            <p className="why-cap">Real project work: BCU&apos;s Projects page and two FloLabs project sites</p>
            <h3>Learn with Real Internship</h3>
            <p className="why-feat-p">
              Work alongside fellow students and seasoned professionals to tackle <strong>live assignments</strong>. Build your expertise through{" "}
              <strong>side-by-side collaboration</strong> on <strong>projects that actually matter</strong>.
            </p>
          </article>
          <ol className="why-rows">
            {whyRows.map((r, i) => (
              <li key={r.title} className="why-r rv" style={cssVars({ "--d": i * 60 + "ms" })}>
                <div className="why-r-t">
                  <h3>{r.title}</h3>
                  <p>{r.body}</p>
                </div>
                <span className="why-th" style={cssVars({ "--img": r.img, "--pos": r.pos })} role="img" aria-label={r.alt}></span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function MattersSection() {
  return (
    <section className="night matters" id="matters" aria-labelledby="m-h">
      <div className="wrap">
        <p className="eyebrow">Why It Matters</p>
        <h2 id="m-h" className="statement-big rv">
          <span>Stop studying the future.</span> <span className="hl">Start building it.</span>
        </h2>
        <p className="statement-p rv">
          We bridge the gap between theory and employment. By the time you finish, you won&apos;t just have a verified record of your hours; you&apos;ll
          have a resume filled with real-world impact.
        </p>
      </div>
    </section>
  );
}

export function HowSection() {
  return (
    <section className="sec" id="how" aria-labelledby="how-h">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="eyebrow">Progression</p>
            <h2 id="how-h">From learning to earning, in four stages</h2>
            <p className="sec-sub">
              Moving up is earned against 500 logged hours, 450 on projects and 50 in masterclasses, and a successful review of your project output. It is
              not automatic.
            </p>
          </div>
          <Link className="pill pill--line" href="/resources/how-it-works">
            How it works <Chev />
          </Link>
        </div>
        <ol className="steps">
          <li className="step step--1 rv">
            <span className="step-k">Stage 01 · Tier 1</span>
            <span className="step-n" aria-hidden="true">
              01
            </span>
            <h3>Active Contribution</h3>
            <p>Work on project tracks and masterclasses.</p>
            <p className="step-meta">500 hours in total: 450 project hours plus 50 masterclass hours. $500 up front plus $50 per month.</p>
          </li>
          <li className="step step--2 rv" style={cssVars({ "--d": "80ms" })}>
            <span className="step-k">Stage 02 · Tier 2</span>
            <span className="step-n" aria-hidden="true">
              02
            </span>
            <h3>Earn While You Grow</h3>
            <p>Move into contributor roles on internal projects. Qualified contributors can receive a stipend.</p>
            <p className="step-meta">Typically 3–4 months. Any stipend is region-based and performance-based.</p>
          </li>
          <li className="step step--3 rv" style={cssVars({ "--d": "160ms" })}>
            <span className="step-k">Stage 03 · Tier 3</span>
            <span className="step-n" aria-hidden="true">
              03
            </span>
            <h3>Leadership &amp; Ownership</h3>
            <p>Manage deliverables, lead peer teams, and mentor incoming interns.</p>
            <p className="step-meta">Typically 4–6 months. Earning potential can rise with responsibility; it is not guaranteed.</p>
          </li>
          <li className="step step--4 rv" style={cssVars({ "--d": "240ms" })}>
            <span className="step-k">Stage 04 · Exit</span>
            <span className="step-n" aria-hidden="true">
              04
            </span>
            <h3>Career Launch</h3>
            <p>Leave with a verified professional track record and a global network.</p>
            <p className="step-meta">The exit stage. Not a paid tier.</p>
          </li>
        </ol>
        <p className="fine">
          The 500 Tier 1 hours include 50 masterclass hours. Stage durations are typical, not guaranteed, and subject to change. Stipends are
          performance-based and region-adjusted, amounts are not published, and no stipend or job is guaranteed. Scholarships and payment plans are still
          being confirmed.
        </p>
        <dl className="facts">
          <div>
            <dt className="num">39</dt>
            <dd>Internship roles open now</dd>
          </div>
          <div>
            <dt className="num">500</dt>
            <dd>Hours in Tier 1: 450 project plus 50 masterclass</dd>
          </div>
          <div>
            <dt className="num">3</dt>
            <dd>Tiers, from contributor to lead</dd>
          </div>
          <div>
            <dt>Remote-first</dt>
            <dd>With on-site locations in Austin/Texas and Lemnos/Greece</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

export function CareersSection() {
  return (
    <section className="sec sec--soft" id="careers" aria-labelledby="car-h">
      <div className="wrap">
        <div className="car-head">
          <div>
            <h2 id="car-h">Career Opportunities</h2>
            <p className="sec-sub">
              Our interdisciplinary curriculum is designed to prepare you for the most in-demand roles across the global tech landscape. Discover the
              industries where you can build a high-impact professional future.
            </p>
            <div className="btn-row">
              <Link className="pill pill--solid" href="/internships">
                Join us!
              </Link>
            </div>
          </div>
          <div className="car-39">
            <p className="car-big num" aria-hidden="true">
              39
            </p>
            <h3>
              <span className="sr">39 </span>Internship Paths to Choose From
            </h3>
            <p>We recognize that every professional journey is unique. That is the core of our approach.</p>
            <p>Whether your passion lies in AI, business strategy, scientific research, or creative design, you can start contributing to your field from day one.</p>
          </div>
        </div>
        <CareerTabs />
      </div>
    </section>
  );
}

const playbookCards = [
  {
    title: "Asynchronous Masterclasses",
    body: "Access a curated library of videos, articles, and podcasts on your own schedule. These resources provide the technical and strategic context required for your specific project track.",
    icon: (
      <>
        <path d="M3 5.5C5.5 4.4 8.8 4.4 12 6c3.2-1.6 6.5-1.6 9-.5v13c-2.5-1.1-5.8-1.1-9 .5-3.2-1.6-6.5-1.6-9-.5z" />
        <path d="M12 6v13" />
      </>
    )
  },
  {
    title: "The Brainwriting Process",
    body: "Every masterclass is followed by a brainwriting session. This is your opportunity to provide content-based feedback, suggest practical project implementations, and evaluate if the resource should remain a core part of the curriculum for future interns.",
    icon: (
      <>
        <path d="M4 20l1-4.2L16.6 4.2a2 2 0 0 1 2.8 0l.4.4a2 2 0 0 1 0 2.8L8.2 19z" />
        <path d="M14.5 6.3l3.2 3.2" />
      </>
    )
  },
  {
    title: "Self-Guided Specialization",
    body: "Use our internal knowledge base to sharpen your skills at your own pace. Your brainwriting contributions help the community identify which resources are most effective for real-world execution.",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M15.6 8.4l-2 5.2-5.2 2 2-5.2z" />
      </>
    )
  }
];

const learnRows = [
  {
    title: "Brainwriting after every masterclass",
    body: "You give feedback, suggest implementations, and help decide whether a resource stays in the curriculum.",
    href: "/resources/community-playbook",
    more: "Read the playbook",
    d: "60ms"
  },
  {
    title: "Peer review and mentorship",
    body: "Advancement needs a successful review of your project output. Tier 3 members act as team leads for Tier 1.",
    href: "/resources/community-playbook",
    more: "Read the playbook",
    d: "120ms"
  },
  {
    title: "A documented record",
    body: "A project timer logs your hours, and official verification of hours and contributions comes at milestones.",
    href: "/resources/how-it-works",
    more: "How it works",
    d: "180ms"
  }
];

export function LearningSection() {
  return (
    <section className="sec" id="learning" aria-labelledby="le-h">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="eyebrow">The learning experience</p>
            <h2 id="le-h">Learn through real work, with a team</h2>
            <p className="sec-sub">
              Masterclasses give you the foundations. Projects, peer review and mentorship turn those foundations into experience you can show.
            </p>
          </div>
          <Link className="pill pill--line" href="/resources/community-playbook">
            Community Playbook <Chev />
          </Link>
        </div>
        <div className="learn">
          <Link className="learn-feat rv" href="/resources/community-playbook">
            <ul className="learn-fmt" aria-hidden="true">
              <li>Videos</li>
              <li>Articles</li>
              <li>Podcasts</li>
            </ul>
            <div className="learn-feat-in">
              <h3>Masterclasses on your schedule</h3>
              <p>Asynchronous videos, articles, and podcasts you can take at your own pace.</p>
              <span className="more">
                Read the playbook <Chev />
              </span>
            </div>
          </Link>
          <ul className="learn-list">
            {learnRows.map((r) => (
              <li key={r.title} className="rv" style={cssVars({ "--d": r.d })}>
                <Link href={r.href}>
                  <h3>{r.title}</h3>
                  <p>{r.body}</p>
                  <span className="more">
                    {r.more} <Chev />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="learn-proof">
          <figure className="lp lp--doc rv">
            <ul className="pb-cards" role="list">
              {playbookCards.map((c) => (
                <li key={c.title} className="pb-card">
                  <span className="pb-ico">
                    <svg
                      viewBox="0 0 24 24"
                      width="22"
                      height="22"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      {c.icon}
                    </svg>
                  </span>
                  <h4>{c.title}</h4>
                  <p>{c.body}</p>
                </li>
              ))}
            </ul>
            <figcaption>
              <b>Learning materials</b> From the <Link href="/resources/community-playbook">Community Playbook</Link>, section &quot;Learning &amp;
              Masterclasses&quot;.
            </figcaption>
          </figure>
          <figure className="lp lp--vid rv" style={cssVars({ "--d": "70ms" })}>
            <a className="lp-img" href="https://www.youtube.com/@flolabsinnovation" target="_blank" rel="noopener" aria-label="Open the FloLabs YouTube channel">
              <span
                className="lp-pic"
                role="img"
                aria-label="A team member on a laptop in a video call with remote colleagues"
                style={cssVars({ "--img": "var(--img-l_session)" })}
              ></span>
            </a>
            <figcaption>
              <b>Videos</b> Recorded FloLabs team sessions and walkthroughs from the project YouTube channel. They are not formal masterclasses.
            </figcaption>
          </figure>
          <figure className="lp lp--pod rv" style={cssVars({ "--d": "140ms" })}>
            <a
              className="lp-img"
              href="https://www.youtube.com/@flolabsinnovation"
              target="_blank"
              rel="noopener"
              aria-label="Open the Connecting The Dots podcast on the FloLabs YouTube channel"
            >
              <span
                className="lp-pic"
                role="img"
                aria-label="Cover of the Connecting The Dots podcast: an orange hand-shaped network of connected dots"
                style={cssVars({ "--img": "var(--img-ctd_card)" })}
              ></span>
            </a>
            <figcaption>
              <b>Podcasts</b> Connecting The Dots, from the FloLabs YouTube channel.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

export function EcosystemSection() {
  const groups = projectCategories
    .map((c) => ({ ...c, items: projects.filter((p) => p.category === c.key) }))
    .filter((g) => g.items.length > 0);
  const total = projects.length;
  // rows are numbered 01-17 straight through the groups
  const firstNo = groups.map((_, gi) => groups.slice(0, gi).reduce((sum, g) => sum + g.items.length, 1));

  return (
    <section className="sec sec--soft" id="ecosystem" aria-labelledby="eco-h">
      <div className="wrap">
        <div className="eco">
          <div className="eco-intro">
            <p className="eyebrow">The ecosystem</p>
            <h2 id="eco-h">An ecosystem, not a classroom</h2>
            <div className="eco-fig" aria-hidden="false">
              <span className="eco-big">{total}</span>
              <span className="eco-cap">
                initiatives
                <br />
                across {numWord(groups.length)} groups
              </span>
            </div>
            <p className="eco-lede">
              Innovation Bootcamp University is built by FloLabs Innovations Group. Its project work sits across the Hephaestus and FloLabs ecosystem, with
              live initiatives instead of simulations.
            </p>
            <dl className="eco-pts">
              <div className="rv">
                <dt>Live initiatives</dt>
                <dd>Contribute to real projects inside FloLabs Innovations Group instead of simulations.</dd>
              </div>
              <div className="rv" style={cssVars({ "--d": "60ms" })}>
                <dt>Interdisciplinary teams</dt>
                <dd>Learn alongside students and experts from design, tech, and business teams.</dd>
              </div>
              <div className="rv" style={cssVars({ "--d": "120ms" })}>
                <dt>Asynchronous by default</dt>
                <dd>Written updates in project channels keep teams in step across time zones.</dd>
              </div>
              <div className="rv" style={cssVars({ "--d": "180ms" })}>
                <dt>A verified record</dt>
                <dd>Hours and contributions are verified at milestones, so your experience is provable.</dd>
              </div>
            </dl>
            <a className="more" href="#projects">
              Read the {total} case studies <Chev />
            </a>
          </div>
          <div className="eco-groups">
            <p className="eco-count">
              {`${total} initiatives in ${numWord(groups.length)} kinds of work. Each link opens that initiative's own site.`}
            </p>
            <nav className="eco-idx" aria-label="Jump to a group of initiatives">
              <ul>
                {groups.map((g, gi) => (
                  <li key={g.key}>
                    <a href={"#eg-" + gi}>
                      <span>{g.label}</span>
                      <small>{g.items.length}</small>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            {groups.map((g, gi) => (
              <section key={g.key} className="eco-g rv" aria-labelledby={"eg-" + gi}>
                <h3 id={"eg-" + gi}>
                  <span>{g.label}</span>
                  <small>{g.items.length}</small>
                </h3>
                <ul className="eco-l">
                  {g.items.map((p, pi) => {
                    const no = firstNo[gi] + pi;
                    return (
                      <li key={p.slug}>
                        <a className="eco-r" href={p.href} target="_blank" rel="noopener" aria-label={p.name + " (opens " + p.host + ")"}>
                          <span className="eco-no" aria-hidden="true">
                            {String(no).padStart(2, "0")}
                          </span>
                          <strong className="eco-name">{p.name}</strong>
                          <span className="eco-d">{p.ecoDesc ?? p.desc}</span>
                          <span className="eco-h">
                            {p.host} <Chev />
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function TestimonialSection() {
  return (
    <section className="sec sec--tight" id="testimonial" aria-labelledby="t-h">
      <div className="wrap">
        <div className="quote-panel rv">
          <div className="quote-txt">
            <p className="eyebrow">In their words</p>
            <h2 id="t-h">Student Testimonial</h2>
            <p className="sec-sub">Hear directly from Whitney about the internship journey.</p>
          </div>
          <div className="vframe">
            <TestimonialVideo />
          </div>
        </div>
      </div>
    </section>
  );
}

export function PodcastSection() {
  return (
    <section className="sec sec--tight" id="podcast" aria-labelledby="p-h">
      <div className="wrap">
        <div className="podcast rv">
          <div className="podcast-art" role="img" aria-label="The Connecting The Dots mark: a hand drawn as five connected dots"></div>
          <div className="podcast-body">
            <p className="eyebrow">Podcast Production</p>
            <h2 id="p-h">Connecting The Dots</h2>
            <p>Cross-disciplinary initiative connecting ideas, teams, and execution into clearer and more actionable outcomes.</p>
            <div className="btn-row">
              <a className="pill pill--light" href="https://www.youtube.com/@flolabsinnovation" target="_blank" rel="noopener">
                Visit the FloLabs YouTube channel
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FaqSection() {
  return (
    <section className="sec" id="faq" aria-labelledby="faq-h">
      <div className="wrap faq-grid">
        <div className="faq-side">
          <h2 id="faq-h">FAQ</h2>
        </div>
        <div className="faq-main">
          <div className="faq">
            {faqItems.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <div className="faq-a">
                  {item.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                  {item.list ? (
                    <ul>
                      {item.list.map((li) => (
                        <li key={li}>{li}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function CloseSection() {
  return (
    <section className="close" id="apply" aria-labelledby="c-h">
      <div className="wrap close-in">
        <h2 id="c-h">Graduate as a Working Professional.</h2>
        <div className="close-side">
          <p>
            The process is simple and focused on fit: an online application, a short interview to understand your goals, and a technical assessment for
            advanced tracks.
          </p>
          <div className="btn-row">
            <Link className="pill pill--solid pill--lg" href="/internships">
              Pre-Register
            </Link>
            <a className="pill pill--line pill--lg" href="#careers">
              Explore Internships
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
