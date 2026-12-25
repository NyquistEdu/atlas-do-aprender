"use client";
/**
 * Malha quadriculada em 3D: um tabuleiro de w × h casas sobre a mesa.
 * - `casas`: ladrilhos coloridos levantados (área, frações de 100, multiplicação em retângulo).
 * - `cerca`: uma cerquinha em volta das casas pintadas (perímetro), lado por lado.
 * - `eixo`: um espelho vertical ou horizontal entre colunas/linhas (simetria).
 * - `pino` + `trilha`: um robozinho numa casa, olhando para uma direção, e o caminho que ele fez.
 * - `cortes`: linhas grossas entre colunas (para separar 20 | 3 na multiplicação).
 * Gira arrastando.
 */
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { criarPalco, plaquinha } from "./palco3d";

export type CasaM = { x: number; y: number; c: string; meia?: boolean };
export type CenaMalha = {
  w: number; h: number; casas: CasaM[]; cerca?: boolean; eixo?: { tipo: "v" | "h"; pos: number };
  pino?: { x: number; y: number; dir: 0 | 1 | 2 | 3 }; trilha?: [number, number][]; cortes?: number[]; rotulo?: string; legenda?: string; semGrade?: boolean; /** sem a queda das peças, para quando a criança pinta aos poucos */ rapido?: boolean;
};

const COR: Record<string, number> = { vermelho: 0xe2574c, azul: 0x3a6fd8, amarelo: 0xf2b33d, verde: 0x3fa860, roxo: 0x8a63c9, laranja: 0xe8873a, rosa: 0xe58fb3, cinza: 0xa9b0bf };

