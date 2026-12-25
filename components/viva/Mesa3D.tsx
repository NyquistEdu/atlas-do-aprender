"use client";
/**
 * Mesa em 3D para a Matemática. As arrumações (a lista completa, com os campos, está em mesa.ts):
 * - "dourado": material dourado (placas de 100, barras de 10 e cubinhos).
 * - "dinheiro": notas e moedas de brinquedo, com o valor escrito e a cor de cada nota do real.
 * - "relogio": relógio de ponteiros; os ponteiros giram até a hora pedida.
 * - "solidos": figuras espaciais na mesa ou numa rampa, onde só as que têm parte redonda rolam.
 * Gira arrastando.
 */
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { criarPalco, plaquinha } from "./palco3d";
import type { CenaMesa, CorMesa, Solido } from "./mesa";
export type { CenaMesa, Solido } from "./mesa";

const COR_NOTA: Record<number, string> = { 2: "#5aa3d6", 5: "#a78bc9", 10: "#e08a86", 20: "#f0c04a", 50: "#d09a5b", 100: "#5fb7b9", 200: "#a9a59b" };
const COR_SOLIDO: Record<Solido, number> = { cubo: 0xe2574c, bloco: 0x3a6fd8, piramide: 0xf2b33d, esfera: 0x3fa860, cilindro: 0xb07fe0, cone: 0xef8a3c };
const COR_MESA: Record<CorMesa, number> = { azul: 0x3a6fd8, vermelho: 0xe2574c, amarelo: 0xf2b33d, verde: 0x3fa860 };
const ORDENS = ["100 mil", "10 mil", "mil", "100", "10", "1"];
const CAMERA = {
  dourado: { el: 0.9, dist: 11.5, distRetrato: 19, alvo: [0, 0.2, 0.2] },
  dinheiro: { el: 1.05, dist: 11, distRetrato: 16, alvo: [0, 0, 0] },
  relogio: { el: 0.1, dist: 10.6, distRetrato: 13.5, alvo: [0, 3.0, 0] },
  abaco: { el: 0.22, dist: 11, distRetrato: 17, alvo: [0, 1.9, 0] },
  cubinhos: { el: 0.55, dist: 11, distRetrato: 15, alvo: [0, 1.0, 0] },
  jarra: { el: 0.2, dist: 10.5, distRetrato: 15, alvo: [0, 1.7, 0] },
  pote: { el: 0.75, dist: 10.5, distRetrato: 16, alvo: [0, 0.4, 0] },
  roleta: { el: 0.95, dist: 9.5, distRetrato: 13, alvo: [0, 0.2, 0] },
  plano: { el: 1.12, dist: 12, distRetrato: 17, alvo: [0, 0, 0.2] },
  solidos: { el: 0.42, dist: 11.5, distRetrato: 19, alvo: [0, 1.0, 0] },
} as const;

function tela(w: number, h: number, f: (g: CanvasRenderingContext2D) => void) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; f(c.getContext("2d")!);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

type Props = { cena: CenaMesa; casos?: CenaMesa[]; onCaso?: (c: CenaMesa) => void; altura?: number };

/** Muda de câmera quando muda o tipo de cena. */
export default function Mesa3D(p: Props) {
  const tipo = p.casos?.[0]?.tipo ?? p.cena.tipo;
  return <Mesa key={tipo} {...p} tipo={tipo} />;
}

