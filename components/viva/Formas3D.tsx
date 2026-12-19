"use client";
/**
 * Formas planas (círculo, quadrado, triângulo, retângulo) como plaquinhas grossas deitadas na mesa, em 3D.
 * Duas arrumações:
 * - "fila": uma fileira (sequência/padrão). Peças com `vazio` aparecem como um molde tracejado com "?".
 *   Com `fio`, um cordão passa por todas as peças (colar de contas).
 * - "grupos": bandejas lado a lado, cada uma com suas peças e uma plaquinha de rótulo.
 * Cada peça pode estar girada (`rot`, em graus): o quadrado "de ponta" continua quadrado.
 * A forma "poli" desenha um polígono qualquer (pontos de 0 a 1), usado na oficina da malha de pontos.
 */
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { criarPalco, plaquinha } from "./palco3d";
import { HEX_FORMA, type CenaFormas, type PecaForma } from "./formas";
export type { CenaFormas, PecaForma } from "./formas";

type Viva = { obj: THREE.Object3D; alvo: THREE.Vector3; nascer: number; gira?: boolean };

function contorno(p: PecaForma): THREE.Shape {
  const s = new THREE.Shape();
  if (p.f === "circulo") { s.absarc(0, 0, 0.42, 0, Math.PI * 2, false); return s; }
  let pts: [number, number][];
  if (p.f === "quadrado") pts = [[-0.38, -0.38], [0.38, -0.38], [0.38, 0.38], [-0.38, 0.38]];
  else if (p.f === "retangulo") pts = [[-0.56, -0.28], [0.56, -0.28], [0.56, 0.28], [-0.56, 0.28]];
  else if (p.f === "triangulo") pts = [[-0.46, -0.36], [0.46, -0.36], [0, 0.44]];
  else {
    const raw = p.pts && p.pts.length >= 3 ? p.pts : [[0, 0], [1, 0], [0, 1]] as [number, number][];
    const xs = raw.map((q) => q[0]), ys = raw.map((q) => q[1]);
    const cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2;
    const lado = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys), 0.01);
    pts = raw.map(([x, y]) => [((x - cx) / lado) * 1.5, (-(y - cy) / lado) * 1.5]);
  }
  s.moveTo(pts[0][0], pts[0][1]);
  pts.slice(1).forEach(([x, y]) => s.lineTo(x, y));
  s.closePath();
  return s;
}

