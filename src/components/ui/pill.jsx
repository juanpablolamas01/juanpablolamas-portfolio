import React from 'react'
import Link from 'next/link'
import styles from './pill.module.css'

// Rounded CTA. variant: "solid" | "outline" — direction: where the icon nudges on hover
const Pill = ({ href, variant = 'solid', icon, direction = 'right', children, ...props }) => {
    return (
        <Link href={href} className={`${styles.pill} ${styles[variant]}`} {...props}>
            <span>{children}</span>
            {icon && <span className={`${styles.icon} ${styles[direction]}`} aria-hidden="true">{icon}</span>}
        </Link>
    )
}

export default Pill
