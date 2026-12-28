import React from 'react'
import Link from 'next/link'
import { RiArrowLeftLine } from '@remixicon/react'
import RevealText from '@/components/animations/revealText'
import SlideUp from '@/components/animations/slideUp'
import ParallaxImage from '@/components/animations/parallaxImage'
import SectionNav from './sectionNav'
import Reveal from './reveal'
import { Block, Todo } from './blocks'
import styles from './caseStudy.module.css'

const tones = { alt: styles.toneAlt, dark: styles.toneDark }

// Data-driven case study layout. Renders `project.caseStudy` from src/data/projects.js:
// { summary, meta: [{ label, value, todo? }], sections: [{ id, nav, title, intro?, tone?, blocks: [...] }] }
// Block types live in ./blocks.jsx.
const CaseStudy = ({ project }) => {
    const { summary, meta = [], sections = [] } = project.caseStudy

    return (
        <>
            <header className={`container ${styles.wrap} ${styles.hero}`}>
                <SlideUp>
                    <Link href="/works" className={styles.back}><RiArrowLeftLine size={16} aria-hidden="true" /> All work</Link>
                </SlideUp>
                <SlideUp>
                    <p className={`eyebrow ${styles.heroEyebrow}`}>{project.subtitle}</p>
                </SlideUp>
                <RevealText as="h1" className={styles.heroTitle} segments={[{ text: project.title }]} />
                {summary && (
                    <SlideUp delay={3}>
                        <p className={styles.summary}>{summary}</p>
                    </SlideUp>
                )}
                <dl className={styles.meta}>
                    {meta.map(({ label, value, todo }, i) => (
                        <SlideUp key={label} delay={i + 4}>
                            <div>
                                <dt>{label}</dt>
                                <dd>{value}</dd>
                                <Todo text={todo} />
                            </div>
                        </SlideUp>
                    ))}
                </dl>
            </header>

            <div className={`container ${styles.wrap}`}>
                <ParallaxImage
                    src={project.coverImage || project.mainImage}
                    alt={project.title}
                    width={1920}
                    height={1249}
                    className={styles.cover}
                    priority
                />
            </div>

            <div className={styles.sections}>
                <SectionNav items={sections.map(({ id, nav, title }) => ({ id, label: nav || title }))} />

                {sections.map((section, i) => (
                    <section
                        key={section.id}
                        id={section.id}
                        className={`${styles.section} ${tones[section.tone] || ''}`}
                        aria-label={section.nav || section.title}
                    >
                        <div className={`container ${styles.wrap}`}>
                            <header className={styles.sectionHead}>
                                <Reveal as="p" className={styles.sectionEyebrow}>
                                    <span>{String(i + 1).padStart(2, '0')}</span>
                                    {section.nav || section.title}
                                </Reveal>
                                <RevealText as="h2" className={styles.sectionTitle} segments={[{ text: section.title }]} />
                                {section.intro && <Reveal as="p" className={styles.sectionIntro}>{section.intro}</Reveal>}
                            </header>
                            <div className={styles.blocks}>
                                {section.blocks.map((block, j) => <Block key={j} block={block} />)}
                            </div>
                        </div>
                    </section>
                ))}
            </div>
        </>
    )
}

export default CaseStudy
