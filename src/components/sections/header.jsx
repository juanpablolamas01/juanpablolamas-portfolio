'use client'
import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'motion/react'
import { RiArrowDownLine, RiLinkedinFill } from '@remixicon/react'
import { menuList } from '@/data/menu'
import { site } from '@/data/site'
import LocalTime from '@/components/localTime'
import styles from './header.module.css'

const ease = [0.16, 1, 0.3, 1]

const Header = () => {
    const pathName = usePathname()
    const [isScrolled, setIsScrolled] = useState(false)
    const [isOpen, setIsOpen] = useState(false)

    useEffect(() => {
        const onScroll = () => setIsScrolled(window.scrollY > 8)
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    // Close the mobile menu on navigation
    useEffect(() => setIsOpen(false), [pathName])

    // Lock page scroll and allow Escape while the mobile menu is open
    useEffect(() => {
        if (!isOpen) return
        const onKey = (e) => e.key === 'Escape' && setIsOpen(false)
        document.body.style.overflow = 'hidden'
        window.addEventListener('keydown', onKey)
        return () => {
            document.body.style.overflow = ''
            window.removeEventListener('keydown', onKey)
        }
    }, [isOpen])

    const isActive = (path) => pathName === path || pathName.startsWith(`${path}/`)

    return (
        <header className={`${styles.header} ${isScrolled || isOpen ? styles.scrolled : ''}`}>
            <div className={styles.inner}>
                <Link href="/" className={styles.brand}>{site.name}</Link>

                <nav aria-label="Main" className={styles.nav}>
                    <ul>
                        {menuList.map(({ id, label, path }) => (
                            <li key={id}>
                                <Link href={path} className={styles.link} aria-current={isActive(path) ? 'page' : undefined}>{label}</Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className={styles.meta}>
                    <p className={styles.location}>
                        <span className={styles.dot} aria-hidden="true" />
                        Based in {site.city} <span aria-hidden="true">·</span> <LocalTime timeZone={site.timeZone} className={styles.time} />
                    </p>
                    <a href={site.cv} download className={styles.cv}>
                        CV <RiArrowDownLine size={16} aria-hidden="true" />
                    </a>
                    <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className={styles.icon} aria-label="LinkedIn">
                        <RiLinkedinFill size={18} />
                    </a>
                </div>

                <button
                    type="button"
                    className={`${styles.burger} ${isOpen ? styles.burgerOpen : ''}`}
                    aria-label={isOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={isOpen}
                    aria-controls="mobile-menu"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <span /><span />
                </button>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        id="mobile-menu"
                        className={styles.panel}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3, ease }}
                    >
                        <nav aria-label="Mobile">
                            <ul>
                                {menuList.map(({ id, label, path }, index) => (
                                    <motion.li
                                        key={id}
                                        initial={{ opacity: 0, y: 16 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.6, ease, delay: 0.05 * index }}
                                    >
                                        <Link href={path} className={styles.panelLink} aria-current={isActive(path) ? 'page' : undefined}>{label}</Link>
                                    </motion.li>
                                ))}
                            </ul>
                        </nav>
                        <motion.div
                            className={styles.panelFoot}
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, ease, delay: 0.2 }}
                        >
                            <p className={styles.location}>
                                <span className={styles.dot} aria-hidden="true" />
                                Based in {site.city} <span aria-hidden="true">·</span> <LocalTime timeZone={site.timeZone} className={styles.time} />
                            </p>
                            <div className={styles.panelActions}>
                                <a href={site.cv} download className={styles.cv}>
                                    Download CV <RiArrowDownLine size={16} aria-hidden="true" />
                                </a>
                                <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className={styles.cv}>
                                    LinkedIn <RiLinkedinFill size={16} aria-hidden="true" />
                                </a>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    )
}

export default Header
