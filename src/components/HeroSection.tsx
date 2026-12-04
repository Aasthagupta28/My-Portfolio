import { Heading } from "@once-ui-system/core";
import styles from "./HeroSection.module.scss";

const facts = [
  { label: "Current role", value: "Orbantis Technologies · Remote" },
  { label: "Product focus", value: "SaaS, CRM, HRMS & eCommerce" },
];

const ticker = [
  "Next.js", "React", "TypeScript", "Django", "FastAPI", "PostgreSQL",
  "Tailwind CSS", "Payload CMS", "Angular", "REST APIs", "Product UI",
];

export const HeroSection = () => {
  const loop = [...ticker, ...ticker];

  return (
    <section className={`${styles.hero} luxuryHero`}>
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.kicker}>Full Stack Developer · India · Open to opportunities</p>
          <Heading as="h1" variant="display-strong-l" className={styles.title}>
            Aastha
            <span className={styles.titleAccent}> Gupta.</span>
          </Heading>
          <p className={styles.lead}>
            I build digital products that feel effortless on the surface—and work beautifully underneath.
          </p>
          <p className={styles.body}>
            From thoughtful interfaces to APIs and data workflows, I create reliable web experiences
            for SaaS, business platforms, and growing teams using React, Next.js, and modern full-stack tools.
          </p>
          <div className={styles.actions}>
            <a className={styles.primary} href="/work">Explore my work <span aria-hidden="true">↗</span></a>
            <a className={styles.secondary} href="/resume">View resume</a>
            <a className={styles.quiet} href="#contact">Let’s talk</a>
          </div>
        </div>

        <div className={`${styles.stage} luxuryHeroStage`}>
          <article className={`${styles.panel} luxuryHeroPanel`}>
            <p className={styles.panelEyebrow}>A little about my work</p>
            <dl className={styles.facts}>
              {facts.map((fact) => (
                <div key={fact.label} className={styles.fact}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </article>

          <article className={`${styles.accentCard} luxuryHeroAccent`}>
            <p className={styles.accentLabel}>My approach</p>
            <p className={styles.accentValue}>Clear thinking. Considered design. Dependable engineering.</p>
          </article>
        </div>
      </div>

      <div className={`${styles.marquee} luxuryHeroMarquee`} aria-hidden="true">
        <div className={styles.track}>
          {loop.map((item, index) => (
            <span key={`${item}-${index}`} className={`${styles.tick} luxuryHeroTick`}>{item}</span>
          ))}
        </div>
      </div>
    </section>
  );
};
