"use client";
/**
 * Vitrine em 3D: objetos (desenhos) em pedestais coloridos sobre uma mesa redonda.
 * Tocar num objeto chama onToque; "marcados" sobem e brilham; "errado" faz o objeto balançar.
 * Com "casos", a vitrine troca sozinha de conjunto (usado na capa).
 */
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { criarPalco, plaquinha } from "./palco3d";

export type ItemVitrine = { e: string; rot?: string };
export type CasoVitrine = { itens: ItemVitrine[]; marcados?: number[]; legenda?: string };
export type ChaoVitrine = "mesa" | "grama" | "noite";

const CORES = [0xf2b33d, 0x5b8def, 0x4fb37a, 0xb07fe0, 0xef6f5e, 0x4fb3b8, 0xf28fb3, 0x9aa9bd];
const FUNDO: Record<ChaoVitrine, number> = { mesa: 0xfbe9c8, grama: 0xbfe6ff, noite: 0x141b33 };

function emoji(e: string) {
  const c = document.createElement("canvas"); c.width = 256; c.height = 256;
  const g = c.getContext("2d")!;
  g.font = "190px 'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji',sans-serif";
  g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(e, 128, 140);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true }));
  sp.scale.set(1.7, 1.7, 1);
  return sp;
}

export default function Vitrine3D({ itens, marcados = [], errado = null, chave = "", chao = "mesa", casos, onCaso, onToque, altura = 380 }: {
  itens: ItemVitrine[]; marcados?: number[]; errado?: { i: number; n: number } | null; chave?: string | number; chao?: ChaoVitrine;
  casos?: CasoVitrine[]; onCaso?: (c: CasoVitrine) => void; onToque?: (i: number) => void; altura?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const api = useRef<{ montar: (l: ItemVitrine[]) => void; marcar: (m: number[]) => void; balancar: (i: number) => void } | null>(null);
  const cb = useRef(onCaso); cb.current = onCaso;
  const tq = useRef(onToque); tq.current = onToque;

  useEffect(() => {
    const p = criarPalco(ref.current!, { fundo: FUNDO[chao], az: 0, el: 0.4, dist: 12.5, distRetrato: 21, alvo: [0, 1.3, 0], sombras: true, elMin: 0.12, elMax: 1.15, auto: 0.06 });
    const { cena, cam } = p;
    cena.add(new THREE.HemisphereLight(0xffffff, chao === "noite" ? 0x222a4a : 0x8a6a4a, chao === "noite" ? 0.7 : 1.1));
    const sol = new THREE.DirectionalLight(chao === "noite" ? 0xbfd0ff : 0xfff4e0, chao === "noite" ? 1.0 : 1.6); sol.position.set(5, 11, 7); sol.castShadow = true; sol.shadow.mapSize.set(1024, 1024);
    Object.assign(sol.shadow.camera, { left: -10, right: 10, top: 10, bottom: -10 }); cena.add(sol);
    const mat = (c: number, r = 0.6) => new THREE.MeshStandardMaterial({ color: c, roughness: r });

    if (chao === "grama") {
      const g = new THREE.Mesh(new THREE.CircleGeometry(30, 48), mat(0x8cc56b, 1)); g.rotation.x = -Math.PI / 2; g.receiveShadow = true; cena.add(g);
    } else if (chao === "noite") {
      const g = new THREE.Mesh(new THREE.CircleGeometry(30, 48), mat(0x2a3a2a, 1)); g.rotation.x = -Math.PI / 2; g.receiveShadow = true; cena.add(g);
      const pts = new THREE.BufferGeometry(); const arr: number[] = [];
      let s = 7; const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
      for (let i = 0; i < 400; i++) { const a = rnd() * Math.PI * 2, b = 0.15 + rnd() * 1.3; arr.push(Math.cos(a) * Math.cos(b) * 60, Math.sin(b) * 60, Math.sin(a) * Math.cos(b) * 60); }
      pts.setAttribute("position", new THREE.Float32BufferAttribute(arr, 3));
      cena.add(new THREE.Points(pts, new THREE.PointsMaterial({ color: 0xffffff, size: 0.35 })));
    }
    const mesa = new THREE.Mesh(new THREE.CylinderGeometry(7.4, 7.4, 0.35, 64), mat(chao === "mesa" ? 0xa8754c : 0xd9c7a6, 0.8));
    mesa.position.y = -0.18; mesa.receiveShadow = true; cena.add(mesa);

    type Obj = { g: THREE.Group; ped: THREE.Mesh; anel: THREE.Mesh; sp: THREE.Sprite; base: THREE.Vector3; marcado: number; bal: number };
    let objs: Obj[] = [];
    const grupo = new THREE.Group(); cena.add(grupo);
    let t = 0;
    const montar = (l: ItemVitrine[]) => {
      objs.forEach((o) => grupo.remove(o.g)); objs = [];
      const n = l.length, porLinha = n > 5 ? Math.ceil(n / 2) : n;
      l.forEach((it, i) => {
        const linha = Math.floor(i / porLinha), col = i % porLinha, nl = linha === 0 ? Math.min(porLinha, n) : n - porLinha;
        const x = (col - (nl - 1) / 2) * 2.5, z = n > 5 ? (linha === 0 ? -1.4 : 1.6) : 0.3;
        const g = new THREE.Group();
        const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.95, 0.6, 32), mat(CORES[i % CORES.length], 0.45)); ped.position.y = 0.3; ped.castShadow = true; ped.receiveShadow = true; g.add(ped);
        const anel = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.07, 8, 40), new THREE.MeshStandardMaterial({ color: 0xfff3b0, emissive: 0xffd34d, emissiveIntensity: 0.9 }));
        anel.rotation.x = Math.PI / 2; anel.position.y = 0.62; anel.visible = false; g.add(anel);
        const sp = emoji(it.e); sp.position.y = 1.55; g.add(sp);
        if (it.rot) { const pl = plaquinha(it.rot, { largura: Math.max(200, 70 + it.rot.length * 30), escala: 0.95, fundo: "#ffffff" }); pl.position.y = 2.75; g.add(pl); }
        const base = new THREE.Vector3(x, 0, z); g.position.copy(base);
        g.traverse((o) => (o.userData.idx = i)); grupo.add(g);
        objs.push({ g, ped, anel, sp, base, marcado: 0, bal: -9 });
      });
    };
    const marcar = (m: number[]) => objs.forEach((o, i) => (o.marcado = m.includes(i) ? 1 : 0));
    const balancar = (i: number) => { if (objs[i]) objs[i].bal = t; };
    api.current = { montar, marcar, balancar };

    const ray = new THREE.Raycaster();
    p.aoToque((n) => {
      if (!tq.current) return;
      ray.setFromCamera(n, cam);
      const hit = ray.intersectObjects(objs.map((o) => o.g), true)[0];
      if (hit && typeof hit.object.userData.idx === "number") tq.current(hit.object.userData.idx);
    });

    p.aoQuadro((dt) => {
      t += dt;
      objs.forEach((o, i) => {
        const alvoY = o.marcado ? 0.45 : 0;
        o.g.position.y += (alvoY - o.g.position.y) * Math.min(1, dt * 6);
        o.anel.visible = !!o.marcado;
        o.sp.position.y = 1.55 + Math.sin(t * 2 + i) * 0.06 + (o.marcado ? Math.abs(Math.sin(t * 5)) * 0.15 : 0);
        o.ped.rotation.y += dt * (o.marcado ? 1.5 : 0.2);
        const k = t - o.bal;
        o.g.position.x = o.base.x + (k < 0.6 ? Math.sin(k * 40) * 0.15 : 0);
      });
    });
    return () => { api.current = null; p.destruir(); };
  }, [chao]);

  const chaveI = JSON.stringify(itens) + String(chave);
  useEffect(() => {
    if (casos && casos.length) {
      let i = 0;
      const ir = () => { const c = casos[i]; api.current?.montar(c.itens); api.current?.marcar(c.marcados ?? []); cb.current?.(c); i = (i + 1) % casos.length; };
      const id0 = setTimeout(ir, 60);
      const id = setInterval(ir, 3800);
      return () => { clearTimeout(id0); clearInterval(id); };
    }
    const id = setTimeout(() => { api.current?.montar(itens); api.current?.marcar(marcados); }, 30);
    return () => clearTimeout(id);
  }, [casos, chaveI]); // eslint-disable-line react-hooks/exhaustive-deps
  const chaveM = JSON.stringify(marcados);
  useEffect(() => { if (!casos) api.current?.marcar(marcados); }, [chaveM]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (errado) api.current?.balancar(errado.i); }, [errado?.n]); // eslint-disable-line react-hooks/exhaustive-deps

  return <div className="viva-3d" ref={ref} style={{ height: altura }} role="img" aria-label={`Vitrine em 3D com ${itens.map((x) => x.rot || x.e).join(", ")}: toque nos objetos e arraste para girar`} />;
}