export default function Formas3D({ cena, chave, casos, onCaso, altura = 380 }: {
  cena: CenaFormas; chave?: string; casos?: CenaFormas[]; onCaso?: (c: CenaFormas) => void; altura?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const api = useRef<{ montar: (c: CenaFormas) => void } | null>(null);
  const cbCaso = useRef(onCaso); cbCaso.current = onCaso;

  useEffect(() => {
    const p = criarPalco(ref.current!, { fundo: 0x1d2433, az: 0, el: 0.82, dist: 10, distRetrato: 17, alvo: [0, 0.2, 0.3], sombras: true, elMax: 1.4 });
    const { cena: sc } = p;
    sc.add(new THREE.HemisphereLight(0xfff6e6, 0x2b3756, 1.05));
    const sol = new THREE.DirectionalLight(0xffffff, 1.5); sol.position.set(4, 12, 7); sol.castShadow = true; sol.shadow.mapSize.set(1024, 1024);
    Object.assign(sol.shadow.camera, { left: -10, right: 10, top: 10, bottom: -10 }); sc.add(sol);
    const mat = (c: number, r = 0.6) => new THREE.MeshStandardMaterial({ color: c, roughness: r });
    const mesa = new THREE.Mesh(new THREE.BoxGeometry(15, 0.3, 8.5), mat(0xc89a6a, 0.85)); mesa.position.set(0, -0.15, 0.3); mesa.receiveShadow = true; sc.add(mesa);

    const fazPeca = (pc: PecaForma, esc: number) => {
      const g = new THREE.ExtrudeGeometry(contorno(pc), { depth: 0.16, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 2, curveSegments: 36 });
      g.rotateX(-Math.PI / 2);
      const grupo = new THREE.Group();
      if (pc.vazio) {
        const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.22, roughness: 0.9 }));
        const borda = new THREE.LineSegments(new THREE.EdgesGeometry(g, 30), new THREE.LineDashedMaterial({ color: 0xfff3c4, dashSize: 0.08, gapSize: 0.06 }));
        borda.computeLineDistances();
        grupo.add(m, borda);
        const pl = plaquinha("?", { largura: 96, escala: 1.1, cor: "#1d2433", fundo: "#fff3c4" }); pl.position.set(0, 0.75, 0); grupo.add(pl);
      } else {
        const m = new THREE.Mesh(g, mat(HEX_FORMA[pc.c], 0.42)); m.castShadow = true; m.receiveShadow = true;
        grupo.add(m);
      }
      grupo.rotation.y = ((pc.rot ?? 0) * Math.PI) / 180;
      grupo.scale.setScalar(esc * (pc.g ? 1.3 : 1));
      return grupo;
    };

    let conteudo = new THREE.Group(); sc.add(conteudo);
    let vivas: Viva[] = [];
    let t = 0;
    const limpar = () => {
      sc.remove(conteudo);
      conteudo.traverse((o) => {
        const m = o as THREE.Mesh; m.geometry?.dispose?.();
        const ma = m.material as THREE.Material | THREE.Material[] | undefined;
        (Array.isArray(ma) ? ma : ma ? [ma] : []).forEach((x) => { (x as THREE.SpriteMaterial).map?.dispose(); x.dispose(); });
      });
      conteudo = new THREE.Group(); sc.add(conteudo); vivas = [];
    };
    const soltar = (obj: THREE.Object3D, alvo: THREE.Vector3, atraso: number, gira = false) => {
      obj.position.copy(alvo).add(new THREE.Vector3(0, 4, 0)); obj.visible = false; conteudo.add(obj);
      vivas.push({ obj, alvo, nascer: t + atraso, gira });
    };

    const montar = (c: CenaFormas) => {
      limpar();
      if (c.modo === "fila") {
        const n = Math.max(1, c.pecas.length);
        const porLinha = n > 9 ? Math.ceil(n / 2) : n;
        const linhas = Math.ceil(n / porLinha);
        const passo = Math.min(1.45, 13 / porLinha);
        const esc = Math.min(1.2, passo / 1.15);
        const zs = linhas === 1 ? [0.4] : [-0.6, 1.4];
        if (c.fio) {
          zs.slice(0, linhas).forEach((z, li) => {
            const k = Math.min(porLinha, n - li * porLinha);
            const fio = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, k * passo + 0.8, 8), mat(0xfbf6ea, 0.7));
            fio.rotation.z = Math.PI / 2; fio.position.set(((k - porLinha) * passo) / 2, 0.12, z); conteudo.add(fio);
          });
        }
        c.pecas.forEach((pc, i) => {
          const li = Math.floor(i / porLinha), j = i % porLinha;
          const x = (j - (porLinha - 1) / 2) * passo;
          soltar(fazPeca(pc, esc), new THREE.Vector3(x, 0.04, zs[li]), i * 0.09, !!pc.vazio);
        });
        if (c.rotulos?.[0]) { const pl = plaquinha(c.rotulos[0], { largura: 420, escala: 1.2 }); pl.position.set(0, 1.1, zs[0] - 1.3); conteudo.add(pl); }
      } else {
        const k = Math.max(1, c.grupos.length);
        const maior = Math.max(1, ...c.grupos.map((g) => g.length));
        const cols = Math.min(3, Math.ceil(Math.sqrt(maior)));
        const passo = 1.25, larg = cols * passo + 0.4, prof = Math.ceil(maior / cols) * passo + 0.4;
        const esc = Math.min(1, 14 / (k * larg + (k - 1) * 0.5));
        c.grupos.forEach((g, gi) => {
          const cx = (gi - (k - 1) / 2) * (larg + 0.5) * esc;
          const band = new THREE.Mesh(new THREE.BoxGeometry(larg * esc, 0.08, prof * esc), mat(c.marcado === gi ? 0xfff0b3 : 0xfbf6ea, 0.9));
          band.position.set(cx, 0.04, 0.4); band.receiveShadow = true; conteudo.add(band);
          if (c.rotulos?.[gi]) { const pl = plaquinha(c.rotulos[gi], { largura: c.rotulos[gi].length > 10 ? 460 : 320, escala: 1.2 }); pl.position.set(cx, 0.8, 0.4 - (prof * esc) / 2 - 0.65); conteudo.add(pl); }
          g.forEach((pc, j) => {
            const x = cx + ((j % cols) - (cols - 1) / 2) * passo * esc;
            const z = 0.4 + (Math.floor(j / cols) - (Math.ceil(g.length / cols) - 1) / 2) * passo * esc;
            soltar(fazPeca(pc, esc), new THREE.Vector3(x, 0.1, z), (gi * 4 + j) * 0.07);
          });
        });
      }
    };
    api.current = { montar };

    p.aoQuadro((dt) => {
      t += dt;
      const k = Math.min(1, dt * 7);
      for (const v of vivas) {
        if (t < v.nascer) { v.obj.visible = false; continue; }
        v.obj.visible = true;
        v.obj.position.lerp(v.gira ? v.alvo.clone().add(new THREE.Vector3(0, 0.15 + Math.sin((t - v.nascer) * 3) * 0.12, 0)) : v.alvo, k);
      }
    });
    return () => { api.current = null; p.destruir(); };
  }, []);

  useEffect(() => {
    if (casos && casos.length) {
      let i = 0;
      const mostrar = () => { const c = casos[i]; api.current?.montar(c); cbCaso.current?.(c); i = (i + 1) % casos.length; };
      const id0 = setTimeout(mostrar, 60);
      const id = setInterval(mostrar, 3800);
      return () => { clearTimeout(id0); clearInterval(id); };
    }
    const id0 = setTimeout(() => api.current?.montar(cena), 30);
    return () => clearTimeout(id0);
  }, [casos, chave]); // eslint-disable-line react-hooks/exhaustive-deps

  const desc = cena.modo === "fila" ? `Fileira com ${cena.pecas.length} formas` : `Bandejas com ${cena.grupos.map((g) => g.length).join(", ")} formas`;
  return <div className="viva-3d" ref={ref} style={{ height: altura }} role="img" aria-label={desc} />;
}
