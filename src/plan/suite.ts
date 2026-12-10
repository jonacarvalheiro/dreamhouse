import { D, DOOR, T_S, W, exteriorSides, northWallSegments } from './common'
import type { Door, Furniture, Room, Wall } from './types'

export const cw = (x: number, y0: number, y1: number, kind: Wall['kind'] = 'existing'): Wall => ({ x, y: y0, w: 0.17, h: y1 - y0, kind })
export const nw = (x: number, y: number, w: number, h: number): Wall => ({ x, y, w, h, kind: 'new' })

export const r2 = (v: number) => Math.round(v * 100) / 100
export const f2 = (v: number) => v.toFixed(2).replace('.', ',')

/** Janela de sacada nova a sul da suite, perto do canto: ficam 0,20 m de parede até à parede nascente. */
export const SACADA = { x: r2(W - 0.2 - 1.2), w: 1.2, head: 2.15 }

/** Face poente da janela N2: a parede entre o closet e o WC alinha com ela e segue direita até ao quarto. */
const WIN_X = 6.12
const WALL_T = 0.1
/** Face poente dessa parede. */
const WALL_X = WIN_X - WALL_T
const CLOSET_X = 5.0
/** Largura livre do closet, entre o corredor e a parede da janela. */
const CLOSET_W = WALL_X - CLOSET_X
const WC_W = W - WIN_X
/** Fundo do closet e do WC, até à parede do quarto. */
const DEPTH = 2.85

/**
 * Porta da suite: nova, na parede do corredor, na esquina do closet com o quarto (a do antigo Quarto 2 fecha-se).
 * Dobradiça a norte: aberta, a folha fica encostada à ponta do roupeiro do closet e deixa livre a passagem para o quarto.
 */
const SUITE_DOOR = { y: 2.6, w: DOOR.w }
/** Porta de correr embutida closet→WC na ponta sul da parede da janela, encostada à parede do quarto; a folha recolhe para norte. */
export const WCS_DOOR = { y: r2(DEPTH - DOOR.w), w: DOOR.w }
/** Duche no canto sudeste: entre ele e a porta do WC fica a passagem. */
export const WCS_SHOWER = { w: 1.4, h: 1.2 }
/** Lavatório na parede poente (a do closet), com o espelho por cima: acaba antes da caixa da porta de correr (y 1,25) e deixa 0,40 m até ao canto da janela. */
export const WCS_SINK = { y: 0.4, w: 0.8, d: 0.5 }

/** Corredor, suite, closet e WC privativo: iguais nas propostas. */
export const hallRoom = (note: string): Room => ({
  id: 'hall',
  name: 'Corredor',
  rects: [{ x: 3.6, y: 0, w: 1.23, h: D }],
  tone: 'circ',
  label: { x: 4.215, y: 2.6 },
  area: 7.77,
  dims: '1,23 × 6,32',
  note: `${note} A porta de entrada passa a ter as dobradiças do lado nascente e abre encostada à parede do closet da suite, onde não há porta.`,
})

export const suiteRooms: Room[] = [
  {
    id: 'closet',
    name: 'Closet',
    rects: [{ x: CLOSET_X, y: 0, w: CLOSET_W, h: DEPTH }],
    tone: 'closet',
    label: { x: CLOSET_X + CLOSET_W / 2, y: 1.4 },
    area: r2(CLOSET_W * DEPTH),
    dims: `${f2(CLOSET_W)} × ${f2(DEPTH)}`,
    note: `Faixa entre a parede do corredor e a janela N2: ${f2(CLOSET_W)} m de largura. Roupeiro de 0,55 m na parede poente, com passagem de ${f2(CLOSET_W - 0.55)} m. Abre para o quarto a toda a largura, sem porta, mesmo ao lado da porta da suite. A porta do WC é de correr embutida, na ponta sul da parede direita (alinhada com a janela): fica logo à entrada, vindo do quarto.`,
  },
  {
    id: 'wcsuite',
    name: 'WC privativo',
    rects: [{ x: WIN_X, y: 0, w: WC_W, h: DEPTH }],
    tone: 'bath',
    label: { x: WIN_X + WC_W / 2, y: 1.0 },
    area: r2(WC_W * DEPTH),
    dims: `${f2(WC_W)} × ${f2(DEPTH)}`,
    note: `Retângulo a nascente da janela N2, com a parede poente direita da janela até ao quarto. Lavatório de ${f2(WCS_SINK.w)} m nessa parede (a do closet), com o espelho por cima; por baixo da N2 a parede fica livre. Entra-se do closet, junto ao quarto, por uma porta de correr embutida de ${f2(WCS_DOOR.w)} m no canto sudoeste; a folha recolhe para norte. Duche de ${f2(WCS_SHOWER.w)} × ${f2(WCS_SHOWER.h)} m no canto sudeste, a deixar passagem à frente da porta; sanita encostada à fachada nascente, perto do canto norte, virada para o lavatório.`,
  },
  {
    id: 'suite',
    name: 'Quarto suite',
    rects: [{ x: 5.0, y: 2.95, w: 3.46, h: 3.37 }],
    tone: 'bed',
    label: { x: 6.28, y: 5.0 },
    area: r2(3.46 * 3.37),
    dims: '3,46 × 3,37',
    note: `Janela de sacada nova a sul (1,20 × 2,15 m), a ${f2(W - SACADA.x - SACADA.w)} m da parede nascente, e janela nascente atual. A porta do antigo Quarto 2 fecha-se; a nova, de ${f2(SUITE_DOOR.w)} m, fica na parede do corredor, na esquina com o closet. Abre para dentro com a dobradiça a norte e fica encostada à ponta do roupeiro do closet. Cama de 200×200 com a cabeceira na parede do corredor, ao centro, e sem mesinhas de cabeceira: ficam 0,69 m de cada lado, e o lado norte é a passagem da porta para o resto do quarto. Cómoda de 0,90 × 0,45 m na parede do WC, no canto nascente, fora dessa passagem, e cadeirão junto à E1.`,
  },
]

