"use client";

import { useEffect, useRef, useState } from "react";
import { Heading, Text } from "@once-ui-system/core";
import styles from "./StatsSection.module.scss";

const stats = [
  { value: "Nearly 4 years", label: "Professional experience" },
  { value: "3", label: "Upwork projects completed" },
  { value: "5.0 / 5.0", label: "Client ratings across projects" },
  { value: "Both", label: "Full-time & freelance work" },
];

export const StatsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const currentRef = sectionRef.current;
    if (!currentRef) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) setIsVisible(true);
      },
      { threshold: 0.2 },
    );

    observer.observe(currentRef);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className={`${styles.statsSection} luxuryStats`}>
      <div className={styles.container}>
        <div className={`${styles.header} luxuryStatsHeader ${isVisible ? styles.visible : ""}`}>
          <Heading as="h2" variant="heading-strong-xl" className={styles.title}>
            Experience, with proof.
          </Heading>
          <Text variant="body-default-l" onBackground="neutral-weak" className={styles.subtitle}>
            Professional product development, alongside independently delivered client work.
          </Text>
        </div>

        <div className={`${styles.statsGrid} luxuryStatsGrid`}>
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`${styles.statCard} luxuryStatsCard ${isVisible ? styles.visible : ""}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`${styles.number} luxuryStatsNumber`}>{stat.value}</div>
              <Text variant="body-default-m" onBackground="neutral-weak" className={`${styles.label} luxuryStatsLabel`}>
                {stat.label}
              </Text>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