function Mesa({ cena, casos, onCaso, altura = 380, tipo }: Props & { tipo: CenaMesa["tipo"] }) {
  const ref = useRef<HTMLDivElement>(null);
  const api = useRef<((c: CenaMesa) => void) | null>(null);
  const cb = useRef(onCaso); cb.current = onCaso;

  useEffect(() => {
    const k = CAMERA[tipo];
    const p = criarPalco(ref.current!, { fundo: 0x1d2433, az: tipo === "solidos" ? 0.16 : tipo === "cubinhos" ? 0.55 : 0, el: k.el, dist: k.dist, distRetrato: k.distRetrato, alvo: [...k.alvo], sombras: true, elMin: 0.05, elMax: 1.45 });
    const { cena: sc } = p;
    sc.add(new THREE.HemisphereLight(0xfff6e6, 0x2b3756, 1.15));
    const sol = new THREE.DirectionalLight(0xffffff, 1.5); sol.position.set(4, 11, 8); sol.castShadow = true; sol.shadow.mapSize.set(1024, 1024);
    Object.assign(sol.shadow.camera, { left: -10, right: 10, top: 10, bottom: -10 }); sc.add(sol);
    const mat = (c: number, r = 0.55) => new THREE.MeshStandardMaterial({ color: c, roughness: r });
    const mesa = new THREE.Mesh(new THREE.BoxGeometry(14, 0.3, 9), mat(0xc89a6a, 0.85)); mesa.position.y = -0.15; mesa.receiveShadow = true; sc.add(mesa);

    let grupo = new THREE.Group(); sc.add(grupo);
    let vivos: { o: THREE.Object3D; y: number; atraso: number }[] = [];
    let rolando: { o: THREE.Object3D; s: Solido; rola: boolean; x: number }[] = [];
    let ponteiros: { hora: THREE.Object3D; min: THREE.Object3D } | null = null;
    let disco: THREE.Object3D | null = null;
    let minutos = 0, alvoMin = 0; // hora do relógio em minutos, para os ponteiros andarem juntos
    let t = 0;

    const limpar = () => {
      sc.remove(grupo);
      grupo.traverse((o) => {
        const m = o as THREE.Mesh; m.geometry?.dispose?.();
        const ma = m.material as THREE.Material | THREE.Material[] | undefined;
        (Array.isArray(ma) ? ma : ma ? [ma] : []).forEach((x) => { (x as THREE.MeshStandardMaterial).map?.dispose(); x.dispose(); });
      });
      grupo = new THREE.Group(); sc.add(grupo); vivos = []; rolando = []; ponteiros = null; disco = null; t = 0;
    };
    const por = (o: THREE.Object3D, x: number, y: number, z: number) => {
      o.position.set(x, y + 1.6, z); o.traverse((q) => { q.castShadow = true; q.receiveShadow = true; });
      grupo.add(o); vivos.push({ o, y, atraso: vivos.length * 0.035 });
    };
    const letreiro = (txt: string, x: number, y: number, z: number, escala = 0.9) => {
      const s = plaquinha(txt, { largura: Math.max(150, 70 + txt.length * 27), escala }); s.position.set(x, y, z); grupo.add(s);
    };

    /* material dourado: bloco de a × b × c cubinhos com as divisões desenhadas */
    const L = 0.27;
    const quadriculado = (a: number, b: number) => {
      const tx = tela(64, 64, (g) => { g.fillStyle = "#f2b33d"; g.fillRect(0, 0, 64, 64); g.strokeStyle = "#a86f12"; g.lineWidth = 6; g.strokeRect(0, 0, 64, 64); });
      tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(a, b); return new THREE.MeshStandardMaterial({ map: tx, roughness: 0.6 });
    };
    const bloco = (x: number, y: number, z: number) =>
      new THREE.Mesh(new THREE.BoxGeometry(x * L, y * L, z * L), [quadriculado(z, y), quadriculado(z, y), quadriculado(x, z), quadriculado(x, z), quadriculado(x, y), quadriculado(x, y)]);

    const dourado = (c: Extract<CenaMesa, { tipo: "dourado" }>) => {
      const cc = c.c ?? 0, A = 10 * L;
      const colsC = cc === 0 ? 0 : Math.min(cc, 3), wC = colsC ? colsC * (A + 0.25) : 0;
      const wD = c.d * (L + 0.1), colsU = Math.ceil(c.u / 5), wU = colsU * (L + 0.14);
      const vao = 0.55, partes = [wC, wD, wU].filter((w) => w > 0);
      let x = -(partes.reduce((s, w) => s + w, 0) + vao * Math.max(0, partes.length - 1)) / 2;
      const esc = Math.min(1.45, 9.6 / Math.max(1, -2 * x)); grupo.scale.setScalar(esc);
      // plaquinhas de tamanho fixo na tela, afastadas quando as peças são estreitas
      const eq = 0.85 / esc, larg = (n: number, v: number) => ((70 + `${n} × ${v}`.length * 27) / 96) * 0.56 * eq + 0.12;
      const centros: [string, number, number][] = [];
      if (cc) { for (let i = 0; i < cc; i++) por(bloco(10, 1, 10), x + (i % 3) * (A + 0.25) + A / 2, L / 2 + Math.floor(i / 3) * (L + 0.03), 0); centros.push([`${cc} × 100`, x + wC / 2, larg(cc, 100)]); x += wC + vao; }
      if (c.d) { for (let i = 0; i < c.d; i++) por(bloco(1, 1, 10), x + i * (L + 0.1) + L / 2, L / 2, 0); centros.push([`${c.d} × 10`, x + wD / 2, larg(c.d, 10)]); x += wD + vao; }
      if (c.u) { for (let i = 0; i < c.u; i++) por(bloco(1, 1, 1), x + Math.floor(i / 5) * (L + 0.14) + L / 2, L / 2, -A / 2 + L / 2 + (i % 5) * (L + 0.14)); centros.push([`${c.u} × 1`, x + wU / 2, larg(c.u, 1)]); }
      for (let i = centros.length - 1; i > 0; i--) { const falta = (centros[i][2] + centros[i - 1][2]) / 2 - (centros[i][1] - centros[i - 1][1]); if (falta > 0) { centros[i][1] += falta / 2; centros[i - 1][1] -= falta / 2; } }
      centros.forEach(([txt, cx]) => letreiro(txt, cx, 0.35, A / 2 + 0.6, eq));
    };

    const nota = (v: number) => {
      const topo = new THREE.MeshStandardMaterial({ roughness: 0.8, map: tela(440, 220, (g) => {
        g.fillStyle = COR_NOTA[v] ?? "#ccc"; g.fillRect(0, 0, 440, 220); g.strokeStyle = "rgba(255,255,255,.75)"; g.lineWidth = 10; g.strokeRect(14, 14, 412, 192);
        g.fillStyle = "#1d2433"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = "900 104px system-ui, sans-serif"; g.fillText(`R$ ${v}`, 220, 100);
        g.font = "700 30px system-ui, sans-serif"; g.fillText("dinheiro de brinquedo", 220, 176);
      }) });
      const lado = new THREE.MeshStandardMaterial({ color: COR_NOTA[v] ?? "#ccc" });
      return new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.07, 1.15), [lado, lado, topo, lado, lado, lado]);
    };
    const moeda = (v: number) => {
      const cor = v === 100 ? "#d9b45a" : v >= 50 ? "#c9ced6" : v >= 10 ? "#d8b04c" : "#c07a4a";
      const topo = new THREE.MeshStandardMaterial({ roughness: 0.4, metalness: 0.2, map: tela(200, 200, (g) => {
        g.fillStyle = cor; g.fillRect(0, 0, 200, 200); g.translate(100, 100); g.rotate(-Math.PI / 2); g.strokeStyle = "#1d2433"; g.lineWidth = 5; g.beginPath(); g.arc(0, 0, 84, 0, 7); g.stroke();
        g.fillStyle = "#1d2433"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = "900 88px system-ui, sans-serif"; g.fillText(v === 100 ? "1" : String(v), 0, -10);
        g.font = "700 26px system-ui, sans-serif"; g.fillText(v === 100 ? "real" : "centavos", 0, 46);
      }) });
      const lado = new THREE.MeshStandardMaterial({ color: cor, metalness: 0.3, roughness: 0.4 });
      return new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.12, 40), [lado, topo, lado]);
    };
    const dinheiro = (c: Extract<CenaMesa, { tipo: "dinheiro" }>) => {
      const m = c.moedas ?? [], porL = 4;
      const linN = Math.ceil(c.notas.length / porL), linM = Math.ceil(m.length / 7), alt = linN * 1.35 + linM * 1.45;
      let z = -alt / 2;
      for (let i = 0; i < c.notas.length; i++) {
        const l = Math.floor(i / porL), n = Math.min(porL, c.notas.length - l * porL);
        por(nota(c.notas[i]), (i % porL - (n - 1) / 2) * 2.55, 0.05, z + l * 1.35 + 0.65);
      }
      z += linN * 1.35;
      for (let i = 0; i < m.length; i++) {
        const l = Math.floor(i / 7), n = Math.min(7, m.length - l * 7);
        por(moeda(m[i]), (i % 7 - (n - 1) / 2) * 1.45, 0.07, z + l * 1.45 + 0.7);
      }
    };

    const relogio = (c: Extract<CenaMesa, { tipo: "relogio" }>) => {
      const R = 2.35, g = new THREE.Group(); g.position.set(0, 2.7, 0);
      const aro = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.22, R + 0.22, 0.35, 64), mat(0xe2574c)); aro.rotation.x = Math.PI / 2; aro.castShadow = true; g.add(aro);
      const face = new THREE.Mesh(new THREE.CircleGeometry(R, 64), new THREE.MeshStandardMaterial({ roughness: 0.9, map: tela(768, 768, (q) => {
        q.fillStyle = "#fffaf0"; q.fillRect(0, 0, 768, 768); q.translate(384, 384); q.fillStyle = "#1d2433"; q.strokeStyle = "#1d2433"; q.textAlign = "center"; q.textBaseline = "middle";
        for (let i = 0; i < 60; i++) { const a = (i * Math.PI) / 30; q.lineWidth = i % 5 ? 3 : 9; q.beginPath(); q.moveTo(Math.sin(a) * 374, -Math.cos(a) * 374); q.lineTo(Math.sin(a) * (i % 5 ? 358 : 344), -Math.cos(a) * (i % 5 ? 358 : 344)); q.stroke(); }
        q.font = "900 78px system-ui, sans-serif"; for (let i = 1; i <= 12; i++) { const a = (i * Math.PI) / 6; q.fillText(String(i), Math.sin(a) * 288, -Math.cos(a) * 288 + 4); }
      }) })); face.position.z = 0.19; g.add(face);
      const ponteiro = (comp: number, larg: number, cor: number, z: number) => {
        const h = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(larg, comp, 0.07), mat(cor)); b.position.y = comp / 2 - 0.15; h.add(b); h.position.z = z; g.add(h); return h;
      };
      ponteiros = { hora: ponteiro(1.3, 0.2, 0xe2574c, 0.27), min: ponteiro(1.95, 0.12, 0x3a6fd8, 0.36) };
      const pino = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.2, 24), mat(0x1d2433)); pino.rotation.x = Math.PI / 2; pino.position.z = 0.42; g.add(pino);
      [-1, 1].forEach((s) => { const pe = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, 0.8, 16), mat(0x1d2433)); pe.position.set(s * 1.3, -2.45, 0); pe.rotation.z = s * 0.3; g.add(pe); });
      grupo.add(g);
      alvoMin = (c.h % 12) * 60 + c.m;
      // vai pelo caminho mais curto a partir da hora em que o relógio estava
      let dif = (alvoMin - (minutos % 720) + 720) % 720; if (dif > 360) dif -= 720; alvoMin = minutos + dif;
    };

    const solido = (s: Solido) => {
      const geo: Record<Solido, () => THREE.BufferGeometry> = {
        cubo: () => new THREE.BoxGeometry(1.3, 1.3, 1.3), bloco: () => new THREE.BoxGeometry(1.7, 0.9, 1.1), piramide: () => new THREE.ConeGeometry(1.05, 1.5, 4),
        esfera: () => new THREE.SphereGeometry(0.72, 40, 28), cilindro: () => new THREE.CylinderGeometry(0.6, 0.6, 1.4, 40), cone: () => new THREE.ConeGeometry(0.72, 1.5, 40),
      };
      const m = new THREE.Mesh(geo[s](), mat(COR_SOLIDO[s], 0.4)); if (s === "piramide") m.rotation.y = Math.PI / 4;
      if (s === "cubo" || s === "bloco" || s === "piramide") m.add(new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry), new THREE.LineBasicMaterial({ color: 0x1d2433 })));
      return m;
    };
    const ALT: Record<Solido, number> = { cubo: 0.65, bloco: 0.45, piramide: 0.75, esfera: 0.72, cilindro: 0.7, cone: 0.75 };
    const solidos = (c: Extract<CenaMesa, { tipo: "solidos" }>) => {
      const n = c.lista.length, passo = Math.min(2.4, (c.rampa ? 9.3 : 10.6) / n);
      if (c.rampa) {
        const r = new THREE.Mesh(new THREE.BoxGeometry(n * passo + 0.6, 0.18, 5.4), mat(0xe9d3a8, 0.8)); r.rotation.x = 0.36; r.position.set(0, 1.0, -0.9); r.receiveShadow = true; grupo.add(r);
        c.lista.forEach((it, i) => {
          const g = new THREE.Group(), m = solido(it.s), x = (i - (n - 1) / 2) * passo;
          const redondo = it.s === "esfera" || it.s === "cilindro" || it.s === "cone"; if (it.s === "cilindro" || it.s === "cone") m.rotation.z = Math.PI / 2;
          g.add(m); m.castShadow = true; grupo.add(g); rolando.push({ o: g, s: it.s, rola: redondo, x });
          if (it.rot) letreiro(it.rot, x, 3.95, -3.2, 0.95);
        });
        return;
      }
      c.lista.forEach((it, i) => {
        const g = new THREE.Group(); g.add(solido(it.s)); const x = (i - (n - 1) / 2) * passo;
        por(g, x, ALT[it.s], 0);
        if (c.destaque?.includes(i)) { const a = new THREE.Mesh(new THREE.TorusGeometry(1.08, 0.06, 8, 44), new THREE.MeshStandardMaterial({ color: 0xfff3b0, emissive: 0xffd34d, emissiveIntensity: 0.9 })); a.rotation.x = Math.PI / 2; a.position.set(x, 0.06, 0); grupo.add(a); }
        if (it.rot) letreiro(it.rot, x, 2.3, 0, 1.05);
      });
    };

    const abaco = (c: Extract<CenaMesa, { tipo: "abaco" }>) => {
      const alg = String(c.n).padStart(6, "0").split("").map(Number);
      const base = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.35, 1.3), mat(0x8a5a34, 0.8)); base.position.y = 0.18; base.castShadow = true; grupo.add(base);
      const CORES = [0x3a6fd8, 0x3fa860, 0xe2574c];
      alg.forEach((q, i) => {
        const x = (i - 2.5) * 1.5 + (i < 3 ? -0.15 : 0.15);
        const h = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 3.3, 10), mat(0xd9dde6, 0.3)); h.position.set(x, 2, 0); grupo.add(h);
        for (let k = 0; k < q; k++) por(new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.29, 28), mat(CORES[i % 3], 0.4)), x, 0.52 + k * 0.33, 0);
        letreiro(ORDENS[i], x, 0.05, 1.2, 0.72);
        if (c.destaque === i) { const a = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.05, 8, 40), new THREE.MeshStandardMaterial({ color: 0xfff3b0, emissive: 0xffd34d, emissiveIntensity: 0.9 })); a.rotation.x = Math.PI / 2; a.position.set(x, 0.4, 0); grupo.add(a); }
      });
    };
    const cubinhos = (c: Extract<CenaMesa, { tipo: "cubinhos" }>) => {
      const s = Math.min(0.8, 4.4 / Math.max(c.c, c.l), 3 / c.a), max = c.n ?? c.c * c.l * c.a, CORES = [0xf2b33d, 0x3a6fd8, 0x3fa860, 0xe2574c, 0x8a63c9];
      let k = 0;
      for (let y = 0; y < c.a; y++) for (let z = 0; z < c.l; z++) for (let x = 0; x < c.c; x++) {
        if (k++ >= max) return contorno();
        const g = new THREE.Mesh(new THREE.BoxGeometry(s * 0.95, s * 0.95, s * 0.95), mat(CORES[y % 5], 0.5));
        por(g, (x - (c.c - 1) / 2) * s, s / 2 + y * s, (z - (c.l - 1) / 2) * s); vivos[vivos.length - 1].atraso = Math.min(1, k * 0.012);
      }
      contorno();
      function contorno() {
        if (!c.caixa) return;
        const b = new THREE.BoxGeometry(c.c * s, c.a * s, c.l * s), e = new THREE.LineSegments(new THREE.EdgesGeometry(b), new THREE.LineBasicMaterial({ color: 0xffffff })); b.dispose();
        e.position.y = (c.a * s) / 2; grupo.add(e);
      }
    };
    const jarra = (c: Extract<CenaMesa, { tipo: "jarra" }>) => {
      const n = c.itens.length, passo = Math.min(3, 8.4 / n), H = 2.6;
      c.itens.forEach((it, i) => {
        const x = (i - (n - 1) / 2) * passo, r = Math.min(0.95, passo * 0.36), g = new THREE.Group(); g.position.x = x;
        const vidro = new THREE.Mesh(new THREE.CylinderGeometry(r, r, H + 0.35, 40, 1, true), new THREE.MeshStandardMaterial({ color: 0xdff1ff, transparent: true, opacity: 0.28, roughness: 0.1, side: THREE.DoubleSide, depthWrite: false })); vidro.position.y = (H + 0.35) / 2; vidro.renderOrder = 2; g.add(vidro);
        const h = Math.max(0.001, (H * it.ml) / it.max);
        const agua = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.95, r * 0.95, h, 40), new THREE.MeshStandardMaterial({ color: 0x4aa3e8, transparent: true, opacity: 0.85, roughness: 0.2 })); agua.position.y = h / 2 + 0.02; if (it.ml > 0) g.add(agua);
        for (let k = 1; k <= 4; k++) { const m = new THREE.Mesh(new THREE.TorusGeometry(r * 1.01, k % 2 ? 0.012 : 0.022, 6, 48), mat(0xffffff)); m.rotation.x = Math.PI / 2; m.position.y = (H * k) / 4; g.add(m); }
        grupo.add(g); if (it.rot) letreiro(it.rot, x, H + 0.85, 0, 0.8);
      });
    };
    const pote = (c: Extract<CenaMesa, { tipo: "pote" }>) => {
      const n = c.potes.length;
      c.potes.forEach((q, i) => {
        const x0 = (i - (n - 1) / 2) * 5, total = q.azul + q.vermelha, R = 1.9;
        const fundo = new THREE.Mesh(new THREE.CylinderGeometry(R, R, 0.12, 48), mat(0xfbf6ea, 0.9)); fundo.position.set(x0, 0.06, 0); fundo.receiveShadow = true; grupo.add(fundo);
        const vidro = new THREE.Mesh(new THREE.CylinderGeometry(R, R, 0.9, 48, 1, true), new THREE.MeshStandardMaterial({ color: 0xdff1ff, transparent: true, opacity: 0.3, side: THREE.DoubleSide, depthWrite: false })); vidro.position.set(x0, 0.5, 0); vidro.renderOrder = 2; grupo.add(vidro);
        // espiral de girassol: as bolinhas ficam todas à vista, para contar; as cores se alternam
        let az = 0;
        for (let k = 0; k < total; k++) {
          const azul = Math.floor(((k + 1) * q.azul) / total) > az; if (azul) az++;
          const rr = total === 1 ? 0 : 1.48 * Math.sqrt((k + 0.4) / total), a = k * 2.39996;
          por(new THREE.Mesh(new THREE.SphereGeometry(Math.min(0.42, 1.35 / Math.sqrt(total)), 28, 20), mat(azul ? COR_MESA.azul : COR_MESA.vermelho, 0.3)), x0 + Math.cos(a) * rr, 0.5, Math.sin(a) * rr);
        }
        if (q.rot) letreiro(q.rot, x0, 0.4, 2.7, 0.85);
      });
    };
    const roleta = (c: Extract<CenaMesa, { tipo: "roleta" }>) => {
      const g = new THREE.Group(), n = c.partes.length;
      c.partes.forEach((cor, i) => { const p1 = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, 0.25, 48, 1, false, (i * 2 * Math.PI) / n, (2 * Math.PI) / n), mat(COR_MESA[cor], 0.5)); p1.castShadow = true; g.add(p1);
        const l = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.03, 2.4), mat(0xffffff)); const a = (i * 2 * Math.PI) / n; l.position.set(Math.sin(a) * 1.2, 0.14, Math.cos(a) * 1.2); l.rotation.y = a; g.add(l); });
      const pino = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.4, 24), mat(0x1d2433)); pino.position.y = 0.2; g.add(pino);
      g.position.y = 0.25; grupo.add(g); disco = g;
      const seta = new THREE.Mesh(new THREE.ConeGeometry(0.25, 0.7, 4), mat(0xffffff)); seta.rotation.x = Math.PI / 2; seta.position.set(0, 0.45, -2.6); grupo.add(seta);
    };
    const plano = (c: Extract<CenaMesa, { tipo: "plano" }>) => {
      const L = 6.4 / c.ate, X = (x: number) => (x - c.ate / 2) * L, Z = (y: number) => (c.ate / 2 - y) * L + 0.1, H = 0.12;
      const folha = new THREE.Mesh(new THREE.BoxGeometry(6.4 + 1.5, 0.08, 6.4 + 1.3), mat(0xfbf6ea, 0.95)); folha.position.set(-0.1, 0.04, 0.25); folha.receiveShadow = true; grupo.add(folha);
      const barra = (x1: number, z1: number, x2: number, z2: number, larg: number, cor: number, y = H) => { const d = Math.hypot(x2 - x1, z2 - z1); if (!d) return; const m = new THREE.Mesh(new THREE.BoxGeometry(larg, 0.05, d + larg), mat(cor, 0.6)); m.position.set((x1 + x2) / 2, y, (z1 + z2) / 2); m.rotation.y = Math.atan2(x2 - x1, z2 - z1); grupo.add(m); };
      for (let i = 0; i <= c.ate; i++) {
        barra(X(i), Z(0), X(i), Z(c.ate), i ? 0.02 : 0.08, i ? 0xb9c2d3 : 0x1d2433, i ? 0.09 : 0.1); barra(X(0), Z(i), X(c.ate), Z(i), i ? 0.02 : 0.08, i ? 0xb9c2d3 : 0x1d2433, i ? 0.09 : 0.1);
      }
      const num = (txt: string, x: number, z: number, cor = "#1d2433") => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.5), new THREE.MeshBasicMaterial({ transparent: true, map: tela(96, 96, (q) => { q.fillStyle = cor; q.font = "900 66px system-ui, sans-serif"; q.textAlign = "center"; q.textBaseline = "middle"; q.fillText(txt, 48, 52); }) })); m.rotation.x = -Math.PI / 2; m.position.set(x, 0.11, z); grupo.add(m); };
      for (let i = 0; i <= c.ate; i++) { num(String(i), X(i), Z(0) + 0.38); if (i) num(String(i), X(0) - 0.38, Z(i)); }
      num("x", X(c.ate) + 0.42, Z(0), "#e2574c"); num("y", X(0), Z(c.ate) - 0.36, "#3a6fd8");
      c.figuras?.forEach((f) => {
        const s = new THREE.Shape(); f.p.forEach(([x, y], i) => (i ? s.lineTo(X(x), -Z(y)) : s.moveTo(X(x), -Z(y))));
        const m = new THREE.Mesh(new THREE.ShapeGeometry(s), new THREE.MeshStandardMaterial({ color: COR_MESA[f.c], transparent: true, opacity: 0.55, side: THREE.DoubleSide })); m.rotation.x = -Math.PI / 2; m.position.y = 0.13; grupo.add(m);
        f.p.forEach(([x, y], i) => { const [x2, y2] = f.p[(i + 1) % f.p.length]; barra(X(x), Z(y), X(x2), Z(y2), 0.07, COR_MESA[f.c], 0.15); });
      });
      c.caminho?.forEach(([x, y], i) => { const q = c.caminho![i + 1]; if (q) barra(X(x), Z(y), X(q[0]), Z(q[1]), 0.12, 0xf2b33d, 0.16); });
      c.pontos?.forEach((q) => { por(new THREE.Mesh(new THREE.SphereGeometry(0.2, 24, 16), mat(0xe2574c, 0.3)), X(q.x), 0.25, Z(q.y)); if (q.rot) letreiro(q.rot, X(q.x), 0.85, Z(q.y) - 0.1, 0.72); });
      if (c.pino) { const g = new THREE.Group(), co = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.8, 20), mat(0x8a63c9, 0.4)), b = new THREE.Mesh(new THREE.SphereGeometry(0.3, 24, 16), mat(0x8a63c9, 0.4)); co.rotation.x = Math.PI; co.position.y = 0.4; b.position.y = 0.95; g.add(co, b); g.position.set(X(c.pino[0]), 0.12, Z(c.pino[1])); g.traverse((o) => { o.castShadow = true; }); grupo.add(g); }
    };

    /** Altura e profundidade do letreiro principal em cada arrumação. */
    const alturaRotulo = (c: CenaMesa): [number, number] => {
      switch (c.tipo) {
        case "relogio": return [5.75, 0]; case "solidos": return [3.4, -2.3]; case "abaco": return [4.25, 0]; case "jarra": return [4.3, 0];
        case "cubinhos": return [c.a * Math.min(0.8, 4.4 / Math.max(c.c, c.l), 3 / c.a) + 0.8, 0]; case "pote": return [1.4, -2.3]; case "roleta": return [1, -3.2]; case "plano": return [0.6, -3.9]; default: return [1.2, -2.3];
      }
    };
    api.current = (c) => {
      limpar();
      if (c.tipo === "dourado") dourado(c); else if (c.tipo === "dinheiro") dinheiro(c); else if (c.tipo === "relogio") relogio(c); else if (c.tipo === "solidos") solidos(c);
      else if (c.tipo === "abaco") abaco(c); else if (c.tipo === "cubinhos") cubinhos(c); else if (c.tipo === "jarra") jarra(c); else if (c.tipo === "pote") pote(c); else if (c.tipo === "roleta") roleta(c); else plano(c);
      if (c.rotulo) { const e = grupo.scale.x, [y, z] = alturaRotulo(c); letreiro(c.rotulo, 0, y / e, z / e, 1.1 / e); }
    };

    const RAIO: Partial<Record<Solido, number>> = { esfera: 0.72, cilindro: 0.6, cone: 0.72 };
    p.aoQuadro((dt) => {
      t += dt;
      vivos.forEach((v) => { if (t > v.atraso) v.o.position.y += (v.y - v.o.position.y) * Math.min(1, dt * 9); });
      if (ponteiros) {
        minutos += (alvoMin - minutos) * Math.min(1, dt * 5);
        ponteiros.min.rotation.z = -(minutos / 60) * Math.PI * 2; ponteiros.hora.rotation.z = -(minutos / 720) * Math.PI * 2;
      }
      if (disco) { const q = t % 7; disco.rotation.y = Math.floor(t / 7) * 14 + (q < 4.5 ? 14 * (1 - (1 - q / 4.5) ** 3) : 14); } // gira, freia e espera
      const ciclo = t % 5; // 0–0,8 s parado no alto; depois desce; espera e recomeça
      rolando.forEach((r) => {
        const s = r.rola ? Math.min(4.6, Math.max(0, ciclo - 0.8) ** 2 * 1.3) : 0;
        const z0 = -3.0 + s * Math.cos(0.36), rr = r.rola ? RAIO[r.s]! : ALT[r.s];
        const y0 = 1.0 + 2.1 * Math.tan(0.36) - s * Math.sin(0.36);
        r.o.position.set(r.x, y0 + 0.1 + rr * Math.cos(0.36), z0 + rr * Math.sin(0.36));
        r.o.rotation.x = r.rola ? s / rr : 0.36;
      });
    });
    return () => { api.current = null; p.destruir(); };
  }, [tipo]);

  const chave = JSON.stringify(cena);
  useEffect(() => {
    if (casos?.length) {
      let i = 0;
      const ir = () => { const c = casos[i]; api.current?.(c); cb.current?.(c); i = (i + 1) % casos.length; };
      const a = setTimeout(ir, 60), b = setInterval(ir, 4200);
      return () => { clearTimeout(a); clearInterval(b); };
    }
    api.current?.(cena);
  }, [casos, chave]); // eslint-disable-line react-hooks/exhaustive-deps

  return <div className="viva-3d" ref={ref} style={{ height: altura }} role="img" aria-label="Mesa em 3D com os objetos da atividade: arraste para girar" />;
}