export const sharedWalls: Wall[] = [
  { x: 5.0, y: 3.06, w: 3.46, h: 0.17, kind: 'demolish' },
  ...exteriorSides,
  ...northWallSegments(true),
  { x: 4.55, y: D, w: W + 0.36 - 4.55, h: T_S, kind: 'existing' },
  cw(4.83, 0, 0.69),
  cw(4.83, 0.69, 1.39, 'infill'),
  cw(4.83, 1.39, SUITE_DOOR.y),
  cw(4.83, SUITE_DOOR.y, SUITE_DOOR.y + SUITE_DOOR.w, 'demolish'),
  cw(4.83, SUITE_DOOR.y + SUITE_DOOR.w, 4.41),
  cw(4.83, 4.41, 5.11, 'infill'),
  cw(4.83, 5.11, D),
  // Parede do quarto só no WC: o closet fica aberto para o quarto.
  nw(WALL_X, DEPTH, W - WALL_X, 0.1),
  // Parede direita da janela, até à porta de correr do WC (que vai até à parede do quarto).
  nw(WALL_X, 0, WALL_T, WCS_DOOR.y),
]

export const sharedDoors: Door[] = [
  { type: 'swing', hinge: { x: 4.72, y: 0 }, width: 0.95, along: 'w', into: 's' },
  { type: 'swing', hinge: { x: 5.0, y: SUITE_DOOR.y }, width: SUITE_DOOR.w, along: 's', into: 'e', h: DOOR.h },
  { type: 'opening', x: CLOSET_X, y: DEPTH + 0.05, length: CLOSET_W, orientation: 'h' },
  { type: 'sliding', x: WALL_X + WALL_T / 2, y: WCS_DOOR.y, length: WCS_DOOR.w, orientation: 'v', pocket: true, h: DOOR.h },
  { type: 'opening', x: 3.86, y: D + T_S / 2, length: 0.69, orientation: 'h' },
]

export const suiteFurniture: Furniture[] = [
  { x: CLOSET_X, y: 0.05, w: 0.55, h: DEPTH - 0.35, kind: 'wardrobe', label: 'Roupeiro' },

  { x: WIN_X, y: WCS_SINK.y, w: WCS_SINK.d, h: WCS_SINK.w, kind: 'sink', label: 'Lavatório' },
  // Costas na fachada nascente, virada a poente; eixo a 0,50 m da parede norte.
  { x: W - 0.7, y: 0.3, w: 0.7, h: 0.4, kind: 'toilet', back: 'e' },
  { x: W - WCS_SHOWER.w, y: DEPTH - WCS_SHOWER.h, w: WCS_SHOWER.w, h: WCS_SHOWER.h, kind: 'shower', label: 'Duche' },

  // Cabeceira na parede do corredor, ao centro; sem mesinhas de cabeceira.
  { x: 5.0, y: 2.95 + (3.37 - 2) / 2, w: 2, h: 2, kind: 'bed', label: '200×200', headWest: true },
  // Na parede do WC, no canto nascente: a poente, ao longo da cama, passa-se da porta para o resto do quarto (0,60 m na esquina da cama).
  { x: W - 0.9, y: 2.95, w: 0.9, h: 0.45, kind: 'generic', label: 'Cómoda' },
  // Junto à E1, a norte das folhas da sacada.
  { x: 7.7, y: 4.55, w: 0.7, h: 0.7, kind: 'generic', label: 'Cadeirão' },
]
