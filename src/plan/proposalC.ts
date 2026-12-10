import { D, DOOR, T_S, T_W, existingWindows } from './common'
import { CEILING, LST, underL, type LStairCalc } from './stair'
import { lStair } from './lstair'
import { SACADA, cw, f2, hallRoom, nw, r2, sharedDoors, sharedWalls, suiteFurniture, suiteRooms } from './suite'
import type { Plan } from './types'

/**
 * Porta do Quarto 2: a do antigo Quarto 3, no corredor (a da antiga sala, junto à entrada, fecha-se).
 * Dobradiça a norte do vão; a folha abre para norte, para dentro do quarto (contra o roupeiro).
 * O vão atual (3,07–3,77) alarga 10 cm para norte.
 */
const Q2_DOOR = { hingeY: r2(3.77 - DOOR.w), w: DOOR.w }
/** O roupeiro ocupa toda a parede do corredor a norte da porta (incluindo o vão da antiga sala, já fechado). */
const WARDROBE = { y: 0, h: Q2_DOOR.hingeY }
/** Cama do Quarto 2, sem mesinhas de cabeceira: encosta à parede da W1 para deixar passagem entre ela e o roupeiro, até à porta. */
const Q2_BED = { w: 2, h: 2 }

/**
 * WC partilhado. A porta é a do WC atual, de batente: abre para dentro e para norte (dobradiça no aro norte).
 * O duche fica em frente a quem entra, ao fundo da faixa sul, e o lavatório a meio entre ele e a porta. A sanita suspensa fica na
 * parede norte, no canto do corredor, virada para o lavatório: por cima só passam os últimos degraus. Um murete fecha
 * os arrumos debaixo dos degraus mais baixos e acaba no alinhamento do duche.
 */
export const WC_C = {
  /** Dobradiça a norte do vão; a folha abre para dentro do WC. O vão atual (5,17–5,87) alarga para norte. */
  door: { hingeY: r2(5.87 - DOOR.w), w: DOOR.w },
  /** Murete dos arrumos. */
  store: { x: 2.05, w: 0.15, h: 1.2 },
  /** Pré-parede do autoclismo, a toda a parede norte: vai do murete à parede do corredor. */
  prewall: { d: 0.15, h: 1.2 },
  /** Sanita: eixo a `axis` da parede do corredor; d é o que sai da pré-parede. */
  toilet: { axis: 0.5, d: 0.55, w: 0.4 },
  /** Lavatório na parede sul, a meio entre o duche e a parede da porta. */
  sink: { w: 0.45, d: 0.42 },
}

