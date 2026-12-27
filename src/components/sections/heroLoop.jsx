'use client'
import React, { useEffect, useRef, useState } from 'react'
import s from './heroLoop.module.css'

/*
 * Hero visual: the product journey as a conductor line, filmed by a panning camera.
 * Six isometric illustrations sit along one line (goal → strategy → flows & systems →
 * AI behavior → code → shipped). Each step lights up when it is centred, the line draws
 * out to the right, and the camera pans to the next step while a cursor rides along and
 * clicks it. After the shipped payoff the scene fades and starts again from the goal.
 *
 * Everything runs on one CSS clock (--cycle). The timeline lives in heroLoop.module.css:
 * keep STEP / CYCLE here in sync with it. JS only pauses the animations off-screen.
 */

const STEP = 2.3 // seconds per step: arrive, light up, draw the line, pan
const CYCLE = 14.7 // 6 steps + fade back to the start (must match --cycle)

const STEPS = ['Business goal', 'Strategy', 'Flows & systems', 'AI behavior', 'Code', 'Shipped']
const LABEL = 'The product journey, step by step: business goal, strategy, flows and systems, AI behavior, code, and the shipped product, then back to the next goal.'

const LAYOUTS = {
    desktop: { w: 440, h: 245, cx: 220, cy: 140, sp: 220, u: 33, font: 9.5 },
    mobile: { w: 360, h: 200, cx: 180, cy: 116, sp: 175, u: 20, font: 10 },
}

const delay = (t) => ({ animationDelay: `${t.toFixed(2)}s` })
const at = (k, offset = 0) => delay(k * STEP + offset)
const cx = (...names) => names.filter(Boolean).join(' ')
const r1 = (n) => Math.round(n * 10) / 10

/* ---------- isometric primitives ---------- */

// World (X, Y, Z) → screen: X runs right-down, Y left-down, Z up
const P = (X, Y, Z) => [r1(0.866 * (X - Y)), r1(0.5 * (X + Y) - Z)]
const poly = (pts) => `M${pts.map((p) => p.join(' ')).join('L')}Z`
const path = (pts) => `M${pts.map((p) => p.join(' ')).join('L')}`

// Box from corner (x, y, z) with size (a, b, c); `tone` picks base or accent styling
const Box = ({ x, y, z, a, b, c, tone, hidden = false }) => {
    const x1 = x + a
    const y1 = y + b
    const zt = z + c
    return (
        <>
            <path className={s[`${tone}Top`]} d={poly([P(x, y, zt), P(x1, y, zt), P(x1, y1, zt), P(x, y1, zt)])} />
            <path className={s[`${tone}Left`]} d={poly([P(x, y1, z), P(x1, y1, z), P(x1, y1, zt), P(x, y1, zt)])} />
            <path className={s[`${tone}Right`]} d={poly([P(x1, y, z), P(x1, y1, z), P(x1, y1, zt), P(x1, y, zt)])} />
            {hidden && tone === 'base' && (
                <path className={s.hiddenEdge} d={[path([P(x, y, z), P(x1, y, z)]), path([P(x, y, z), P(x, y1, z)]), path([P(x, y, z), P(x, y, zt)])].join('')} />
            )}
        </>
    )
}

// Circle of radius r lying flat at height z, centred on (X, Y)
const FlatRing = ({ r, z = 0, X = 0, Y = 0, className, style }) => {
    const [px, py] = P(X, Y, z)
    return <ellipse className={className} style={style} cx={px} cy={py} rx={r1(r * 1.2247)} ry={r1(r * 0.7071)} />
}

/* ---------- one illustration per step (u = unit, drawn around the floor point 0,0) ---------- */

// Business goal: a target and a flag on a plinth
const Goal = ({ u, tone }) => {
    const top = 0.5 * u
    const pole = [P(0.15 * u, 0.15 * u, top), P(0.15 * u, 0.15 * u, 2.7 * u)]
    const flag = [P(0.15 * u, 0.15 * u, 2.7 * u), P(1.15 * u, 0.15 * u, 2.35 * u), P(0.15 * u, 0.15 * u, 2.0 * u)]
    return (
        <>
            <Box x={-0.95 * u} y={-0.95 * u} z={0} a={1.9 * u} b={1.9 * u} c={top} tone={tone} />
            <FlatRing r={0.72 * u} z={top} className={s[`${tone}Line`]} />
            <FlatRing r={0.4 * u} z={top} className={s[`${tone}Line`]} />
            <path className={s[`${tone}Pole`]} d={path(pole)} />
            <path className={s[`${tone}Flag`]} d={poly(flag)} />
        </>
    )
}

