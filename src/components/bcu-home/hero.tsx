import Link from "next/link";
import { preload } from "react-dom";
import { cssVars } from "./css-vars";
import { HeroPoster } from "./hero-poster";

const HERO_SRCSET = "/media/hero/meeting-768.webp 768w, /media/hero/meeting-1152.webp 1152w, /media/hero/meeting-1536.webp 1536w";
const HERO_SIZES = "(max-width:1199px) 100vw, 61vw";

const live = [
  { n: 1, name: "MoodChanger", vars: { "--img": "var(--img-mcb_eeg)", "--pos": "50% 22%" } },
  { n: 2, name: "CAIPO", vars: { "--img": "var(--img-caipo_a)" } },
  { n: 3, name: "FloStudios", vars: { "--img": "var(--img-fs_card)" } },
  { n: 4, name: "Humanoid Robots", vars: { "--img": "var(--img-robot_card)" } }
] as const;

export function Hero() {
  preload("/media/hero/meeting-1536.webp", {
    as: "image",
    type: "image/webp",
    imageSrcSet: HERO_SRCSET,
    imageSizes: HERO_SIZES,
    fetchPriority: "high"
  });

  return (
    <section className="hero" aria-labelledby="hero-h">
      <div className="hero-media">
        <HeroPoster srcSet={HERO_SRCSET} sizes={HERO_SIZES} />
        <div className="hero-scrim" aria-hidden="true"></div>
        <p className="hero-cap">Global community of learners</p>
      </div>
      <div className="wrap hero-in">
        <h1 id="hero-h">
          <span className="ln">Learn First.</span> <span className="ln">Grow Into Earning</span> <span className="ln">Opportunities.</span>
        </h1>
        <div className="hero-row">
          <div className="hero-copy">
            <p className="hero-tag">Graduate as a Working Professional.</p>
            <p className="hero-lede">
              Innovation Bootcamp University connects structured education directly to real internships across AI, software, robotics, business, and
              more. You start as a student. You finish with a resume that proves it.
            </p>
            <div className="btn-row">
              <Link className="pill pill--light pill--lg" href="/internships">
                Pre-Register
              </Link>
              <a className="pill pill--ghost pill--lg" href="#careers">
                Explore Internships
              </a>
            </div>
          </div>
          <aside className="hero-live" aria-label="Projects you can join">
            <p className="hero-live-h">Projects you can join</p>
            <ul>
              {live.map((p) => (
                <li key={p.n}>
                  <a href={"#cs-" + p.n} aria-label={p.name + ", project " + p.n}>
                    <span className="hl-img" style={cssVars(p.vars)}></span>
                    <span>{p.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
