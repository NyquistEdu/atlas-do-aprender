/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/kit-observacao", destination: "/olhar-atento", permanent: true },
      { source: "/laboratorios", destination: "/vivas", permanent: false },
      { source: "/laboratorios/:slug", destination: "/vivas/:slug", permanent: false },
      // treinos que passaram a vir junto com a apostila paga do mesmo tema
      { source: "/apostilas/treino-ouvir-as-letras", destination: "/apostilas/ouvir-as-letras", permanent: false },
      { source: "/apostilas/treino-escrever-o-nome", destination: "/apostilas/escrever-o-nome", permanent: false },
      { source: "/apostilas/treino-ler-o-que-eu-sei", destination: "/apostilas/ler-o-que-eu-sei", permanent: false },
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
