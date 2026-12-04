import { Heading } from "@once-ui-system/core";
import styles from "./HeroSection.module.scss";

const layers = [
  { number: "01", label: "Experience layer", value: "React · Next.js · Angular" },
  { number: "02", label: "Application layer", value: "APIs · Business logic · Integrations" },
  { number: "03", label: "Data layer", value: "PostgreSQL · CMS · Services" },
];

const ticker = ["Product interfaces", "Full-stack delivery", "API integrations", "Business workflows", "SaaS platforms", "Thoughtful engineering"];

export const HeroSection = () => {
  const loop = [...ticker, ...ticker];

  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.kicker}><span /> FULL-STACK DEVELOPER <i /> INDIA · OPEN TO OPPORTUNITIES</p>
          <Heading as="h1" variant="display-strong-l" className={styles.title}>
            I build the<br /><em>thinking</em> behind<br />the interface.
          </Heading>
          <p className={styles.lead}>I turn complex ideas into thoughtful digital products—connecting clear user experiences with the systems that make them work.</p>
          <p className={styles.body}>From product interfaces and business workflows to APIs, integrations, and data, I build reliable web applications for teams solving real problems.</p>
          <div className={styles.actions}>
            <a className={styles.primary} href="#projects">Explore selected work <span aria-hidden="true">↗</span></a>
            <a className={styles.secondary} href="/resume">View resume</a>
          </div>
          <p className={styles.note}>Nearly 4 years of professional experience <span>·</span> Full-time + independent client work</p>
        </div>

        <div className={styles.diagram} aria-label="A simplified view of full-stack product architecture">
          <div className={styles.diagramTop}><span>HOW I THINK ABOUT PRODUCTS</span><span>FIG. 01 / SYSTEM VIEW</span></div>
          <div className={styles.diagramCore}>
            <div className={styles.orbit orbitOne} /><div className={styles.orbit orbitTwo} />
            <div className={styles.coreMark}><span>AG</span><small>PRODUCT<br/>ENGINEERING</small></div>
            <span className={styles.node nodeA}>INTERFACE</span>
            <span className={styles.node nodeB}>LOGIC</span>
            <span className={styles.node nodeC}>DATA</span>
            <span className={styles.connector connectorA} /><span className={styles.connector connectorB} /><span className={styles.connector connectorC} />
          </div>
          <div className={styles.layers}>
            {layers.map((layer) => <div className={styles.layer} key={layer.number}>
              <span className={styles.layerNumber}>{layer.number}</span>
              <div><small>{layer.label}</small><p>{layer.value}</p></div>
              <span className={styles.layerArrow}>↗</span>
            </div>)}
          </div>
          <p className={styles.diagramFoot}>ONE PRODUCT. CONNECTED LAYERS. CONSIDERED DETAILS.</p>
        </div>
      </div>
      <div className={styles.marquee} aria-hidden="true"><div className={styles.track}>{loop.map((item, index) => <span key={index}>{item}<b>✳</b></span>)}</div></div>
    </section>
  );
};
