import React from 'react'
import { RiSparkling2Line, RiPencilRuler2Line, RiCodeSSlashLine, RiToolsLine } from '@remixicon/react'
import SlideUp from '@/components/animations/slideUp'
import SectionHeading from '@/components/ui/sectionHeading'
import styles from './skills.module.css'

const skillGroups = [
    {
        id: 1,
        icon: <RiSparkling2Line size={22} />,
        title: 'AI-Native Design & Code',
        highlight: true,
        note: 'My edge: I design AI features for end users — not just use AI to design.',
        items: [
            'Designing AI features for end users (LLM/AI API integration, flow & prompt design)',
            'Prototyping, validating & shipping frontend with Claude Code',
            'AI-assisted, production-ready UI',
            'Working fluently with APIs, env variables & real dev constraints',
        ],
    },
    {
        id: 2,
        icon: <RiPencilRuler2Line size={22} />,
        title: 'Product Design',
        items: [
            'Product strategy & discovery',
            'UX/UI design for B2B SaaS',
            'User research & interviews',
            'Design systems & scalable components',
        ],
    },
    {
        id: 3,
        icon: <RiCodeSSlashLine size={22} />,
        title: 'Design → Code',
        items: [
            'React & Next.js',
            'JavaScript, HTML, CSS / Tailwind',
            'Git workflows & Vercel deploys',
            'Shipping real frontend end to end',
        ],
    },
    {
        id: 4,
        icon: <RiToolsLine size={22} />,
        title: 'Tools',
        items: [
            'Figma & Framer',
            'Spline (3D)',
            'Claude Code / Cursor',
            'Vercel',
        ],
    },
]

const Skills = () => {
    return (
        <section id="skills" className="section section-alt">
            <div className="container">
                <SectionHeading eyebrow="Skills & Toolkit" title="A hybrid profile:" mutedTitle="product, design, and code." />
                <div className={styles.grid}>
                    {skillGroups.map(({ id, icon, title, items, highlight, note }) => (
                        <SlideUp key={id} delay={id}>
                            <article className={`${styles.card} ${highlight ? styles.highlight : ''}`}>
                                <span className={styles.icon} aria-hidden="true">{icon}</span>
                                <h3 className={styles.title}>{title}</h3>
                                {note && <p className={styles.note}>{note}</p>}
                                <ul className={styles.list}>
                                    {items.map((item, index) => <li key={index}>{item}</li>)}
                                </ul>
                            </article>
                        </SlideUp>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Skills
