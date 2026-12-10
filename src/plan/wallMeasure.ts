import { D, W } from './common'
import { horizontalWall, m } from './setout'
import type { Wall } from './types'

const eps = 0.01
const near = (u: number, v: number) => Math.abs(u - v) < eps

/** Troço medido de uma parede: de a a b ao longo do eixo, entre lo e hi na espessura. */
export type WallSpan = {
  horizontal: boolean
  lo: number
  hi: number
  a: number
  b: number
  /** Lado da etiqueta: para dentro da casa nas paredes exteriores, para o lado do rato nas interiores. */
  side: 1 | -1
  note?: string
}

const span = (w: Wall) =>
  horizontalWall(w)
    ? { horizontal: true, lo: w.y, hi: w.y + w.h, a: w.x, b: w.x + w.w }
    : { horizontal: false, lo: w.x, hi: w.x + w.w, a: w.y, b: w.y + w.h }

/** Bocados que se desenham iguais: na planta final, a parede existente, a nova e o enchimento são todos parede. */
const look = (w: Wall, works: boolean) =>
  w.glassBlock ? 'glass' : w.overhead ? 'overhead' : w.low ? `low ${w.low}` : works || w.kind === 'demolish' ? w.kind : 'wall'

/**
 * O que se mede ao passar o rato na parede i: o troço contínuo, juntando os bocados iguais que se tocam na mesma linha.
 * Nas paredes exteriores mede-se a face interior e, na planta final, só entre as paredes que lhe encostam
 * (por cima do Quarto 2, a parede norte tem os 3,43 m do quarto).
 */
export function measureWall(walls: Wall[], i: number, p: { x: number; y: number }, works: boolean): WallSpan | null {
  const w = walls[i]
  const s = span(w)
  const k = look(w, works)
  const same = walls.filter((o) => look(o, works) === k).map(span).filter((o) => o.horizontal === s.horizontal && near(o.lo, s.lo) && near(o.hi, s.hi))
  let { a, b } = s
  for (let grew = true; grew; ) {
    grew = false
    for (const o of same)
      if (o.a < b + eps && o.b > a - eps && (o.a < a - 1e-9 || o.b > b + 1e-9)) {
        a = Math.min(a, o.a)
        b = Math.max(b, o.b)
        grew = true
      }
  }

  const note = w.low ? `baixa, até ${m(w.low)} m` : w.overhead ? 'acima da escada' : w.glassBlock ? 'blocos de vidro' : undefined
  const base = { horizontal: s.horizontal, lo: s.lo, hi: s.hi, note }
  const t = s.horizontal ? p.x : p.y
  const across = s.horizontal ? p.y : p.x
  const acrossMax = s.horizontal ? D : W
  const face = s.hi < eps ? 0 : s.lo > acrossMax - eps ? acrossMax : null
  if (face === null) return { ...base, a, b, side: across < (s.lo + s.hi) / 2 ? -1 : 1 }

  let parts: [number, number][] = [[Math.max(a, 0), Math.min(b, s.horizontal ? W : D)]]
  if (!works) {
    const touching = walls
      .filter((o) => o.kind !== 'demolish' && !o.low && !o.overhead)
      .map(span)
      .filter((o) => o.horizontal !== s.horizontal && (near(o.a, face) || near(o.b, face)))
    for (const o of touching) parts = parts.flatMap(([u, v]): [number, number][] => (o.hi <= u + eps || o.lo >= v - eps ? [[u, v]] : [[u, o.lo], [o.hi, v]]))
  }
  parts = parts.filter(([u, v]) => v - u > eps)
  if (!parts.length) return null
  const dist = ([u, v]: [number, number]) => (t < u ? u - t : t > v ? t - v : 0)
  const [pa, pb] = parts.reduce((best, q) => (dist(q) < dist(best) ? q : best))
  return { ...base, a: pa, b: pb, side: face === 0 ? 1 : -1 }
}
