"use client";
/**
 * Estante de blocos em 3D: cada bloco leva um pedaço de frase, uma cena da história ou uma parte do texto.
 * Os blocos podem ter um desenho e ficar mais altos ou mais baixos (o caminho da voz). Usada nos Laboratórios de Português.
 */
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { criarPalco, plaquinha } from "./palco3d";
import type { Bloco, CenaBlocos, CorBloco } from "./blocos";

const COR: Record<CorBloco, [number, string]> = { azul: [0x5b8def, "#dfeaff"], amarelo: [0xf2b33d, "#fff1cc"], verde: [0x4fb37a, "#dcf5e5"], rosa: [0xf28fb3, "#ffe3ed"], roxo: [0xb07fe0, "#efe2ff"], cinza: [0x9aa9bd, "#eef1f6"] };
const SEQ: CorBloco[] = ["azul", "amarelo", "verde", "rosa", "roxo"];
const FONTE = "800 54px 'Atkinson Hyperlegible', system-ui, sans-serif";
const PX = 100, LARG = 9.4, ALT = 4.9;

function quebrar(g: CanvasRenderingContext2D, t: string) {
  const l: string[] = []; let a = "";
  t.split(" ").forEach((p) => { const n = a ? `${a} ${p}` : p; if (a && g.measureText(n).width > 520) { l.push(a); a = p; } else a = n; });
  return [...l, a];
}
function face(b: Bloco, fundo: string) {
  const c = document.createElement("canvas"); const g = c.getContext("2d")!; g.font = FONTE;
  const linhas = quebrar(g, b.vazio ? "?" : b.t), w = Math.max(150, ...linhas.map((l) => g.measureText(l).width + 60)), h = linhas.length * 62 + 44 + (b.e ? 120 : 0);
  c.width = w * 2; c.height = h * 2; g.scale(2, 2);
  g.fillStyle = b.vazio ? "#3a4560" : fundo; g.fillRect(0, 0, w, h);
  g.textAlign = "center"; g.textBaseline = "middle";
  if (b.e) { g.font = "96px 'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji',sans-serif"; g.fillText(b.e, w / 2, 76); }
  g.font = FONTE; g.fillStyle = b.vazio ? "#ffffff" : "#1d2433";
  linhas.forEach((l, i) => g.fillText(l, w / 2, (b.e ? 142 : 24) + i * 62 + 31));
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  return { tex, w: w / PX, h: h / PX };
}

