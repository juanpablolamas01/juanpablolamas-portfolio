'use client'
import React, { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { RiAddLine, RiArrowDownLine } from '@remixicon/react'
import SectionHeading from '@/components/ui/sectionHeading'
import SlideUp from '@/components/animations/slideUp'
import { site } from '@/data/site'
import styles from './resume.module.css'

const experience = [
    { year: '2024 — Present', title: 'Senior Product Designer', institution: 'Geekhunter (US & Brazil)' },
    { year: '2023 — 2024', title: 'Senior UX/UI Designer', institution: 'Howdy.com (US)' },
    { year: '2022 — 2023', title: 'Senior Visual Designer', institution: 'DDB (Uruguay)' },
]

const earlierExperience = [
    { year: '2021 — 2022', title: 'Senior Digital Designer', institution: 'N3xo (Uruguay)' },
    { year: '2020 — 2021', title: 'Social Media Designer', institution: 'Verne (Uruguay)' },
    { year: '2016 — 2019', title: 'Content Creator', institution: 'VIX (US)' },
]

const education = [
    { year: '2025', title: 'JavaScript Developer', institution: 'Coderhouse' },
    { year: '2022', title: 'Web Developer', institution: 'Coderhouse' },
    { year: '2021', title: 'UX/UI Designer', institution: 'Coderhouse' },
    { year: '2010 — 2020', title: 'Architecture Degree', institution: 'FADU — Universidad de la República (Udelar)' },
]

const ease = [0.16, 1, 0.3, 1]

const Resume = () => {
    const [showMore, setShowMore] = useState(false)

    return (
        <section id="resume" className="section">
            <div className="container">
                <SectionHeading
                    eyebrow="Resume"
                    title="Where I’ve been"
                    mutedTitle="so far."
                    action={
                        <a href={site.cv} download className={styles.download}>
                            Download full CV <RiArrowDownLine size={16} aria-hidden="true" />
                        </a>
                    }
                />

                <div className={styles.columns}>
                    <div>
                        <h3 className={styles.heading}>Experience</h3>
                        <ul className={styles.list}>
                            {experience.map((item) => <Row key={item.title} {...item} />)}
                        </ul>
                        <AnimatePresence initial={false}>
                            {showMore && (
                                <motion.ul
                                    className={styles.list}
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.6, ease }}
                                    style={{ overflow: 'hidden' }}
                                >
                                    {earlierExperience.map((item) => <Row key={item.title} {...item} />)}
                                </motion.ul>
                            )}
                        </AnimatePresence>
                        <button type="button" className={styles.more} onClick={() => setShowMore(!showMore)} aria-expanded={showMore}>
                            <span className={`${styles.moreIcon} ${showMore ? styles.moreIconOpen : ''}`} aria-hidden="true"><RiAddLine size={16} /></span>
                            {showMore ? 'Show less' : 'Show earlier experience'}
                        </button>
                    </div>
                    <div>
                        <h3 className={styles.heading}>Education</h3>
                        <ul className={styles.list}>
                            {education.map((item) => <Row key={item.title} {...item} />)}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Resume


const Row = ({ year, title, institution }) => {
    return (
        <li className={styles.row}>
            <SlideUp>
                <div className={styles.rowInner}>
                    <span className={styles.year}>{year}</span>
                    <div>
                        <p className={styles.title}>{title}</p>
                        <p className={styles.institution}>{institution}</p>
                    </div>
                </div>
            </SlideUp>
        </li>
    )
}
