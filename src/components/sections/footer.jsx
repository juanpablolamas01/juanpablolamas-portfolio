'use client'
import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { RiArrowRightUpLine, RiArrowUpLine, RiMailLine } from '@remixicon/react'
import RevealText from '@/components/animations/revealText'
import SlideUp from '@/components/animations/slideUp'
import Pill from '@/components/ui/pill'
import CopyEmail from '@/components/ui/copyEmail'
import LocalTime from '@/components/localTime'
import { menuList } from '@/data/menu'
import { site } from '@/data/site'
import styles from './footer.module.css'

const Footer = () => {
    const pathName = usePathname()
    const year = new Date().getFullYear()
    const showCta = pathName !== '/contact'

    return (
        <footer className={styles.footer}>
            {showCta && (
                <div className={`container ${styles.cta}`}>
                    <SlideUp>
                        <p className="eyebrow">Let’s work together</p>
                    </SlideUp>
                    <RevealText
                        as="h2"
                        className={styles.title}
                        segments={[
                            { text: 'Looking for a Senior Product Designer who can take products' },
                            { text: 'from strategy to shipped code?', className: styles.muted },
                        ]}
                    />
                    <SlideUp delay={3}>
                        <p className={styles.text}>I’m open to full-time remote roles at product-led and AI-native B2B SaaS companies. If that sounds like your team, let’s talk.</p>
                    </SlideUp>
                    <SlideUp delay={4}>
                        <div className={styles.actions}>
                            <Pill href={`mailto:${site.email}`} icon={<RiMailLine size={18} />}>Email me</Pill>
                            <CopyEmail />
                            <Pill href={site.linkedin} variant="outline" target="_blank" rel="noopener noreferrer" icon={<RiArrowRightUpLine size={18} />} direction="upRight">LinkedIn</Pill>
                        </div>
                    </SlideUp>
                </div>
            )}

            <div className={`container ${styles.bottom}`}>
                <p>© {year} {site.name}</p>
                <nav aria-label="Footer">
                    <ul>
                        {menuList.map(({ id, label, path }) => (
                            <li key={id}><Link href={path}>{label}</Link></li>
                        ))}
                        <li><a href={site.cv} download>CV</a></li>
                    </ul>
                </nav>
                <p className={styles.local}>
                    {site.city} <LocalTime timeZone={site.timeZone} className={styles.time} />
                </p>
                <a href="#" className={styles.top} onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
                    Back to top <RiArrowUpLine size={16} aria-hidden="true" />
                </a>
            </div>
        </footer>
    )
}

export default Footer
