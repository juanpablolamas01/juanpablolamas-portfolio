'use client'
import React, { useEffect, useRef, useState } from 'react'
import s from './heroLoop.module.css'

/*
 * Hero visual: the product loop as an isometric orbit.
 * Six stages sit on an orbit around a glowing "product" core, each with its own shape:
 * goal and strategy are flat tiles (thinking), flows are stacked connected planes (systems),
 * AI behavior is a ringed crystal that forks into two paths and picks one, code is stacked
 * blocks and shipped is a cube that rises. A signal travels the orbit and loops back through
 * "Learn"; a "JP" multiplayer cursor rides with it and lands on every stage.
 *
 * Everything runs on one CSS clock: looped animations last CYCLE (or STEP) seconds and are
 * offset with animation-delay. JS only pauses them while the hero is off-screen.
 */

const STEP = 2.4 // seconds per stage (dwell + travel), must match the orbit keyframes
const CYCLE = STEP * 6 // must match --cycle in heroLoop.module.css
const INTRO = 1.6 // the composition has assembled; the signal starts on the first stage

const STEPS = ['Goal', 'Strategy', 'Flows', 'AI behavior', 'Code', 'Shipped']
const LABEL = 'The product loop: business goal, strategy, flows and systems, AI behavior, code, shipped, then learn from the data and start again.'

const LAYOUTS = {
    desktop: { w: 560, h: 530, cx: 280, cy: 265, rx: 212, unit: 30, core: 42, font: 10, coreTag: true, cursor: 1, learn: [-30, 30], aiTagUp: true },
    mobile: { w: 360, h: 280, cx: 180, cy: 140, rx: 130, unit: 18, core: 26, font: 10, coreTag: false, cursor: 0.8, learn: [-19, 23], aiTagUp: false },
}

const ISO = Math.tan(Math.PI / 6) // ellipse ratio of a circle lying on the isometric floor

const delay = (t) => ({ animationDelay: `${t.toFixed(2)}s` })
const at = (k, offset = 0) => delay(INTRO + k * STEP + offset)
const cx = (...names) => names.filter(Boolean).join(' ')
const r1 = (n) => Math.round(n * 10) / 10

/* ---------- isometric primitives ---------- */

// World (X, Y, Z) → screen: X runs right-down, Y left-down, Z up
const P = (X, Y, Z) => [r1(0.866 * (X - Y)), r1(0.5 * (X + Y) - Z)]
const poly = (pts) => `M${pts.map((p) => p.join(' ')).join('L')}Z`
const line = (a, b) => `M${a.join(' ')}L${b.join(' ')}`

// Box from corner (x, y, z) with size (a, b, c); `tone` picks the base or accent styling
const Box = ({ x, y, z, a, b, c, tone, hidden = false }) => {
    const x1 = x + a
    const y1 = y + b
    const zt = z + c
    return (
        <>
            <path className={s[`${tone}Top`]} d={poly([P(x, y, zt), P(x1, y, zt), P(x1, y1, zt), P(x, y1, zt)])} />
            <path className={s[`${tone}Left`]} d={poly([P(x, y1, z), P(x1, y1, z), P(x1, y1, zt), P(x, y1, zt)])} />
            <path className={s[`${tone}Right`]} d={poly([P(x1, y, z), P(x1, y1, z), P(x1, y1, zt), P(x1, y, zt)])} />
            {/* hidden edges show faintly through the faces, like glass */}
            {hidden && tone !== 'accent' && (
                <path className={s.hiddenEdge} d={[line(P(x, y, z), P(x1, y, z)), line(P(x, y, z), P(x, y1, z)), line(P(x, y, z), P(x, y, zt))].join('')} />
            )}
        </>
    )
}

// Circle of radius r lying flat at height z
const FlatRing = ({ r, z = 0, className }) => {
    const [px, py] = P(0, 0, z)
    return <ellipse className={className} cx={px} cy={py} rx={r1(r * 1.2247)} ry={r1(r * 0.7071)} />
}

/* ---------- one shape per stage (u = unit size) ---------- */

const GoalShape = ({ u, tone }) => (
    <>
        <Box x={-0.62 * u} y={-0.62 * u} z={-0.12 * u} a={1.24 * u} b={1.24 * u} c={0.18 * u} tone={tone} />
        <FlatRing r={0.44 * u} z={0.06 * u} className={s[`${tone}Line`]} />
        <FlatRing r={0.22 * u} z={0.06 * u} className={s[`${tone}Line`]} />
    </>
)

