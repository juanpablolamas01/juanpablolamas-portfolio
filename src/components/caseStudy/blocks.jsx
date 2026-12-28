import React from 'react'
import Image from 'next/image'
import { RiArrowRightLine, RiCheckLine } from '@remixicon/react'
import InfiniteCarousel from '@/components/InfiniteCarousel'
import Reveal from './reveal'
import styles from './caseStudy.module.css'

// TODO placeholders from the data are visible while developing and stripped from production builds
const SHOW_TODOS = process.env.NODE_ENV !== 'production'
const pad = (n) => String(n).padStart(2, '0')
const visible = (items = []) => items.filter((item) => SHOW_TODOS || !item.todo || item.title || item.value)

export const Todo = ({ text, className = '' }) =>
    SHOW_TODOS && text ? (
        <p className={`${styles.todo} ${className}`}><strong>TODO</strong> {text}</p>
    ) : null

const BlockTitle = ({ children }) => (children ? <h3 className={styles.blockTitle}>{children}</h3> : null)

const Figure = ({ src, alt, caption, width = 1920, height = 1249, sizes = '(max-width: 1200px) 100vw, 1120px' }) => (
    <figure className={styles.figure}>
        <div className={styles.frame}>
            <Image src={src} alt={alt} width={width} height={height} sizes={sizes} />
        </div>
        {caption && <figcaption>{caption}</figcaption>}
    </figure>
)

// ---------- block types ----------

const Text = ({ paragraphs = [], lead }) => (
    <Reveal className={styles.text}>
        {lead && <p className={styles.lead}>{lead}</p>}
        {paragraphs.map((p, i) => <p key={i}>{p}</p>)}
    </Reveal>
)

const List = ({ items = [] }) => (
    <Reveal as="ul" className={styles.list}>
        {items.map((item, i) => <li key={i}>{item.replace(/^-\s*/, '')}</li>)}
    </Reveal>
)

// Challenge / what I did / result: the 30-second read at the top of a case
const Glance = ({ items = [] }) => (
    <div className={styles.glance}>
        {items.map(({ label, text }, i) => (
            <Reveal key={label} index={i} className={styles.glanceItem}>
                <p className={styles.kicker}><span>{pad(i + 1)}</span>{label}</p>
                <p>{text}</p>
            </Reveal>
        ))}
    </div>
)

const Stats = ({ title, items = [], compact }) => (
    <div>
        <BlockTitle>{title}</BlockTitle>
        <div className={`${styles.stats} ${compact ? styles.statsCompact : ''}`}>
            {visible(items).map((item, i) => (
                <Reveal key={i} index={i} className={`${styles.stat} ${item.todo && !item.value ? styles.isTodo : ''}`}>
                    {item.value ? (
                        <>
                            <p className={styles.statValue}>{item.value}</p>
                            <p className={styles.statLabel}>{item.label}</p>
                        </>
                    ) : (
                        <Todo text={item.todo} className={styles.todoBare} />
                    )}
                </Reveal>
            ))}
        </div>
    </div>
)

// Generic card grid: challenges, insights, features, collaborators. `variant: "check"` for outcome lists.
const Cards = ({ title, items = [], numbered, columns = 3, variant }) => (
    <div>
        <BlockTitle>{title}</BlockTitle>
        <div className={styles.cards} style={{ '--cols': columns }}>
            {visible(items).map((item, i) => (
                <Reveal key={i} index={i} className={`${styles.card} ${variant === 'check' ? styles.cardCheck : ''}`}>
                    {numbered && <span className={styles.cardNum}>{pad(i + 1)}</span>}
                    {variant === 'check' && <span className={styles.cardIcon}><RiCheckLine size={16} aria-hidden="true" /></span>}
                    {item.title && <p className={styles.cardTitle}>{item.title}</p>}
                    {item.text && <p className={styles.cardText}>{item.text}</p>}
                    <Todo text={item.todo} />
                </Reveal>
            ))}
        </div>
    </div>
)

// Insight / quote callout. `variant: "quote"` renders it as a large pull quote.
const Callout = ({ label, text, attribution, variant }) => (
    <Reveal as="aside" className={`${styles.callout} ${variant === 'quote' ? styles.quote : ''}`}>
        {label && <p className={styles.calloutLabel}>{label}</p>}
        <blockquote>
            <p>{text}</p>
            {attribution && <footer>{attribution}</footer>}
        </blockquote>
    </Reveal>
)

