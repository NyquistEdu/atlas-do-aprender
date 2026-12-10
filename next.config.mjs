/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/kit-observacao", destination: "/olhar-atento", permanent: true },
      { source: "/laboratorios", destination: "/vivas", permanent: false },
      { source: "/laboratorios/:slug", destination: "/vivas/:slug", permanent: false },
      { source: "/habilidades/3-ano-nao-sabe-ler", destination: "/duvidas/crianca-no-3-ano-nao-sabe-ler", permanent: true },
      { source: "/superacao/3-ano-nao-sabe-ler", destination: "/duvidas/crianca-no-3-ano-nao-sabe-ler", permanent: true },
      { source: "/superacao", destination: "/habilidades", permanent: true },
      { source: "/superacao/:slug", destination: "/habilidades/:slug", permanent: true },
    ];
  },
  async headers() {
    return [
      // TEMP upload Kiwify
      { source: "/kb7407246330d0c2b/:f*", headers: [{ key: "Access-Control-Allow-Origin", value: "https://dashboard.kiwify.com.br" }] },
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