const StrategyShape = ({ u, tone }) => {
    const t = 0.62 * u
    const tiles = [[-0.72, -0.72, 0], [0.1, -0.72, 0], [-0.72, 0.1, 0], [0.1, 0.1, 0.18]]
    return tiles.map(([x, y, lift]) => (
        <Box key={`${x}${y}`} x={x * u} y={y * u} z={(-0.07 + lift) * u} a={t} b={t} c={0.13 * u} tone={tone} />
    ))
}

const FlowsShape = ({ u, tone }) => {
    const a = 1.12 * u
    const x = -0.56 * u
    const levels = [-0.62, -0.06, 0.5].map((z) => z * u)
    const c = 0.07 * u
    const posts = [[x + a, x + a], [x + a, x], [x, x + a]]
    return (
        <>
            <Box x={x} y={x} z={levels[0]} a={a} b={a} c={c} tone={tone} />
            <path className={s[`${tone}Dash`]} d={posts.map(([px, py]) => line(P(px, py, levels[0] + c), P(px, py, levels[2]))).join('')} />
            <Box x={x} y={x} z={levels[1]} a={a} b={a} c={c} tone={tone} />
            <Box x={x} y={x} z={levels[2]} a={a} b={a} c={c} tone={tone} />
        </>
    )
}

// Crystal (octahedron) with its own little orbit ring
const AiShape = ({ u, tone }) => {
    const T = [0, r1(-1.05 * u)]
    const B = [0, r1(0.95 * u)]
    const L = [r1(-0.78 * u), 0]
    const R = [r1(0.78 * u), 0]
    const F = [0, r1(0.45 * u)]
    const K = [0, r1(-0.45 * u)]
    return (
        <>
            <path className={s[`${tone}Top`]} d={poly([T, L, F])} />
            <path className={s[`${tone}Left`]} d={poly([T, F, R])} />
            <path className={s[`${tone}Left`]} d={poly([L, F, B])} />
            <path className={s[`${tone}Right`]} d={poly([F, R, B])} />
            {tone === 'base' && <path className={s.hiddenEdge} d={[line(L, K), line(K, R), line(T, K), line(K, B)].join('')} />}
        </>
    )
}

const CodeShape = ({ u, tone }) => {
    const c = 0.56 * u
    return (
        <>
            <Box x={-c} y={-c / 2} z={-c * 0.9} a={c} b={c} c={c} tone={tone} hidden />
            <Box x={0} y={-c / 2} z={-c * 0.9} a={c} b={c} c={c} tone={tone} hidden />
            <Box x={-c / 2} y={-c / 2} z={c * 0.1} a={c} b={c} c={c} tone={tone} hidden />
        </>
    )
}

const ShippedShape = ({ u, tone }) => {
    const e = 0.95 * u
    return <Box x={-e / 2} y={-e / 2} z={-e / 2} a={e} b={e} c={e} tone={tone} hidden />
}

const SHAPES = [GoalShape, StrategyShape, FlowsShape, AiShape, CodeShape, ShippedShape]

/* ---------- boxed label ---------- */

const Tag = ({ x, y, label, index, font: f, w, glowStyle, introStyle, leader }) => {
    const th = r1(f * 1.9)
    const sq = r1(f * 0.5)
    const idxW = index ? f * 0.6 * 2 + 5 : 0
    const tw = Math.round(6 + sq + 5 + idxW + label.length * f * 0.52 + 7)
    // centred on its anchor, but kept inside the frame
    const x0 = Math.round(Math.min(Math.max(x - tw / 2, 2), w - tw - 2))
    const y0 = r1(y - th / 2)
    const base = r1(y + f * 0.35)
    return (
        <g className={s.introFade} style={introStyle}>
            {leader && <path className={s.leader} d={leader} />}
            <rect className={s.tag} x={x0} y={y0} width={tw} height={th} />
            <rect className={s.tagSquare} x={x0 + 6} y={r1(y - sq / 2)} width={sq} height={sq} />
            {index && <text className={s.tagIndex} x={r1(x0 + 6 + sq + 5)} y={base} style={{ fontSize: f * 0.9 }}>{index}</text>}
            <text className={s.tagText} x={r1(x0 + 6 + sq + 5 + idxW)} y={base} style={{ fontSize: f }}>{label}</text>
            {glowStyle && (
                <g className={cx(s.loop, s.glow)} style={glowStyle}>
                    <rect className={s.tagActive} x={x0} y={y0} width={tw} height={th} />
                    <rect className={s.accentFill} x={x0 + 6} y={r1(y - sq / 2)} width={sq} height={sq} />
                </g>
            )}
        </g>
    )
}