export default function Malha3D({ cena, chave, casos, onCaso, altura = 380 }: {
  cena: CenaMalha; chave?: string; casos?: CenaMalha[]; onCaso?: (c: CenaMalha) => void; altura?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const api = useRef<{ montar: (c: CenaMalha) => void } | null>(null);
  const cb = useRef(onCaso); cb.current = onCaso;

  useEffect(() => {
    const p = criarPalco(ref.current!, { fundo: 0x1d2433, az: 0, el: 1.12, dist: 14, distRetrato: 20, alvo: [0, 0, 0.7], sombras: true, elMax: 1.5 });
    const { cena: sc } = p;
    sc.add(new THREE.HemisphereLight(0xfff6e6, 0x2b3756, 1.05));
    const sol = new THREE.DirectionalLight(0xffffff, 1.4); sol.position.set(4, 12, 7); sol.castShadow = true; sol.shadow.mapSize.set(1024, 1024);
    Object.assign(sol.shadow.camera, { left: -10, right: 10, top: 10, bottom: -10 }); sc.add(sol);
    const mat = (c: number, r = 0.6) => new THREE.MeshStandardMaterial({ color: c, roughness: r });
    const mesa = new THREE.Mesh(new THREE.BoxGeometry(16, 0.3, 11), mat(0xc89a6a, 0.85)); mesa.position.set(0, -0.15, 0.4); mesa.receiveShadow = true; sc.add(mesa);

    let conteudo = new THREE.Group(); sc.add(conteudo);
    type Viva = { obj: THREE.Object3D; alvo: THREE.Vector3; nascer: number };
    let vivas: Viva[] = []; let t = 0;
    const limpar = () => {
      sc.remove(conteudo);
      conteudo.traverse((o) => {
        const m = o as THREE.Mesh; m.geometry?.dispose?.();
        const ma = m.material as THREE.Material | THREE.Material[] | undefined;
        (Array.isArray(ma) ? ma : ma ? [ma] : []).forEach((x) => { (x as THREE.SpriteMaterial).map?.dispose(); x.dispose(); });
      });
      conteudo = new THREE.Group(); sc.add(conteudo); vivas = [];
    };

    const montar = (c: CenaMalha) => {
      limpar();
      const L = Math.min(0.9, 13 / Math.max(c.w, 1), 8.6 / Math.max(c.h, 1));
      const x0 = (-c.w * L) / 2, z0 = 0.4 - (c.h * L) / 2;
      const cx = (x: number) => x0 + (x + 0.5) * L, cz = (y: number) => z0 + (y + 0.5) * L;
      const base = new THREE.Mesh(new THREE.BoxGeometry(c.w * L + 0.3, 0.1, c.h * L + 0.3), mat(0xfbf6ea, 0.9));
      base.position.set(0, 0.05, 0.4); base.receiveShadow = true; conteudo.add(base);
      if (!c.semGrade) {
        const pts: number[] = [];
        for (let i = 0; i <= c.w; i++) pts.push(x0 + i * L, 0.11, z0, x0 + i * L, 0.11, z0 + c.h * L);
        for (let j = 0; j <= c.h; j++) pts.push(x0, 0.11, z0 + j * L, x0 + c.w * L, 0.11, z0 + j * L);
        const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
        conteudo.add(new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0x9aa3b8 })));
      }
      const ocupada = new Set(c.casas.map((k) => `${k.x},${k.y}`));
      c.casas.forEach((k, i) => {
        let geo: THREE.BufferGeometry;
        if (k.meia) {
          const s = new THREE.Shape(); const a = L * 0.46;
          s.moveTo(-a, -a); s.lineTo(a, -a); s.lineTo(-a, a); s.closePath();
          geo = new THREE.ExtrudeGeometry(s, { depth: 0.16, bevelEnabled: false }); geo.rotateX(-Math.PI / 2);
        } else geo = new THREE.BoxGeometry(L * 0.92, 0.16, L * 0.92);
        const m = new THREE.Mesh(geo, mat(COR[k.c] ?? 0xa9b0bf, 0.45)); m.castShadow = true; m.receiveShadow = true;
        const alvo = new THREE.Vector3(cx(k.x), k.meia ? 0.12 : 0.2, cz(k.y));
        m.position.copy(alvo); conteudo.add(m); if (c.rapido) return;
        m.position.y += 3; m.visible = false;
        vivas.push({ obj: m, alvo, nascer: t + Math.min(i * 0.012, 1.4) });
      });
      if (c.cerca) {
        const madeira = mat(0x8a5a34, 0.8);
        const poste = new THREE.CylinderGeometry(0.05, 0.05, 0.5, 8);
        const tabua = new THREE.BoxGeometry(L, 0.07, 0.05);
        const lados: { x: number; z: number; rot: number }[] = [];
        c.casas.forEach((k) => {
          if (!ocupada.has(`${k.x},${k.y - 1}`)) lados.push({ x: cx(k.x), z: cz(k.y) - L / 2, rot: 0 });
          if (!ocupada.has(`${k.x},${k.y + 1}`)) lados.push({ x: cx(k.x), z: cz(k.y) + L / 2, rot: 0 });
          if (!ocupada.has(`${k.x - 1},${k.y}`)) lados.push({ x: cx(k.x) - L / 2, z: cz(k.y), rot: Math.PI / 2 });
          if (!ocupada.has(`${k.x + 1},${k.y}`)) lados.push({ x: cx(k.x) + L / 2, z: cz(k.y), rot: Math.PI / 2 });
        });
        lados.forEach((l, i) => {
          const g = new THREE.Group();
          [0.18, 0.36].forEach((y) => { const tb = new THREE.Mesh(tabua, madeira); tb.position.y = y; tb.castShadow = true; g.add(tb); });
          const p1 = new THREE.Mesh(poste, madeira); p1.position.set(-L / 2, 0.25, 0); g.add(p1);
          g.rotation.y = l.rot;
          const alvo = new THREE.Vector3(l.x, 0.1, l.z);
          g.position.copy(alvo).add(new THREE.Vector3(0, 2, 0)); g.visible = false; conteudo.add(g);
          vivas.push({ obj: g, alvo, nascer: t + 0.6 + i * 0.03 });
        });
      }
      if (c.eixo) {
        const vidro = new THREE.MeshStandardMaterial({ color: 0xbfe6ff, transparent: true, opacity: 0.45, roughness: 0.05, metalness: 0.3 });
        const esp = c.eixo.tipo === "v" ? new THREE.BoxGeometry(0.06, 0.9, c.h * L + 0.3) : new THREE.BoxGeometry(c.w * L + 0.3, 0.9, 0.06);
        const m = new THREE.Mesh(esp, vidro);
        if (c.eixo.tipo === "v") m.position.set(x0 + c.eixo.pos * L, 0.5, 0.4); else m.position.set(0, 0.5, z0 + c.eixo.pos * L);
        conteudo.add(m);
      }
      (c.cortes ?? []).forEach((col) => {
        const m = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.35, c.h * L + 0.4), mat(0x1d2433));
        m.position.set(x0 + col * L, 0.25, 0.4); conteudo.add(m);
      });
      if (c.trilha && c.trilha.length > 1) {
        const pts = c.trilha.map(([x, y]) => new THREE.Vector3(cx(x), 0.32, cz(y)));
        const curva = new THREE.CatmullRomCurve3(pts, false, "catmullrom", 0);
        conteudo.add(new THREE.Mesh(new THREE.TubeGeometry(curva, pts.length * 8, 0.06, 6, false), mat(0xf2b33d, 0.4)));
      }
      if (c.pino) {
        const g = new THREE.Group();
        const corpo = new THREE.Mesh(new THREE.CylinderGeometry(L * 0.28, L * 0.34, 0.6, 18), mat(0x3a6fd8, 0.4)); corpo.position.y = 0.42; corpo.castShadow = true; g.add(corpo);
        const cab = new THREE.Mesh(new THREE.SphereGeometry(L * 0.26, 18, 14), mat(0xfbf6ea, 0.5)); cab.position.y = 0.88; cab.castShadow = true; g.add(cab);
        const nariz = new THREE.Mesh(new THREE.ConeGeometry(L * 0.12, L * 0.32, 12), mat(0xe2574c, 0.5)); nariz.rotation.x = Math.PI / 2; nariz.position.set(0, 0.88, -L * 0.34); g.add(nariz);
        g.rotation.y = -c.pino.dir * (Math.PI / 2);
        const alvo = new THREE.Vector3(cx(c.pino.x), 0, cz(c.pino.y));
        g.position.copy(alvo).add(new THREE.Vector3(0, 2.5, 0)); g.visible = false; conteudo.add(g);
        vivas.push({ obj: g, alvo, nascer: t + 0.2 });
      }
      if (c.rotulo) { const pl = plaquinha(c.rotulo, { largura: Math.max(320, c.rotulo.length * 26), escala: 1.2 }); pl.position.set(0, c.h >= 10 ? 0.6 : 1.3, z0 - (c.h >= 10 ? 0.6 : 0.9)); conteudo.add(pl); }
      const e = c.h >= 10 ? 0.88 : 1; conteudo.scale.set(e, e, e); conteudo.position.z = c.h >= 10 ? 0.35 : 0;
    };
    api.current = { montar };

    p.aoQuadro((dt) => {
      t += dt;
      const k = Math.min(1, dt * 8);
      for (const v of vivas) {
        if (t < v.nascer) { v.obj.visible = false; continue; }
        v.obj.visible = true; v.obj.position.lerp(v.alvo, k);
      }
    });
    return () => { api.current = null; p.destruir(); };
  }, []);

  useEffect(() => {
    if (casos && casos.length) {
      let i = 0;
      const mostrar = () => { const c = casos[i]; api.current?.montar(c); cb.current?.(c); i = (i + 1) % casos.length; };
      const id0 = setTimeout(mostrar, 60);
      const id = setInterval(mostrar, 4200);
      return () => { clearTimeout(id0); clearInterval(id); };
    }
    const id0 = setTimeout(() => api.current?.montar(cena), 30);
    return () => clearTimeout(id0);
  }, [casos, chave]); // eslint-disable-line react-hooks/exhaustive-deps

  return <div className="viva-3d" ref={ref} style={{ height: altura }} role="img" aria-label={cena.legenda || `Malha ${cena.w} por ${cena.h} com ${cena.casas.length} casas pintadas`} />;
}
