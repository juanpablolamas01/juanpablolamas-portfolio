import React from 'react'
import { companies } from '@/data/companies'
import styles from './companies.module.css'

const Companies = () => {
    return (
        <div className={styles.companies}>
            <p className={styles.label}>Companies I’ve worked with</p>
            <ul className={styles.list}>
                {companies.map(({ name, logo, width, height }) => (
                    <li key={name}>
                        <span
                            role="img"
                            aria-label={name}
                            className={styles.logo}
                            style={{ '--logo': `url(${logo})`, aspectRatio: `${width} / ${height}` }}
                        />
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Companies
