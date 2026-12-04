"use client";

import { useEffect, useRef, useState } from "react";
import { Heading } from "@once-ui-system/core";
import styles from "./HorizontalProjects.module.scss";

interface Project {
  slug: string;
  metadata: {
    title: string;
    summary: string;
    publishedAt: string;
    link?: string;
    stack?: string[];
    highlights?: string[];
    context?: string;
  };
}

interface HorizontalProjectsProps { projects: Project[] }

const visualLabels = (project: Project) => {
  const title = project.metadata.title.toLowerCase();
  if (title.includes("crm") || title.includes("agency")) return ["CLIENT PIPELINE", "PROJECT DELIVERY", "FINANCE & REPORTING"];
  if (title.includes("hrms") || title.includes("hr")) return ["PEOPLE & RECORDS", "ATTENDANCE", "LEAVE WORKFLOWS"];
  if (title.includes("payload") || title.includes("cms")) return ["CONTENT MODEL", "EDITOR WORKFLOW", "API DELIVERY"];
  if (title.includes("alert") || title.includes("qcomm")) return ["ALERT COMPOSER", "DELIVERY API", "CLIENT DISPLAY"];
  if (title.includes("signage")) return ["CONTENT SCHEDULING", "SCREEN MANAGEMENT", "LIVE DISPLAY"];
  if (title.includes("loyalty")) return ["MEMBER PROFILE", "REWARD RULES", "REDEMPTION"];
  if (title.includes("cashier")) return ["PRODUCT CATALOG", "CHECKOUT FLOW", "TRANSACTION DATA"];
  return ["PRODUCT INTERFACE", "APPLICATION LOGIC", "DATA & SERVICES"];
};

export const HorizontalProjects: React.FC<HorizontalProjectsProps> = ({ projects }) => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const currentRef = sectionRef.current;
    if (!currentRef) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) setIsVisible(true);
    }, { threshold: 0.08 });
    observer.observe(currentRef);
    return () => observer.disconnect();
  }, []);

  if (!projects?.length) return null;

  return (
    <section ref={sectionRef} className={styles.projectsSection} id="projects">
      <div className={styles.container}>
        <div className={`${styles.header} ${isVisible ? styles.visible : ""}`}>
          <div className={styles.eyebrow}><span>SELECTED WORK</span><i /> 01 — 06</div>
          <Heading as="h2" variant="display-strong-l" className={styles.title}>Products built around<br/><em>real-world problems.</em></Heading>
          <p className={styles.subtitle}>A closer look at the interfaces, workflows, and systems I have helped bring together.</p>
        </div>

        <div className={styles.workList}>
          {projects.map((project, index) => {
            const [company, role] = (project.metadata.context || "Product work").split(" · ");
            const labels = visualLabels(project);
            const stack = project.metadata.stack || [];
            return (
              <a key={project.slug} href={`/work/${project.slug}`} className={`${styles.workItem} ${isVisible ? styles.visible : ""}`} style={{ animationDelay: `${index * 0.08}s` }}>
                <div className={styles.workMeta}>
                  <span className={styles.workIndex}>0{index + 1}</span>
                  <span className={styles.workCompany}>{company}</span>
                  {role && <span className={styles.workRole}>{role}</span>}
                  <span className={styles.workYear}>{project.metadata.publishedAt?.slice(0,4)}</span>
                </div>
                <div className={styles.workBody}>
                  <div className={styles.workCopy}>
                    <Heading as="h3" variant="heading-strong-l" className={styles.workTitle}>{project.metadata.title}</Heading>
                    <p className={styles.workSummary}>{project.metadata.summary}</p>
                    {project.metadata.highlights?.length ? <ul className={styles.workPoints}>{project.metadata.highlights.slice(0,3).map((item) => <li key={item}>{item}</li>)}</ul> : null}
                    <div className={styles.workStack}>{stack.slice(0,6).map((tech) => <span key={tech}>{tech}</span>)}</div>
                    <span className={styles.workLink}>Explore case study <b>↗</b></span>
                  </div>
                  <div className={styles.systemVisual} aria-hidden="true">
                    <div className={styles.visualHead}><span>PRODUCT SYSTEM MAP</span><span>0{index + 1} / {String(projects.length).padStart(2,"0")}</span></div>
                    <div className={styles.visualCore}>
                      <div className={styles.visualHub}><span>{project.metadata.title.split(" ").slice(0,2).join(" ")}</span><small>CONNECTED PRODUCT</small></div>
                      <div className={styles.visualLines}><i/><i/><i/></div>
                      <div className={styles.visualNodes}>{labels.map((label, nodeIndex) => <div className={styles.visualNode} key={label}><span>0{nodeIndex + 1}</span><b>{label}</b><i>↗</i></div>)}</div>
                    </div>
                    <div className={styles.visualFoot}><span>INTERFACE</span><b>→</b><span>LOGIC</span><b>→</b><span>DATA</span></div>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
        <p className={styles.disclaimer}>Project descriptions reflect my role and the work represented in each case study.</p>
      </div>
    </section>
  );
};
