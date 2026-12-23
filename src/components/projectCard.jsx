import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { RiArrowRightUpLine } from '@remixicon/react'
import styles from './projectCard.module.css'

const ProjectCard = ({ id, src, title, client, year, category }) => {
    return (
        <Link href={`/single-project/${id}`} className={styles.card}>
            <div className={styles.media}>
                <Image
                    src={src}
                    alt=""
                    width={1920}
                    height={1249}
                    sizes="(max-width: 860px) 100vw, 50vw"
                    className={styles.image}
                />
                <span className={styles.arrow} aria-hidden="true"><RiArrowRightUpLine size={22} /></span>
            </div>
            <div className={styles.body}>
                <p className={styles.meta}>
                    <span>{client}</span>
                    <span aria-hidden="true">·</span>
                    <span>{year}</span>
                </p>
                <h3 className={styles.title}>{title}</h3>
                <span className={styles.tag}>{category}</span>
            </div>
        </Link>
    )
}

export default ProjectCard
