'use client'
import React, { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import SectionHeading from '@/components/ui/sectionHeading'
import ProjectCard from '@/components/projectCard'
import { projectsData } from '@/data/projects'
import styles from './portfolio.module.css'

const ease = [0.16, 1, 0.3, 1]

const description = 'Selected B2B SaaS work — from leading the product design of a full ATS platform to shipping a 0→1 launch end to end. Product thinking first, AI-native, and taken all the way to real frontend code in close collaboration with engineering.'

const sortedProjects = [...projectsData].sort((a, b) => (a.order ?? a.id) - (b.order ?? b.id))
const categories = ['All', ...new Set(sortedProjects.map(({ category }) => category))]

// isPage: full Works page (h1 intro + category filter). Otherwise the home section.
const Portfolio = ({ isPage = false }) => {
    const [category, setCategory] = useState('All')
    const projects = category === 'All' ? sortedProjects : sortedProjects.filter(project => project.category === category)

    return (
        <section id="portfolio" className={isPage ? styles.page : 'section'}>
            <div className="container">
                {isPage ? (
                    <SectionHeading as="h1" size="page" eyebrow="Work" title="Works & Projects">
                        <p>{description}</p>
                    </SectionHeading>
                ) : (
                    <SectionHeading eyebrow="Selected work" title="Products I’ve designed" mutedTitle="and shipped.">
                        <p>{description}</p>
                    </SectionHeading>
                )}

                {isPage && (
                    <div className={styles.filters} role="group" aria-label="Filter by category">
                        {categories.map((item) => {
                            const count = item === 'All' ? sortedProjects.length : sortedProjects.filter(p => p.category === item).length
                            return (
                                <button
                                    key={item}
                                    type="button"
                                    className={styles.filter}
                                    aria-pressed={item === category}
                                    onClick={() => setCategory(item)}
                                >
                                    {item === category && (
                                        <motion.span layoutId="filter-active" className={styles.filterBg} transition={{ duration: 0.5, ease }} />
                                    )}
                                    <span className={styles.filterLabel}>{item} <sup>{count}</sup></span>
                                </button>
                            )
                        })}
                    </div>
                )}

                <motion.ul layout className={styles.grid}>
                    <AnimatePresence mode="popLayout">
                        {projects.map((project, index) => (
                            <motion.li
                                key={project.id}
                                layout
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.96 }}
                                viewport={{ once: true, amount: 0.15 }}
                                transition={{ duration: 0.9, ease, delay: (index % 2) * 0.1 }}
                            >
                                <ProjectCard {...project} />
                            </motion.li>
                        ))}
                    </AnimatePresence>
                </motion.ul>
            </div>
        </section>
    )
}

export default Portfolio