/* ---------- orbit ---------- */

// Something that rides the orbit with the signal: spins on a circle squashed onto the floor,
// then counter-rotates and un-squashes around the riding point so its content stays upright
const Rider = ({ L, children }) => (
    <g transform={`translate(${L.cx} ${L.cy}) scale(1 ${ISO.toFixed(4)})`}>
        <g className={cx(s.loop, s.orbitSpin)} style={delay(INTRO)}>
            <g transform={`translate(${-L.rx} 0)`}>
                <g className={cx(s.loop, s.orbitCounter)} style={delay(INTRO)}>
                    <g transform={`scale(1 ${(1 / ISO).toFixed(4)})`}>{children}</g>
                </g>
            </g>
        </g>
    </g>
)

const Orbit = ({ variant }) => {
    const L = LAYOUTS[variant]
    const u = L.unit
    const ry = L.rx * ISO
    const id = (name) => `hl-${variant}-${name}`
    const onOrbit = (deg) => {
        const t = (deg * Math.PI) / 180
        return [r1(L.cx + L.rx * Math.cos(t)), r1(L.cy + ry * Math.sin(t))]
    }

    // Stages clockwise from the left: 180°, 240°, ... Back stages are smaller (depth).
    // Tags sit above the back and side stages, below the front ones (AI's goes below on mobile).
    const nodes = STEPS.map((label, k) => {
        const [x, y] = onOrbit(180 + k * 60)
        const depth = k === 1 || k === 2 ? 0.86 : k === 0 || k === 3 ? 0.93 : 1
        return { k, label, x, y, depth, back: k === 1 || k === 2, up: k <= 2 || (k === 3 && L.aiTagUp) }
    })

    // Direction chevrons halfway between stages, tangent to the orbit
    const chevrons = [210, 270, 330, 30, 90, 150].map((deg) => {
        const [x, y] = onOrbit(deg)
        const t = (deg * Math.PI) / 180
        const rot = r1((Math.atan2(ry * Math.cos(t), -L.rx * Math.sin(t)) * 180) / Math.PI)
        return { x, y, rot }
    })

    const spokes = nodes.map((n) => {
        const dx = n.x - L.cx
        const dy = n.y - L.cy
        const len = Math.hypot(dx, dy)
        const ux = dx / len
        const uy = dy / len
        const x1 = r1(L.cx + ux * L.core * 1.25)
        const y1 = r1(L.cy + uy * L.core * 1.25)
        const x2 = r1(n.x - ux * u * n.depth * 1.3)
        const y2 = r1(n.y - uy * u * n.depth * 1.3)
        const rot = r1((Math.atan2(uy, ux) * 180) / Math.PI)
        return { ...n, x1, y1, x2, y2, rot }
    })

    const renderNode = (n) => {
        const Shape = SHAPES[n.k]
        const shipped = n.k === 5
        const ai = n.k === 3
        const forkStart = [r1(0.78 * u), 0]
        const forkLen = 1.35 * u
        const forkUp = [r1(forkStart[0] + 0.866 * forkLen), r1(-0.5 * forkLen)]
        const forkDown = [r1(forkStart[0] + 0.866 * forkLen), r1(0.5 * forkLen)]
        const forkOrigin = { transformOrigin: `${forkStart[0]}px 0px` }
        return (
            <g key={n.k} transform={`translate(${n.x} ${n.y}) scale(${n.depth})`}>
                <g className={s.introFromCore} style={{ ...delay(0.25 + n.k * 0.06), '--fx': `${r1((L.cx - n.x) / n.depth)}px`, '--fy': `${r1((L.cy - n.y) / n.depth)}px` }}>
                    {shipped && <ellipse className={cx(s.loop, s.shadow)} style={at(5, -0.25)} cx="0" cy={r1(0.55 * u)} rx={r1(0.95 * u)} ry={r1(0.5 * u)} />}
                    {ai && (
                        <>
                            <FlatRing r={1.2 * u} className={s.aiRing} />
                            {/* the fork: two short paths, one is chosen */}
                            <g className={cx(s.loop, s.forkGrow)} style={{ ...at(3, 0.15), ...forkOrigin }}>
                                <path className={s.forkPath} d={line(forkStart, forkUp)} />
                                <circle className={s.forkEnd} cx={forkUp[0]} cy={forkUp[1]} r="2.5" />
                                <g className={cx(s.loop, s.forkReject)} style={at(3, 0.15)}>
                                    <path className={s.forkPath} d={line(forkStart, forkDown)} />
                                    <circle className={s.forkEnd} cx={forkDown[0]} cy={forkDown[1]} r="2.5" />
                                </g>
                                <g className={cx(s.loop, s.forkChosen)} style={at(3, 0.15)}>
                                    <path className={s.forkPathChosen} d={line(forkStart, forkUp)} />
                                    <circle className={s.accentFill} cx={forkUp[0]} cy={forkUp[1]} r="3" />
                                </g>
                            </g>
                        </>
                    )}
                    <g className={cx(s.loop, shipped ? s.rise : s.lift)} style={at(n.k, -0.25)}>
                        <circle className={cx(s.loop, s.glow)} style={at(n.k, -0.25)} r={u * 2.2} fill={`url(#${id('glow')})`} />
                        <Shape u={u} tone="base" />
                        <g className={cx(s.loop, s.glow)} style={at(n.k, -0.25)}>
                            <Shape u={u} tone="accent" />
                        </g>
                        {ai && (
                            // a satellite circling the crystal's ring
                            <g transform={`scale(1 ${ISO.toFixed(4)})`}>
                                <g className={s.satellite}>
                                    <circle className={s.accentFill} cx={r1(1.2 * u * 1.2247)} cy="0" r="2" />
                                </g>
                            </g>
                        )}
                    </g>
                </g>
            </g>
        )
    }

    const renderTag = (n) => {
        const f = L.font
        const th = f * 1.9
        const dir = n.up ? -1 : 1
        const reach = n.k === 0 || n.k === 1 ? 0.75 : 1.1 // flat tiles are shorter
        const edgeY = n.y + dir * u * n.depth * reach
        const ty = r1(n.y + dir * (u * n.depth * 1.1 + f * 2.2 + th / 2))
        return (
            <Tag
                key={n.k}
                x={n.x}
                y={ty}
                w={L.w}
                font={f}
                label={n.label}
                index={`0${n.k + 1}`}
                introStyle={delay(0.75 + n.k * 0.05)}
                glowStyle={at(n.k, -0.25)}
                leader={`M${n.x} ${r1(edgeY)}V${r1(ty - (dir * th) / 2)}`}
            />
        )
    }

    // "Learn" sits on the way back from shipped to the next goal
    const [lx, ly] = onOrbit(150)
    const learn = { x: r1(lx + L.learn[0]), y: r1(ly + L.learn[1]) }

    return (
        <svg className={cx(s.svg, s[variant])} viewBox={`0 0 ${L.w} ${L.h}`} aria-hidden="true" focusable="false">
            <defs>
                <radialGradient id={id('glow')}>
                    <stop offset="0" stopColor="var(--color-accent)" stopOpacity=".22" />
                    <stop offset="1" stopColor="var(--color-accent)" stopOpacity="0" />
                </radialGradient>
                <radialGradient id={id('coreGlow')}>
                    <stop offset="0" stopColor="var(--color-accent)" stopOpacity=".2" />
                    <stop offset=".45" stopColor="var(--color-accent)" stopOpacity=".07" />
                    <stop offset="1" stopColor="var(--color-accent)" stopOpacity="0" />
                </radialGradient>
            </defs>

            {/* construction guides, drawn out from the centre */}
            <g className={s.guides}>
                <line className={s.introScaleX} style={{ ...delay(0), transformOrigin: `${L.cx}px ${L.cy}px` }} x1="0" y1={L.cy} x2={L.w} y2={L.cy} />
                <line className={s.introScaleY} style={{ ...delay(0.05), transformOrigin: `${L.cx}px ${L.cy}px` }} x1={L.cx} y1="0" x2={L.cx} y2={L.h} />
                <circle className={cx(s.outerRing, s.introFade)} style={delay(0.2)} cx={L.cx} cy={L.cy} r={r1(L.rx + u * 1.6)} />
            </g>

            {/* core glow on the floor plane */}
            <ellipse className={s.breathe} style={delay(0.1)} cx={L.cx} cy={L.cy} rx={L.rx * 1.05} ry={r1(L.rx * 0.75)} fill={`url(#${id('coreGlow')})`} />

            {/* the loop path */}
            <ellipse className={cx(s.orbit, s.introDraw)} style={delay(0.1)} cx={L.cx} cy={L.cy} rx={L.rx} ry={r1(ry)} pathLength="1" />
            <g className={s.introFade} style={delay(0.8)}>
                {chevrons.map((c) => (
                    <path key={`${c.x}-${c.y}`} className={s.chevron} transform={`translate(${c.x} ${c.y}) rotate(${c.rot})`} d="M-2.5 -3L1.5 0L-2.5 3" />
                ))}
            </g>

            {/* the signal travels under the stages */}
            <g className={s.introFade} style={delay(INTRO - 0.4)}>
                <Rider L={L}>
                    <circle className={s.signalHalo} r="10" />
                    <circle className={s.signal} r="4" />
                </Rider>
            </g>

            {/* spokes: the core touches every stage */}
            {spokes.map((p) => (
                <g key={p.k} className={s.introSpoke} style={{ ...delay(0.35 + p.k * 0.04), transformOrigin: `${L.cx}px ${L.cy}px` }}>
                    <path className={s.spoke} d={`M${p.x1} ${p.y1}L${p.x2} ${p.y2}`} />
                    <path className={s.spokeArrow} transform={`translate(${p.x2} ${p.y2}) rotate(${p.rot})`} d="M-3.5 -2.5L0 0L-3.5 2.5" />
                </g>
            ))}

            {nodes.filter((n) => n.back).map(renderNode)}

            {/* product core */}
            <g className={s.introCore} style={delay(0.05)}>
                <circle className={s.coreOrbit} cx={L.cx} cy={L.cy} r={r1(L.core * 1.9)} />
                <g transform={`translate(${L.cx} ${L.cy})`}>
                    <g className={s.float}>
                        <Box x={-L.core / 2} y={-L.core / 2} z={-L.core / 2} a={L.core} b={L.core} c={L.core} tone="core" hidden />
                    </g>
                </g>
                {L.coreTag && (
                    <g>
                        <rect className={s.tag} x={L.cx - 26} y={r1(L.cy + L.core * 1.9 + 8)} width="52" height={r1(L.font * 1.9)} />
                        <text className={s.tagText} x={L.cx} y={r1(L.cy + L.core * 1.9 + 8 + L.font * 1.3)} textAnchor="middle" style={{ fontSize: L.font }}>Product</text>
                    </g>
                )}
            </g>

            {/* sparks from the core out to the active stage */}
            {spokes.map((p) => (
                <circle
                    key={p.k}
                    className={cx(s.loop, s.spark)}
                    style={{ ...at(p.k, 0.05), '--dx': `${r1(p.x2 - p.x1)}px`, '--dy': `${r1(p.y2 - p.y1)}px` }}
                    cx={p.x1}
                    cy={p.y1}
                    r="2.2"
                />
            ))}

            {nodes.filter((n) => !n.back).map(renderNode)}

            {nodes.map(renderTag)}
            <Tag
                x={learn.x}
                y={learn.y}
                w={L.w}
                font={L.font}
                label="Learn"
                introStyle={delay(1.0)}
                glowStyle={at(5, 1.0)}
            />

            {/* "JP" multiplayer cursor: rides with the signal and lands on every stage */}
            <g className={s.introFade} style={delay(INTRO - 0.4)}>
                <Rider L={L}>
                    <g transform={`scale(${L.cursor})`}>
                        <g className={s.hop} style={{ ...delay(INTRO), '--landX': '3px', '--landY': `${r1(-0.55 * u / L.cursor)}px` }}>
                            <circle className={s.ripple} style={delay(INTRO)} r="6" />
                            <path className={s.cursor} d="M0 0L0 13L3.6 9.6L6.2 15L8.4 14L5.8 8.8L10.5 8.5Z" />
                            <rect className={s.accentFill} x="9" y="14" width="18" height="11" rx="5.5" />
                            <text className={s.cursorName} x="18" y="22">JP</text>
                        </g>
                    </g>
                </Rider>
            </g>
        </svg>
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
            style={{ '--cycle': `${CYCLE}s`, '--step': `${STEP}s` }}
        >
            <Orbit variant="desktop" />
            <Orbit variant="mobile" />
        </div>
    )
}

export default HeroLoop