// Strategy: branching paths across a plane, one of them chosen
const STRAT = { start: [0.95, 0.95], split: [0.3, 0.3], chosen: [-0.45, -1.05], others: [[-1.05, -0.2], [-1.0, 0.6]] }
const Strategy = ({ u, tone }) => {
    const z = 0.14 * u
    const pt = ([x, y]) => P(x * u, y * u, z)
    return (
        <>
            <Box x={-1.35 * u} y={-1.35 * u} z={0} a={2.7 * u} b={2.7 * u} c={z} tone={tone} />
            {tone === 'base' && (
                <>
                    <path className={s.route} d={[path([pt(STRAT.start), pt(STRAT.split), pt(STRAT.chosen)]), ...STRAT.others.map((o) => path([pt(STRAT.split), pt(o)]))].join('')} />
                    {STRAT.others.map((o) => <FlatRing key={o.join()} X={o[0] * u} Y={o[1] * u} z={z} r={0.1 * u} className={s.routeEnd} />)}
                    <FlatRing X={STRAT.start[0] * u} Y={STRAT.start[1] * u} z={z} r={0.12 * u} className={s.routeStart} />
                </>
            )}
            {/* pin on the chosen destination */}
            <path className={s[`${tone}Pole`]} d={path([pt(STRAT.chosen), P(STRAT.chosen[0] * u, STRAT.chosen[1] * u, z + 0.9 * u)])} />
            <circle className={s[`${tone}Pin`]} cx={P(STRAT.chosen[0] * u, STRAT.chosen[1] * u, z + 0.9 * u)[0]} cy={P(STRAT.chosen[0] * u, STRAT.chosen[1] * u, z + 0.9 * u)[1]} r={r1(0.14 * u)} />
        </>
    )
}

// Flows & systems: three standing screens linked into a flow
const FLOW_X = [-2.05, -0.5, 1.05]
const Flows = ({ u, tone }) => {
    const y = -0.3 * u
    const b = 0.08 * u
    const z0 = 0.35 * u
    const a = 1.0 * u
    const c = 1.3 * u
    const mid = z0 + 0.62 * u
    return (
        <>
            {FLOW_X.map((fx) => {
                const x = fx * u
                const yf = y + b
                return (
                    <g key={fx}>
                        <Box x={x} y={y} z={z0} a={a} b={b} c={c} tone={tone} />
                        {/* screen inset + one content bar on the face */}
                        <path className={s[`${tone}Line`]} d={poly([P(x + 0.14 * u, yf, z0 + 0.16 * u), P(x + 0.86 * u, yf, z0 + 0.16 * u), P(x + 0.86 * u, yf, z0 + 1.12 * u), P(x + 0.14 * u, yf, z0 + 1.12 * u)])} />
                        <path className={s[`${tone}Line`]} d={path([P(x + 0.28 * u, yf, z0 + 0.88 * u), P(x + 0.62 * u, yf, z0 + 0.88 * u)])} />
                    </g>
                )
            })}
            {FLOW_X.slice(0, 2).map((fx) => {
                const from = P((fx + 1.0) * u, y + b / 2, mid)
                const to = P((fx + 1.55) * u, y + b / 2, mid)
                return <path key={fx} className={s[`${tone}Link`]} d={path([from, to])} />
            })}
        </>
    )
}

