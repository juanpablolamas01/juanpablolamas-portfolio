'use client'
import React, { useEffect, useRef, useState } from 'react'
import styles from './sectionNav.module.css'

// Segment navigation for case studies.
// - Desktop (≥1200px): a fixed tick rail on the left edge; the active segment shows its label.
// - Smaller screens: a sticky, horizontally scrollable bar under the site header.
// The active segment is whichever section crosses a thin line at 40% of the viewport height.
const SectionNav = ({ items }) => {
    const [active, setActive] = useState(null)
    const barRef = useRef(null)

    useEffect(() => {
        const sections = items.map(({ id }) => document.getElementById(id)).filter(Boolean)
        const io = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) setActive(entry.target.id)
            })
        }, { rootMargin: '-40% 0px -59% 0px' })
        sections.forEach((s) => io.observe(s))

        // Hide the rail above the first section and below the last one
        const onScroll = () => {
            const first = sections[0]?.getBoundingClientRect()
            const last = sections[sections.length - 1]?.getBoundingClientRect()
            const line = window.innerHeight * 0.4
            if (!first || !last) return
            if (first.top > line || last.bottom < line) setActive(null)
        }
        window.addEventListener('scroll', onScroll, { passive: true })
        onScroll()
        return () => {
            io.disconnect()
            window.removeEventListener('scroll', onScroll)
        }
    }, [items])

    // Keep the active chip in view inside the mobile bar (scrolls the bar only, never the page)
    useEffect(() => {
        const bar = barRef.current
        const chip = bar?.querySelector(`[data-id="${active}"]`)
        if (!bar || !chip) return
        bar.scrollTo({ left: chip.offsetLeft - 16, behavior: 'smooth' })
    }, [active])

    return (
        <>
            <nav className={styles.rail} data-visible={active ? true : undefined} aria-label="Case study sections">
                <ol>
                    {items.map(({ id, label }) => (
                        <li key={id}>
                            <a href={`#${id}`} aria-current={active === id ? 'true' : undefined}>
                                <i aria-hidden="true" />
                                <span>{label}</span>
                            </a>
                        </li>
                    ))}
                </ol>
            </nav>

            <nav className={styles.bar} aria-label="Case study sections">
                <ol ref={barRef}>
                    {items.map(({ id, label }, i) => (
                        <li key={id}>
                            <a href={`#${id}`} data-id={id} aria-current={active === id ? 'true' : undefined}>
                                <span className={styles.num}>{String(i + 1).padStart(2, '0')}</span>
                                {label}
                            </a>
                        </li>
                    ))}
                </ol>
            </nav>
        </>
    )
}

export default SectionNav