/** Escada em leque a sul da janela W1, a arrancar da cozinha; o Quarto 2 fica com a N1 e a W1. */
export function buildProposalC(s: LStairCalc): Plan {
  const { xTop, bandY, w } = s
  const q2Y = bandY - 0.1
  const bandEnd = bandY + w
  const wcX = w + 0.1
  const wcW = 3.43 - wcX
  const wcH = D - bandY
  const stripY = bandEnd + 0.1
  const st = WC_C.store
  const pre = WC_C.prewall
  const showerX1 = st.x + st.w
  const toiletX = 3.43 - WC_C.toilet.axis - WC_C.toilet.w / 2
  const toiletY1 = bandY + pre.d + WC_C.toilet.d
  const sinkX = (showerX1 + 3.43 - WC_C.sink.w) / 2
  const wcRects = [
    { x: showerX1, y: bandY, w: 3.43 - showerX1, h: stripY - bandY },
    { x: wcX, y: stripY, w: wcW, h: D - stripY },
  ]

  return {
    ceiling: CEILING,
    floorRaise: 0.1,
    dimensions: [
      { x1: 0, y1: -0.8, x2: 3.43, y2: -0.8 },
      { x1: 3.6, y1: -0.8, x2: 4.83, y2: -0.8 },
      { x1: 5.0, y1: -0.8, x2: 8.46, y2: -0.8 },
      { x1: -0.8, y1: 0, x2: -0.8, y2: q2Y },
      { x1: -0.8, y1: bandY, x2: -0.8, y2: D },
      { x1: 9.25, y1: 0, x2: 9.25, y2: 2.85 },
      { x1: 9.25, y1: 2.95, x2: 9.25, y2: D },
    ],
    rooms: [
      {
        id: 'quarto2',
        name: 'Quarto 2',
        rects: [{ x: 0, y: 0, w: 3.43, h: q2Y }],
        tone: 'bed',
        label: { x: 1.42, y: 1.3 },
        area: r2(3.43 * q2Y),
        dims: `3,43 × ${f2(q2Y)}`,
        note: `Fica com a antiga sala e quase todo o Quarto 3: 3,43 × ${f2(q2Y)} m, com as janelas N1 e W1; a parede sul fica a 10 cm do aro da W1. Cama de 200×200 com a cabeceira nessa parede sul (a nova), encostada à parede poente, por baixo da W1, e sem mesinhas de cabeceira: do lado do roupeiro ficam ${f2(2.83 - Q2_BED.w)} m de passagem até à porta; secretária na parede norte, sob a N1, e roupeiro de ${f2(WARDROBE.h)} m a toda a parede do corredor, da fachada norte até à porta. Fecha-se a porta da antiga sala (junto à entrada); fica a do antigo Quarto 3, no corredor, alargada para ${f2(Q2_DOOR.w)} m.`,
      },
      {
        id: 'escada',
        name: 'Escada',
        rects: [{ x: 0, y: bandY, w, h: D - bandY }],
        tone: 'stair',
        label: { x: w / 2, y: bandEnd + 0.34 },
        area: r2(w * (D - bandY)),
        dims: `${f2(w)} × ${f2(D - bandY)}`,
        note: `Escada de ${s.risers} degraus e ${f2(w)} m de largura, com leque em vez de patamar. Arranca da cozinha, pelo vão atual alargado para ${f2(w)} m, sobe ${s.treads1} degraus junto à fachada e vira para nascente com ${s.winders} degraus em leque no canto de ${f2(w)} × ${f2(w)} m. O 2.º lanço, de ${s.treads2 + 1} degraus, passa por cima do WC e chega ao sótão a ${f2(LST.xMax - xTop)} m da parede do corredor, com ${f2(s.roofAtTop)} m a meio da escada e ${f2(s.roofAtTopNorth)} m do lado do quarto.`,
      },
      {
        id: 'wc',
        name: 'WC partilhado',
        rects: wcRects,
        tone: 'bath',
        label: { x: 2.52, y: stripY + 0.25 },
        area: r2(wcRects.reduce((a, r) => a + r.w * r.h, 0)),
        dims: `${f2(wcW)} × ${f2(wcH)}`,
        note: `No sítio do WC atual, com a mesma porta para o corredor, alargada para ${f2(WC_C.door.w)} m e de batente (abre para dentro e para norte). Quem entra fica de frente para o duche, ao fundo da faixa sul (${f2(showerX1 - wcX)} × ${f2(D - stripY)} m, com o pé-direito todo), e tem o lavatório na parede sul, a meio entre o duche e a parede da porta (${f2(sinkX - showerX1)} m de cada lado). A sanita suspensa fica na parede norte (a do Quarto 2), no canto do corredor, virada para o lavatório e com o eixo a ${f2(WC_C.toilet.axis)} m da parede do corredor: por cima só passam os últimos degraus (${f2(underL(s, toiletX + 0.01))} a ${f2(CEILING)} m de altura). O autoclismo vai numa pré-parede de ${f2(pre.d)} m a toda a parede norte, até ${f2(pre.h)} m. Aberta, a folha da porta fica a ${f2(WC_C.door.hingeY - toiletY1)} m da frente da sanita: leva batente para não passar dos 90°. Um murete de ${f2(st.w)} m, até ${f2(st.h)} m, fecha os arrumos debaixo dos degraus mais baixos; entre ele e a sanita fica um recanto de ${f2(toiletX - showerX1)} m (${f2(underL(s, showerX1 + 0.01))} a ${f2(underL(s, toiletX - 0.01))} m de altura) para um móvel baixo ou o cesto da roupa. Sem janela: extração mecânica.`,
      },
      {
        id: 'arrumos',
        name: 'Arrumos',
        rects: [{ x: w, y: bandY, w: st.x - w, h: w }],
        tone: 'service',
        label: { x: (w + st.x) / 2, y: bandY + 0.21 },
        area: r2((st.x - w) * w),
        dims: `${f2(st.x - w)} × ${f2(w)}`,
        note: `Debaixo dos degraus mais baixos do 2.º lanço, com ${f2(underL(s, w + 0.01))} a ${f2(underL(s, st.x - 0.01))} m de altura. Fica atrás do murete do WC e abre por cima dele, do lado do WC: dá para o papel, as toalhas e os produtos de limpeza. Se der mais jeito, pode abrir antes para o Quarto 2, com uma porta baixa na parede sul do quarto.`,
      },
      hallRoom(
        `A entrada principal fica como está. Fecham-se a porta da antiga sala (junto à entrada) e as dos antigos Quartos 1 e 2, e abre-se a porta nova da suite, junto ao closet. A do antigo Quarto 3 passa a ser a do Quarto 2 e a do antigo WC continua a ser a do WC (de batente, a abrir para dentro e para norte); as duas alargam 10 cm. As portas interiores têm todas folhas de ${f2(DOOR.w)} × ${f2(DOOR.h)} m.`,
      ),
      ...suiteRooms,
    ],
    walls: [
      { x: 0, y: 2.04, w: 3.43, h: 0.17, kind: 'demolish' },
      { x: 0, y: 4.65, w: 3.43, h: 0.16, kind: 'demolish' },
      { x: 1.66, y: 4.81, w: 0.1, h: 1.51, kind: 'demolish' },
      ...sharedWalls,
      { x: -T_W, y: D, w: T_W, h: T_S, kind: 'existing' },
      { x: 0, y: D, w: 0.46, h: T_S, kind: 'demolish' },
      { x: w, y: D, w: 1.2 - w, h: T_S, kind: 'infill' },
      { x: 1.2, y: D, w: 2.66, h: T_S, kind: 'existing' },

      cw(3.43, 0, 0.69),
      cw(3.43, 0.69, 1.39, 'infill'),
      cw(3.43, 1.39, Q2_DOOR.hingeY),
      cw(3.43, Q2_DOOR.hingeY, 3.07, 'demolish'),
      cw(3.43, 3.77, WC_C.door.hingeY),
      cw(3.43, WC_C.door.hingeY, 5.17, 'demolish'),
      cw(3.43, 5.87, D),

      nw(0, q2Y, 3.43, 0.1),
      nw(w, bandEnd, 0.1, D - bandEnd),
      nw(wcX, bandEnd, showerX1 - wcX, 0.1),
      { x: showerX1, y: bandEnd, w: xTop - showerX1, h: 0.1, kind: 'new', overhead: true },
      { x: st.x, y: bandY, w: st.w, h: w, kind: 'new', low: st.h },
      { x: showerX1, y: bandY, w: 3.43 - showerX1, h: pre.d, kind: 'new', low: pre.h },
    ],
    doors: [
      ...sharedDoors,
      { type: 'swing', hinge: { x: 3.43, y: Q2_DOOR.hingeY }, width: Q2_DOOR.w, along: 's', into: 'w', h: DOOR.h },
      { type: 'swing', hinge: { x: 3.43, y: WC_C.door.hingeY }, width: WC_C.door.w, along: 's', into: 'w', h: DOOR.h },
      { type: 'opening', x: 0, y: D + T_S / 2, length: w, orientation: 'h' },
    ],
    windows: [
      ...existingWindows,
      { x: SACADA.x, y: D, w: SACADA.w, h: T_S, orientation: 'h', kind: 'new', label: 'Janela de sacada', sill: 0, head: SACADA.head },
    ],
    furniture: [
      // Cabeceira na parede sul nova, encostada à parede poente (W1).
      { x: 0, y: q2Y - Q2_BED.h, w: Q2_BED.w, h: Q2_BED.h, kind: 'bed', label: '200×200', headSouth: true },
      // Secretária na parede norte, sob a N1.
      { x: 1.12, y: 0, w: 1.17, h: 0.6, kind: 'desk', label: 'Secret.' },
      { x: 2.83, y: WARDROBE.y, w: 0.6, h: WARDROBE.h, kind: 'wardrobe', label: 'Roupeiro' },

      { x: wcX, y: stripY, w: showerX1 - wcX, h: D - stripY, kind: 'shower', label: 'Duche' },
      { x: toiletX, y: bandY, w: WC_C.toilet.w, h: toiletY1 - bandY, kind: 'toilet', back: 'n' },
      { x: sinkX, y: D - WC_C.sink.d, w: WC_C.sink.w, h: WC_C.sink.d, kind: 'sink' },

      ...suiteFurniture,
    ],
    stair: { ...lStair(s), underFill: { x0: w, x1: st.x, y: bandY, h: w } },
    ceilingOpenings: [
      { x: 0, y: bandY, w: xTop, h: w },
      { x: 0, y: bandEnd, w, h: s.yOpen - bandEnd },
    ],
  }
}