export default function Blocos3D({ cena, casos, onCaso, altura = 380 }: { cena: CenaBlocos; casos?: CenaBlocos[]; onCaso?: (c: CenaBlocos) => void; altura?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const api = useRef<{ montar: (c: CenaBlocos) => void } | null>(null);
  const cb = useRef(onCaso); cb.current = onCaso;

  useEffect(() => {
    const p = criarPalco(ref.current!, { fundo: 0x1d2433, az: 0, el: 0.14, dist: 9.8, distRetrato: 17.5, alvo: [0, 2.6, 0], sombras: true, elMin: 0.02, elMax: 0.9 });
    p.cena.add(new THREE.HemisphereLight(0xfff6e6, 0x3a4766, 1.25));
    const sol = new THREE.DirectionalLight(0xffffff, 1.4); sol.position.set(3, 9, 9); sol.castShadow = true; sol.shadow.mapSize.set(1024, 1024);
    Object.assign(sol.shadow.camera, { left: -8, right: 8, top: 8, bottom: -4 }); p.cena.add(sol);
    const mat = (c: number, r = 0.55) => new THREE.MeshStandardMaterial({ color: c, roughness: r });
    const chao = new THREE.Mesh(new THREE.BoxGeometry(16, 6, 6), mat(0xb98755, 0.85)); chao.position.set(0, -3, 0.6); chao.receiveShadow = true; p.cena.add(chao);
    const grupo = new THREE.Group(); p.cena.add(grupo);
    let vivos: { o: THREE.Object3D; y: number; nasce: number }[] = [], antes = new Set<string>(), t = 0;

    const montar = (c: CenaBlocos) => {
      grupo.traverse((o) => { const m = o as THREE.Mesh; if (m.geometry) m.geometry.dispose(); });
      grupo.clear(); vivos = [];
      const agora = new Set<string>();
      let n = 0;
      const linhas = c.linhas.map((l) => l.map((b) => { const nome = b.c ?? SEQ[n++ % SEQ.length]; return { b, nome, f: face(b, COR[nome][1]) }; }));
      const larguras = linhas.map((l) => l.reduce((a, x) => a + x.f.w + 0.18, 0)), alturas = linhas.map((l) => Math.max(0.6, ...l.map((x) => x.f.h + Math.abs(x.b.sobe ?? 0))) + 0.45);
      const total = alturas.reduce((a, b) => a + b, 0), e = Math.min(1.5, LARG / Math.max(1, ...larguras), ALT / total);
      const conteudo = new THREE.Group(); conteudo.scale.setScalar(e); grupo.add(conteudo);
      let y = total;
      linhas.forEach((l, i) => {
        y -= alturas[i];
        const base = Math.max(0, ...l.map((x) => -(x.b.sobe ?? 0)));
        if (i < linhas.length - 1) { const pr = new THREE.Mesh(new THREE.BoxGeometry(LARG / e, 0.12, 0.9), mat(0x8a5a34, 0.8)); pr.position.set(0, y - 0.06, 0); pr.castShadow = true; conteudo.add(pr); }
        let x = -larguras[i] / 2;
        l.forEach(({ b, nome, f }, k) => {
          const g = new THREE.Group(), dy = base + (b.sobe ?? 0);
          const lado = mat(b.vazio ? 0x55617c : COR[nome][0]);
          const caixa = new THREE.Mesh(new RoundedBoxGeometry(f.w, f.h, 0.55, 3, 0.09), lado); caixa.position.y = f.h / 2; caixa.castShadow = true; g.add(caixa);
          const fr = new THREE.Mesh(new THREE.PlaneGeometry(f.w - 0.16, f.h - 0.16), new THREE.MeshBasicMaterial({ map: f.tex })); fr.position.set(0, f.h / 2, 0.281); g.add(fr);
          if (dy > 0.05) { const h = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, dy, 12), mat(0xd9dde6, 0.3)); h.position.y = -dy / 2; g.add(h); }
          g.position.set(x + (f.w + 0.18) / 2, y + dy, 0); x += f.w + 0.18; conteudo.add(g);
          const id = `${i}-${k}-${b.t}-${b.vazio ? 1 : 0}`; agora.add(id);
          vivos.push({ o: g, y: y + dy, nasce: antes.has(id) ? -9 : t + k * 0.08 });
        });
      });
      antes = agora;
      p.orbita.alvo.y = (total * e + (c.rotulo ? 0.6 : 0)) / 2 - 0.2;
      if (c.rotulo) { const pl = plaquinha(c.rotulo, { largura: Math.max(200, 80 + c.rotulo.length * 28), escala: 1.05, fundo: "#fff6d6" }); pl.position.set(0, total * e + 0.35, 0.3); grupo.add(pl); }
    };
    api.current = { montar };
    p.aoQuadro((dt) => { t += dt; vivos.forEach((v) => { const u = Math.max(0, Math.min(1, (t - v.nasce) / 0.45)); v.o.scale.setScalar(Math.max(0.001, u)); v.o.position.y = v.y + Math.sin(Math.PI * u) * 0.35; }); });
    return () => { api.current = null; p.destruir(); };
  }, []);

  const chave = JSON.stringify(cena);
  useEffect(() => {
    if (casos && casos.length) {
      let i = 0; const ir = () => { const c = casos[i]; api.current?.montar(c); cb.current?.(c); i = (i + 1) % casos.length; };
      ir(); const id = setInterval(ir, 4200); return () => clearInterval(id);
    }
    api.current?.montar(cena);
  }, [chave]); // eslint-disable-line react-hooks/exhaustive-deps

  return <div className="viva-3d" ref={ref} style={{ height: altura }} role="img" aria-label={`Blocos em 3D: ${cena.linhas.flat().map((b) => (b.vazio ? "espaço vazio" : b.t)).join(", ")}`} />;
}