// Before → after diagram
const Compare = ({ before, after }) => (
    <div className={styles.compare}>
        {[before, after].map((side, i) => (
            <React.Fragment key={i}>
                {i === 1 && (
                    <Reveal index={1} className={styles.compareArrow} aria-hidden="true">
                        <RiArrowRightLine size={22} />
                    </Reveal>
                )}
                <Reveal index={i * 2} className={`${styles.compareSide} ${i === 1 ? styles.compareAfter : ''}`}>
                    <p className={styles.compareLabel}>{side.label}</p>
                    <ul>
                        {side.items.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                </Reveal>
            </React.Fragment>
        ))}
    </div>
)

const Decisions = ({ items = [] }) => (
    <div className={styles.decisions}>
        {items.map((item, i) => (
            <Reveal key={item.title} index={i % 2} className={styles.decision}>
                <p className={styles.decisionNum}>Decision {pad(i + 1)}</p>
                <h3 className={styles.decisionTitle}>{item.title}</h3>
                <dl>
                    {item.why && (<div><dt>Why</dt><dd>{item.why}</dd></div>)}
                    {item.tradeoff && (<div><dt>Trade-off</dt><dd>{item.tradeoff}</dd></div>)}
                </dl>
                <Todo text={item.todo} />
            </Reveal>
        ))}
    </div>
)

const Timeline = ({ items = [] }) => (
    <ol className={styles.timeline}>
        {items.map((item, i) => (
            <Reveal as="li" key={i} className={styles.step}>
                <p className={styles.stepWhen}>{item.when}</p>
                <div className={styles.stepBody}>
                    <p className={styles.stepTitle}>{item.title}</p>
                    {item.text && <p className={styles.stepText}>{item.text}</p>}
                </div>
            </Reveal>
        ))}
    </ol>
)

const Media = (props) => (
    <Reveal variant="media" className={styles.media}>
        <Figure {...props} />
    </Reveal>
)

const Gallery = ({ images = [], columns = 2 }) => (
    <div className={styles.gallery} style={{ '--cols': columns }}>
        {images.map((img, i) => (
            <Reveal key={img.src} index={i} variant="media">
                <Figure {...img} sizes={`(max-width: 860px) 100vw, ${Math.round(1120 / columns)}px`} />
            </Reveal>
        ))}
    </div>
)

// Two columns: copy on one side, an image or a nested block (stats, cards) on the other
const Split = ({ eyebrow, title, text = [], list, media, aside, reverse, todo }) => (
    <div className={`${styles.split} ${reverse ? styles.splitReverse : ''}`}>
        <Reveal className={styles.splitCopy}>
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            {title && <h3 className={styles.splitTitle}>{title}</h3>}
            <div className={styles.text}>
                {text.map((p, i) => <p key={i}>{p}</p>)}
            </div>
            {list && (
                <ul className={styles.list}>
                    {list.map((item) => <li key={item}>{item}</li>)}
                </ul>
            )}
            <Todo text={todo} />
        </Reveal>
        <div className={styles.splitAside}>
            {media && (
                <Reveal variant="media" index={1}>
                    <Figure {...media} sizes="(max-width: 860px) 100vw, 700px" />
                </Reveal>
            )}
            {aside && <Block block={aside} />}
        </div>
    </div>
)

const Carousel = ({ images }) => (
    <Reveal variant="media" className={styles.media}>
        <InfiniteCarousel images={images} />
    </Reveal>
)

const registry = {
    text: Text,
    paragraph: ({ text }) => <Text paragraphs={[text]} />, // legacy shape
    list: List,
    glance: Glance,
    stats: Stats,
    cards: Cards,
    callout: Callout,
    compare: Compare,
    decisions: Decisions,
    timeline: Timeline,
    media: Media,
    image: Media, // legacy shape
    gallery: Gallery,
    split: Split,
    carousel: Carousel,
    todo: ({ text }) => <Todo text={text} />,
}

export const Block = ({ block }) => {
    const Component = registry[block.type]
    return Component ? <Component {...block} /> : null
}