// AI behavior: a chip with decision rays
const Chip = ({ u, tone }) => {
    const z0 = 0.3 * u
    const h = 0.28 * u
    const pins = [-0.5, -0.17, 0.17, 0.5]
    const pinZ = z0 + h / 2
    return (
        <>
            <FlatRing r={1.45 * u} z={0} className={s.aiRing} />
            {tone === 'base' && (
                <path
                    className={s.pins}
                    d={[
                        ...pins.map((p) => path([P(p * u, 0.8 * u, pinZ), P(p * u, 1.08 * u, pinZ)])),
                        ...pins.map((p) => path([P(0.8 * u, p * u, pinZ), P(1.08 * u, p * u, pinZ)])),
                    ].join('')}
                />
            )}
            <Box x={-0.8 * u} y={-0.8 * u} z={z0} a={1.6 * u} b={1.6 * u} c={h} tone={tone} />
            <Box x={-0.42 * u} y={-0.42 * u} z={z0 + h} a={0.84 * u} b={0.84 * u} c={0.14 * u} tone={tone} />
        </>
    )
}

// Code: a block with </> carved into its face, and a brick on top
const Code = ({ u, tone }) => {
    const yf = 0.55 * u
    const g = (pts) => path(pts.map(([x, z]) => P(x * u, yf, z * u)))
    return (
        <>
            <Box x={-1.0 * u} y={-0.55 * u} z={0} a={2.0 * u} b={1.1 * u} c={1.1 * u} tone={tone} />
            <Box x={-0.55 * u} y={-0.55 * u} z={1.1 * u} a={1.0 * u} b={0.6 * u} c={0.42 * u} tone={tone} />
            <path
                className={s[`${tone}Glyph`]}
                d={[g([[-0.42, 0.78], [-0.7, 0.55], [-0.42, 0.32]]), g([[-0.12, 0.26], [0.12, 0.84]]), g([[0.42, 0.78], [0.7, 0.55], [0.42, 0.32]])].join('')}
            />
        </>
    )
}

// Shipped: the platform (the product box itself is animated separately so it can rise)
const Platform = ({ u, tone }) => (
    <>
        <Box x={-1.35 * u} y={-1.35 * u} z={0} a={2.7 * u} b={2.7 * u} c={0.22 * u} tone={tone} />
        <FlatRing r={0.95 * u} z={0.22 * u} className={s[`${tone}Line`]} />
    </>
)

const Product = ({ u, tone }) => {
    const e = 1.1 * u
    const z = 0.55 * u
    return (
        <>
            <Box x={-e / 2} y={-e / 2} z={z} a={e} b={e} c={e} tone={tone} hidden />
            {/* packing tape across the lid */}
            <path className={s[`${tone}Line`]} d={path([P(0, -e / 2, z + e), P(0, e / 2, z + e), P(0, e / 2, z + e * 0.6)])} />
        </>
    )
}

const ILLUSTRATIONS = [Goal, Strategy, Flows, Chip, Code, Platform]

/* ---------- boxed caption ---------- */

const Tag = ({ x, y, label, index, font: f, glowClass, glowStyle }) => {
    const th = r1(f * 1.9)
    const sq = r1(f * 0.5)
    const idxW = f * 0.6 * 2 + 5
    const tw = Math.round(6 + sq + 5 + idxW + label.length * f * 0.52 + 7)
    const x0 = Math.round(x - tw / 2)
    const y0 = r1(y - th / 2)
    const base = r1(y + f * 0.35)
    return (
        <g>
            <rect className={s.tag} x={x0} y={y0} width={tw} height={th} />
            <rect className={s.tagSquare} x={x0 + 6} y={r1(y - sq / 2)} width={sq} height={sq} />
            <text className={s.tagIndex} x={r1(x0 + 6 + sq + 5)} y={base} style={{ fontSize: f * 0.9 }}>{index}</text>
            <text className={s.tagText} x={r1(x0 + 6 + sq + 5 + idxW)} y={base} style={{ fontSize: f }}>{label}</text>
            <g className={glowClass} style={glowStyle}>
                <rect className={s.tagActive} x={x0} y={y0} width={tw} height={th} />
                <rect className={s.accentFill} x={x0 + 6} y={r1(y - sq / 2)} width={sq} height={sq} />
            </g>
        </g>
    )
}

/* ---------- the scene ---------- */

