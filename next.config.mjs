/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/kit-observacao", destination: "/olhar-atento", permanent: true },
      // /laboratorios é a Central. Os endereços antigos /laboratorios/<fase> continuam indo para as Fases Vivas;
      // os simuladores novos da Central ficam fora desta regra.
      { source: "/laboratorios/:slug((?!(?:multiplicacao|relogio-interativo|mercadinho-virtual)$)[^/.]+)", destination: "/vivas/:slug", permanent: false },
      { source: "/habilidades/3-ano-nao-sabe-ler", destination: "/duvidas/crianca-no-3-ano-nao-sabe-ler", permanent: true },
      { source: "/superacao/3-ano-nao-sabe-ler", destination: "/duvidas/crianca-no-3-ano-nao-sabe-ler", permanent: true },
      { source: "/superacao", destination: "/habilidades", permanent: true },
      { source: "/superacao/:slug", destination: "/habilidades/:slug", permanent: true },
    ];
  },
  async headers() {
    return [
      // PDFs ficam fora da busca: quem procura cai na página da apostila (que pede a conta grátis)
      { source: "/(.*\\.pdf)", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
