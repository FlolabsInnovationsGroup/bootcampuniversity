import Link from "next/link";

type FootLink = { label: string; href: string };

const social: readonly FootLink[] = [
  { label: "YouTube", href: "https://www.youtube.com/@flolabsinnovation" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/flolabs-innovation/" },
  { label: "Facebook", href: "https://www.facebook.com/people/Flo-Labs-RD/61572285432918/" },
  { label: "Instagram", href: "https://www.instagram.com/flolabsinnovations/" },
  { label: "TikTok", href: "https://www.tiktok.com/@flomadlabs" },
  { label: "Reddit", href: "https://www.reddit.com/user/FloLabs_Innovations/" }
];

const ecosystem: readonly FootLink[] = [
  { label: "FloLabs Innovations Group", href: "https://www.flolabsinnovations.com/" },
  { label: "FloLabs International", href: "https://www.flolabs.international/" },
  { label: "YouTube channel", href: "https://www.youtube.com/@flolabsinnovation" },
  { label: "Merch", href: "https://flolabsrd.notion.site/merch-background" }
];

const orgs: readonly FootLink[] = [
  { label: "Athletic Performance Intelligence", href: "https://www.athleticperformanceintelligence.com/" },
  { label: "CAIPO", href: "https://www.caipo.ai/" },
  { label: "Connecting the Dots", href: "https://www.youtube.com/@flolabsinnovation" },
  { label: "Cosmos Intelligence", href: "http://cosmosintelligence.org/" },
  { label: "Flo Travel", href: "https://www.flomadtravel.com/" },
  { label: "FloBrain", href: "https://www.flobrain.ai/" },
  { label: "FloLabs Innovations Group", href: "https://www.flolabsinnovations.com/" },
  { label: "FloLabs International", href: "https://www.flolabs.international/" },
  { label: "FloStudios", href: "https://www.flostudios.ai/" },
  { label: "Hephaestus International", href: "https://hephaestus.international/" },
  { label: "Innovation Bootcamp University", href: "/" },
  { label: "MoodChanger", href: "https://www.moodchanger.ai/" },
  { label: "MoodChanger for Pets", href: "https://www.moodchanger.ai/pets" },
  { label: "Legal & Ethics Ventures Institute", href: "https://www.legalethicsventuresinstitute.com/" },
  { label: "RoboCollective", href: "https://www.robocollective.ai/" },
  { label: "Space Ventures Institute", href: "https://www.spaceventuresinstitute.com/" },
  { label: "TARRL", href: "https://www.tarrl.org/" }
];

/** Internal paths use next/link; anything else opens in a new tab. */
function FootA({ label, href, className }: FootLink & { className?: string }) {
  if (href.startsWith("/")) {
    return (
      <Link className={className} href={href}>
        {label}
      </Link>
    );
  }
  return (
    <a className={className} href={href} target="_blank" rel="noopener">
      {label}
    </a>
  );
}

export function HomeFooter() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-top">
          <div className="foot-about">
            <p className="foot-name">Innovation Bootcamp University</p>
            <p className="foot-by">by FloLabs Innovations Group</p>
            <p className="foot-desc">
              A remote-first learning community where students build career-ready skills through real internships, interdisciplinary projects, and a path
              from learning to earning.
            </p>
          </div>
          <div className="foot-news">
            <h3>Stay in touch</h3>
            <p>Follow the newest updates from FloLabs:</p>
            <div className="follow">
              <div className="follow-links">
                {social.map((l) => (
                  <FootA key={l.label} {...l} className="pill pill--line" />
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="foot-cols">
          <div>
            <h4>Navigation</h4>
            <ul>
              <li>
                <a href="#top">Home</a>
              </li>
              <li>
                <a href="#projects">Projects</a>
              </li>
              <li>
                <a href="#careers">Internships</a>
              </li>
              <li>
                <Link href="/resources">Resources</Link>
              </li>
              <li>
                <Link href="/company">About us</Link>
              </li>
              <li>
                <Link href="/company/contact">Contact</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>Educational opportunities</h4>
            <ul>
              <li>
                <Link href="/internships">Careers</Link>
              </li>
              <li>
                <Link href="/resources/how-it-works">How it works</Link>
              </li>
              <li>
                <Link href="/resources/community-playbook">Community Playbook</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>FloLabs ecosystem</h4>
            <ul>
              {ecosystem.map((l) => (
                <li key={l.label}>
                  <FootA {...l} />
                </li>
              ))}
            </ul>
          </div>
          <div className="foot-projects">
            <h4>Projects and organizations</h4>
            <ul>
              {orgs.map((l) => (
                <li key={l.label}>
                  <FootA {...l} />
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Social media</h4>
            <ul>
              {social.map((l) => (
                <li key={l.label}>
                  <FootA {...l} />
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="foot-end">
          <span className="prosper">Live Long and Prosper.</span>
          <small>FloLabs Innovations Group</small>
        </div>
      </div>
    </footer>
  );
}