const Scene = ({ variant }) => {
    const L = LAYOUTS[variant]
    const { u, sp } = L
    const id = (name) => `hl-${variant}-${name}`
    const last = STEPS.length - 1
    const captionY = r1(L.cy + 1.35 * u + 24)

    // cursor: clicks the step a little above its centre, then rides the line halfway to the next one
    const click = [r1(L.cx + 0.35 * u), r1(L.cy - 1.05 * u)]
    const lead = [r1(sp / 2 - 0.35 * u), r1(1.05 * u + 2)]

    const renderStep = (label, k) => {
        const Art = ILLUSTRATIONS[k]
        const isLast = k === last
        const activeClass = isLast ? s.activeLast : cx(s.loop, s.active)
        const activeStyle = isLast ? undefined : at(k)
        const liftClass = isLast ? undefined : cx(s.loop, s.lift)
        const x = L.cx + k * sp
        return (
            <g key={k} transform={`translate(${x} 0)`}>
                <g transform={`translate(0 ${L.cy})`}>
                    {isLast && <ellipse className={s.shipGlow} cx="0" cy={r1(-0.25 * u)} rx={r1(2.1 * u)} ry={r1(1.2 * u)} fill={`url(#${id('glow')})`} />}
                    <g className={liftClass} style={activeStyle}>
                        {!isLast && <ellipse className={activeClass} style={activeStyle} cx="0" cy={r1(-0.6 * u)} rx={r1(2 * u)} ry={r1(1.5 * u)} fill={`url(#${id('glow')})`} />}
                        <Art u={u} tone="base" />
                        <g className={activeClass} style={activeStyle}>
                            <Art u={u} tone="accent" />
                        </g>

                        {/* step-specific moments */}
                        {k === 0 && <FlatRing r={0.72 * u} z={0.5 * u} className={cx(s.loop, s.ping, s.accentLine)} style={at(0, 0.3)} />}
                        {k === 1 && (
                            <path
                                className={cx(s.loop, s.draw, s.routeChosen)}
                                style={at(1, 0.2)}
                                d={path([STRAT.start, STRAT.split, STRAT.chosen].map(([a, b]) => P(a * u, b * u, 0.14 * u)))}
                                pathLength="1"
                            />
                        )}
                        {k === 2 &&
                            FLOW_X.slice(0, 2).map((fx, j) => {
                                const from = P((fx + 1.0) * u, -0.26 * u, 0.97 * u)
                                const to = P((fx + 1.55) * u, -0.26 * u, 0.97 * u)
                                return (
                                    <circle
                                        key={fx}
                                        className={cx(s.loop, s.travel, s.accentFill)}
                                        style={{ ...at(2, 0.25 + j * 0.35), '--dx': `${r1(to[0] - from[0])}px`, '--dy': `${r1(to[1] - from[1])}px` }}
                                        cx={from[0]}
                                        cy={from[1]}
                                        r="2.4"
                                    />
                                )
                            })}
                        {k === 3 && <Fork u={u} />}
                        {isLast && (
                            <>
                                <g className={s.rise}>
                                    <Product u={u} tone="base" />
                                    <g className={s.activeLast}>
                                        <Product u={u} tone="accent" />
                                    </g>
                                </g>
                                {[-0.5, 0.15, 0.6].map((dx, j) => (
                                    <circle key={dx} className={cx(s.loop, s.particle, s.accentFill)} style={delay(5 * STEP + 0.5 + j * 0.35)} cx={r1(dx * u)} cy={r1(-1.9 * u)} r="1.8" />
                                ))}
                            </>
                        )}
                    </g>
                </g>
                <Tag
                    x={0}
                    y={captionY}
                    label={label}
                    index={`0${k + 1}`}
                    font={L.font}
                    glowClass={activeClass}
                    glowStyle={activeStyle}
                />
            </g>
        )
    }

    return (
        <svg className={cx(s.svg, s[variant])} viewBox={`0 0 ${L.w} ${L.h}`} aria-hidden="true" focusable="false">
            <defs>
                <radialGradient id={id('glow')}>
                    <stop offset="0" stopColor="var(--color-accent)" stopOpacity=".2" />
                    <stop offset="1" stopColor="var(--color-accent)" stopOpacity="0" />
                </radialGradient>
            </defs>

            {/* viewfinder: a faint centre guide and corner brackets around the framed step */}
            <g className={cx(s.guides, s.introFade)}>
                <line x1={L.cx} y1={r1(L.cy - 2.9 * u)} x2={L.cx} y2={r1(captionY - 16)} />
                <path
                    className={s.brackets}
                    d={(() => {
                        const x0 = r1(L.cx - 2.9 * u)
                        const x1 = r1(L.cx + 2.9 * u)
                        const y0 = r1(L.cy - 3.2 * u)
                        const y1 = r1(captionY + 16)
                        const l = 10
                        return `M${x0} ${y0 + l}V${y0}H${x0 + l}M${x1 - l} ${y0}H${x1}V${y0 + l}M${x1} ${y1 - l}V${y1}H${x1 - l}M${x0 + l} ${y1}H${x0}V${y1 - l}`
                    })()}
                />
            </g>

            {/* the camera: the whole strip pans left one step at a time, then fades back to the start */}
            <g className={s.reset}>
                <g className={s.pan} style={{ '--sp': `${sp}px` }}>
                    {/* conductor line: dashed guide for the whole journey, drawn solid step by step */}
                    <path className={s.guideLine} d={`M${L.cx - sp} ${L.cy}H${L.cx + (last + 1) * sp}`} />
                    {STEPS.slice(0, last).map((_, k) => (
                        <path key={k} className={cx(s.conductor, s[`segment${k}`])} d={`M${L.cx + k * sp} ${L.cy}H${L.cx + (k + 1) * sp}`} />
                    ))}
                    {STEPS.map(renderStep)}
                </g>

                {/* cursor: rides with the camera and clicks each step as it arrives */}
                <g transform={`translate(${click[0]} ${click[1]})`}>
                    <g className={s.pointer} style={{ '--lx': `${lead[0]}px`, '--ly': `${lead[1]}px` }}>
                        <circle className={cx(s.ripple, s.accentStroke)} r="7" />
                        <path className={s.cursor} d="M0 0L0 15.5L4.3 11.6L7.1 17.9L9.9 16.7L7.1 10.5L12.6 10.5Z" />
                    </g>
                </g>
            </g>
        </svg>
    )
}

