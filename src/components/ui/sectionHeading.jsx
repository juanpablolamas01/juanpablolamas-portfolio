import React from 'react'
import RevealText from '@/components/animations/revealText'
import SlideUp from '@/components/animations/slideUp'
import styles from './sectionHeading.module.css'

// Eyebrow + big title (+ optional intro text and action on the right).
// `as="h1"` and size="page" turn it into the intro of an inner page.
const SectionHeading = ({ eyebrow, title, mutedTitle, children, action, as = 'h2', size = 'section' }) => {
    const segments = [{ text: title }]
    if (mutedTitle) segments.push({ text: mutedTitle, className: styles.muted })

    return (
        <div className={`${styles.heading} ${styles[size]}`}>
            <div className={styles.main}>
                {eyebrow && (
                    <SlideUp>
                        <p className="eyebrow">{eyebrow}</p>
                    </SlideUp>
                )}
                <RevealText as={as} className={styles.title} segments={segments} />
            </div>
            {(children || action) && (
                <SlideUp delay={3}>
                    <div className={styles.aside}>
                        {children && <div className={styles.text}>{children}</div>}
                        {action}
                    </div>
                </SlideUp>
            )}
        </div>
    )
}

export default SectionHeading
