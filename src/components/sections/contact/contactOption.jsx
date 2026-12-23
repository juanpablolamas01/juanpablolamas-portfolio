import React from 'react'
import { RiArrowRightUpLine } from '@remixicon/react'
import SlideUp from '@/components/animations/slideUp'
import CopyEmail from '@/components/ui/copyEmail'
import LocalTime from '@/components/localTime'
import { site } from '@/data/site'
import styles from './contactOption.module.css'

const channels = [
    { label: 'Email', value: site.email, href: `mailto:${site.email}` },
    { label: 'LinkedIn', value: 'in/juanpablolamas', href: site.linkedin, external: true },
    { label: 'Phone', value: '+598 96467184', href: 'tel:+59896467184' },
]

// Big, clickable rows — one per contact channel
const ContactOption = () => {
    return (
        <div>
            <ul className={styles.list}>
                {channels.map(({ label, value, href, external }, index) => (
                    <li key={label}>
                        <SlideUp delay={index + 1}>
                            <a
                                href={href}
                                className={styles.row}
                                {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
                            >
                                <span className={styles.label}>{label}</span>
                                <span className={styles.value}>{value}</span>
                                <span className={styles.arrow} aria-hidden="true"><RiArrowRightUpLine size={28} /></span>
                            </a>
                        </SlideUp>
                    </li>
                ))}
                <li>
                    <SlideUp delay={4}>
                        <div className={styles.row}>
                            <span className={styles.label}>Based in</span>
                            <span className={styles.value}>
                                {site.location} <span className={styles.time}>· <LocalTime timeZone={site.timeZone} /></span>
                            </span>
                        </div>
                    </SlideUp>
                </li>
            </ul>
            <SlideUp delay={5}>
                <div className={styles.copy}>
                    <span>Prefer to copy it?</span>
                    <CopyEmail />
                </div>
            </SlideUp>
        </div>
    )
}

export default ContactOption