// AI behavior: two decision rays grow from the chip; one is chosen, the other fades
const Fork = ({ u }) => {
    const origin = [0, r1(-0.72 * u)]
    const left = [r1(-1.35 * u), r1(-2.2 * u)]
    const right = [r1(1.35 * u), r1(-2.2 * u)]
    const end = (p, className) => <path className={className} d={`M${p[0]} ${r1(p[1] - 4)}L${p[0] + 4} ${p[1]}L${p[0]} ${r1(p[1] + 4)}L${p[0] - 4} ${p[1]}Z`} />
    return (
        <g className={cx(s.loop, s.forkGrow)} style={{ ...at(3, 0.15), transformOrigin: `${origin[0]}px ${origin[1]}px` }}>
            <g className={cx(s.loop, s.forkReject)} style={at(3, 0.15)}>
                <path className={s.ray} d={path([origin, left])} />
                {end(left, s.rayEnd)}
            </g>
            <path className={s.ray} d={path([origin, right])} />
            {end(right, s.rayEnd)}
            <g className={cx(s.loop, s.forkChosen)} style={at(3, 0.15)}>
                <path className={s.rayChosen} d={path([origin, right])} />
                {end(right, s.accentFill)}
            </g>
        </g>
    )
}

const HeroLoop = ({ className }) => {
    const ref = useRef(null)
    const [paused, setPaused] = useState(false)

    // Pause every animation while the hero is off-screen; they all pause together, so they stay in sync
    useEffect(() => {
        const el = ref.current
        if (!el) return
        const io = new IntersectionObserver(([entry]) => setPaused(!entry.isIntersecting))
        io.observe(el)
        return () => io.disconnect()
    }, [])

    return (
        <div
            ref={ref}
            role="img"
            aria-label={LABEL}
            className={cx(s.stage, paused && s.paused, className)}
            style={{ '--cycle': `${CYCLE}s` }}
        >
            <Scene variant="desktop" />
            <Scene variant="mobile" />
        </div>
    )
}

export default HeroLoop
