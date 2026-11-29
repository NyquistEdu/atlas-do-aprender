"use client";
/**
 * Peças coloridas na mesa, em 3D. Três arrumações:
 * - "grupos": bandejas lado a lado, cada uma com suas peças (separar por cor, forma ou tamanho).
 * - "pares": duas fileiras alinhadas uma a uma, com um fio ligando cada par; quem fica sem par pula (comparar).
 * - "torres": pilhas de cubinhos de alturas diferentes (ordenar do menor para o maior).
 * Tocar numa bandeja, fileira ou torre chama onToque(índice). Gira arrastando.
 */
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { criarPalco, plaquinha } from "./palco3d";

import { type CenaPecas, type Cor, type Peca } from "./pecas";
export type { CenaPecas, Cor, Peca } from "./pecas";

const COR3: Record<Cor, number> = { vermelho: 0xe2574c, azul: 0x3a6fd8, amarelo: 0xf2b33d, verde: 0x3fa860 };

type Viva = { obj: THREE.Object3D; alvo: THREE.Vector3; nascer: number; pula?: boolean };

export default function Pecas3D({ cena, chave, casos, onCaso, onToque, altura = 380 }: {
  cena: CenaPecas; chave?: string; casos?: CenaPecas[]; onCaso?: (c: CenaPecas) => void; onToque?: (i: number) => void; altura?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const api = useRef<{ montar: (c: CenaPecas) => void } | null>(null);
  const cbCaso = useRef(onCaso); cbCaso.current = onCaso;
  const cbToque = useRef(onToque); cbToque.current = onToque;

  useEffect(() => {
    const p = criarPalco(ref.current!, { fundo: 0x1d2433, az: 0, el: 0.62, dist: 13, distRetrato: 20, alvo: [0, 0.6, 0.3], sombras: true, elMax: 1.3 });
    const { cena: sc, cam } = p;
    sc.add(new THREE.HemisphereLight(0xfff6e6, 0x2b3756, 1.05));
    const sol = new THREE.DirectionalLight(0xffffff, 1.5); sol.position.set(4, 12, 7); sol.castShadow = true; sol.shadow.mapSize.set(1024, 1024);
    Object.assign(sol.shadow.camera, { left: -10, right: 10, top: 10, bottom: -10 }); sc.add(sol);
    const mat = (c: number, r = 0.6) => new THREE.MeshStandardMaterial({ color: c, roughness: r });
    const mesa = new THREE.Mesh(new THREE.BoxGeometry(15, 0.3, 8.5), mat(0xc89a6a, 0.85)); mesa.position.set(0, -0.15, 0.3); mesa.receiveShadow = true; sc.add(mesa);

    const gCubo = new THREE.BoxGeometry(0.5, 0.5, 0.5), gBola = new THREE.SphereGeometry(0.29, 22, 16), gCone = new THREE.ConeGeometry(0.3, 0.6, 22);
    const mats: Record<Cor, THREE.Material> = { vermelho: mat(COR3.vermelho, 0.45), azul: mat(COR3.azul, 0.45), amarelo: mat(COR3.amarelo, 0.45), verde: mat(COR3.verde, 0.45) };
    const fazPeca = (pc: Peca) => {
      const m = new THREE.Mesh(pc.f === "cubo" ? gCubo : pc.f === "bola" ? gBola : gCone, mats[pc.c]);
      m.castShadow = true; const s = pc.g ? 1.35 : 0.8; m.scale.setScalar(s); m.userData.s = s;
      m.userData.y = (pc.f === "cubo" ? 0.25 : pc.f === "bola" ? 0.29 : 0.3) * s;
      return m;
    };

    let conteudo = new THREE.Group(); sc.add(conteudo);
    let vivas: Viva[] = [], alvos: THREE.Object3D[] = [];
    let t = 0;
    const limpar = () => {
      sc.remove(conteudo);
      conteudo.traverse((o) => { const m = o as THREE.Mesh; if (m.geometry && ![gCubo, gBola, gCone].includes(m.geometry as never)) m.geometry.dispose(); const sp = o as THREE.Sprite; if (sp.isSprite) { sp.material.map?.dispose(); sp.material.dispose(); } });
      conteudo = new THREE.Group(); sc.add(conteudo); vivas = []; alvos = [];
    };
    const soltar = (obj: THREE.Object3D, alvo: THREE.Vector3, atraso: number, pula = false) => {
      obj.position.copy(alvo).add(new THREE.Vector3(0, 4, 0)); obj.visible = false; conteudo.add(obj);
      vivas.push({ obj, alvo, nascer: t + atraso, pula });
    };

    const montar = (c: CenaPecas) => {
      limpar();
      const k = Math.max(1, c.grupos.length);
      let i0 = 0;
      if (c.modo === "grupos") {
        const maior = Math.max(1, ...c.grupos.map((g) => g.length));
        const cols = Math.min(4, Math.ceil(Math.sqrt(maior)) + (maior > 4 ? 0 : 0));
        const passo = 0.85, larg = cols * passo + 0.5, prof = Math.ceil(maior / cols) * passo + 0.5;
        const gap = Math.min(0.6, (14 - k * larg) / Math.max(1, k));
        const esc = Math.min(1, 14 / (k * larg + (k - 1) * 0.5));
        c.grupos.forEach((g, gi) => {
          const cx = (gi - (k - 1) / 2) * (larg + Math.max(0.3, gap)) * esc;
          const band = new THREE.Mesh(new THREE.BoxGeometry(larg * esc, 0.1, prof * esc), mat(c.marcado === gi ? 0xfff0b3 : 0xfbf6ea, 0.9));
          band.position.set(cx, 0.05, 0.4); band.receiveShadow = true; band.userData.gi = gi; conteudo.add(band); alvos.push(band);
          if (c.rotulos?.[gi]) { const pl = plaquinha(c.rotulos[gi], { largura: 300, escala: 1.25 }); pl.position.set(cx, 0.8, 0.4 - (prof * esc) / 2 - 0.7); conteudo.add(pl); }
          g.forEach((pc, j) => {
            const m = fazPeca(pc); m.scale.multiplyScalar(esc);
            const x = cx + ((j % cols) - (cols - 1) / 2) * passo * esc;
            const z = 0.4 + (Math.floor(j / cols) - (Math.ceil(g.length / cols) - 1) / 2) * passo * esc;
            soltar(m, new THREE.Vector3(x, 0.1 + m.userData.y * esc, z), (i0++) * 0.06);
          });
        });
      } else if (c.modo === "pares") {
        const n = Math.max(...c.grupos.map((g) => g.length), 1);
        const passo = Math.min(1.1, 11 / n);
        const zs = [-0.9, 1.3];
        c.grupos.slice(0, 2).forEach((g, gi) => {
          const faixa = new THREE.Mesh(new THREE.BoxGeometry(n * passo + 0.6, 0.06, 1.2), mat(gi === 0 ? 0xe3ecff : 0xfff0d6, 0.9));
          faixa.position.set(0.6, 0.03, zs[gi]); faixa.receiveShadow = true; faixa.userData.gi = gi; conteudo.add(faixa); alvos.push(faixa);
          if (c.rotulos?.[gi]) { const pl = plaquinha(c.rotulos[gi], { largura: 320, escala: 1.15 }); pl.position.set(0.6 - (n * passo) / 2 - 1.9, 0.6, zs[gi]); conteudo.add(pl); }
          g.forEach((pc, j) => {
            const m = fazPeca(pc);
            const outro = c.grupos[1 - gi]?.length ?? 0;
            soltar(m, new THREE.Vector3(0.6 + (j - (n - 1) / 2) * passo, 0.06 + m.userData.y, zs[gi]), j * 0.12 + gi * 0.05, j >= outro);
          });
        });
        const pares = Math.min(c.grupos[0]?.length ?? 0, c.grupos[1]?.length ?? 0);
        for (let j = 0; j < pares; j++) {
          const fio = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, zs[1] - zs[0] - 0.7, 6), mat(0x1d2433));
          fio.rotation.x = Math.PI / 2;
          soltar(fio, new THREE.Vector3(0.6 + (j - (n - 1) / 2) * passo, 0.12, (zs[0] + zs[1]) / 2), 0.25 + n * 0.12 + j * 0.15);
        }
      } else {
        const passo = Math.min(1.6, 12 / k);
        c.grupos.forEach((g, gi) => {
          const x = (gi - (k - 1) / 2) * passo;
          const base = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.08, 28), mat(c.marcado === gi ? 0xf6d35b : 0xfbf6ea, 0.9));
          base.position.set(x, 0.04, 0.4); base.userData.gi = gi; conteudo.add(base); alvos.push(base);
          const alvoInv = new THREE.Mesh(new THREE.BoxGeometry(0.9, g.length * 0.52 + 0.4, 0.9), new THREE.MeshBasicMaterial({ visible: false }));
          alvoInv.position.set(x, (g.length * 0.52) / 2, 0.4); alvoInv.userData.gi = gi; conteudo.add(alvoInv); alvos.push(alvoInv);
          g.forEach((pc, j) => {
            const m = new THREE.Mesh(gCubo, mats[pc.c]); m.castShadow = true;
            soltar(m, new THREE.Vector3(x, 0.33 + j * 0.52, 0.4), gi * 0.15 + j * 0.07);
          });
          if (c.rotulos?.[gi]) { const pl = plaquinha(c.rotulos[gi], { largura: 160, escala: 1.1 }); pl.position.set(x, g.length * 0.52 + 0.75, 0.4); soltar(pl, pl.position.clone(), gi * 0.15 + g.length * 0.07 + 0.2); }
        });
      }
      if (c.legenda) { /* a legenda fica fora do 3D, no texto da tela */ }
    };
    api.current = { montar };

    const ray = new THREE.Raycaster();
    p.aoToque((ndc) => {
      ray.setFromCamera(ndc, cam);
      const hit = ray.intersectObjects(alvos, false)[0];
      if (hit && typeof hit.object.userData.gi === "number") cbToque.current?.(hit.object.userData.gi);
    });

    p.aoQuadro((dt) => {
      t += dt;
      const k = Math.min(1, dt * 7);
      for (const v of vivas) {
        if (t < v.nascer) { v.obj.visible = false; continue; }
        v.obj.visible = true;
        const alvo = v.pula ? v.alvo.clone().add(new THREE.Vector3(0, Math.abs(Math.sin((t - v.nascer) * 4)) * 0.35, 0)) : v.alvo;
        v.obj.position.lerp(alvo, k);
      }
    });
    return () => { api.current = null; p.destruir(); };
  }, []);

  useEffect(() => {
    if (casos && casos.length) {
      let i = 0;
      const mostrar = () => { const c = casos[i]; api.current?.montar(c); cbCaso.current?.(c); i = (i + 1) % casos.length; };
      const id0 = setTimeout(mostrar, 60);
      const id = setInterval(mostrar, 3600);
      return () => { clearTimeout(id0); clearInterval(id); };
    }
    const id0 = setTimeout(() => api.current?.montar(cena), 30);
    return () => clearTimeout(id0);
  }, [casos, chave]); // eslint-disable-line react-hooks/exhaustive-deps

  const desc = cena.modo === "pares" ? `Duas fileiras ligadas uma a uma: ${cena.grupos.map((g) => g.length).join(" e ")} peças`
    : cena.modo === "torres" ? `Torres de cubinhos com ${cena.grupos.map((g) => g.length).join(", ")} andares`
    : `Bandejas com ${cena.grupos.map((g) => g.length).join(", ")} peças`;
  return <div className="viva-3d" ref={ref} style={{ height: altura }} role="img" aria-label={desc} />;
}
