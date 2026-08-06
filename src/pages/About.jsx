const values = [
  {
    title: "Misión",
    desc: "Elevar la creación de campañas digitales con una experiencia fluida y moderna, optimizada para conversiones.",
  },
  {
    title: "Visión",
    desc: "Ser la herramienta de referencia para equipos que necesitan generar campañas de email sin perder velocidad ni estilo.",
  },
  {
    title: "Valores",
    desc: "Simplicidad, profesionalismo y profundidad visual en cada pantalla para que el producto no se sienta plano.",
  },
];

const highlights = [
  {
    title: "Diseño moderno",
    desc: "Un estilo dark con acentos violeta/índigo, sombras suaves y tipografía cuidada para mantener la experiencia profesional y atractiva.",
  },
  {
    title: "Flujo público",
    desc: "Las secciones públicas están pensadas para presentar funciones, precios y documentación sin necesidad de iniciar sesión.",
  },
];

export default function AboutPage() {
  return (
    <div className="w-full py-16 px-4">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <h1
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ color: "var(--text-primary)" }}
          >
            Acerca de Web2AD
          </h1>
          <p
            className="text-lg max-w-2xl mx-auto"
            style={{ color: "var(--text-secondary)" }}
          >
            Web2AD combina scraping de contenido, generación con IA y envío por
            Gmail en una sola plataforma. Diseñada para equipos que necesitan
            resultados rápidos y visuales.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3 mb-6">
          {values.map((v, idx) => (
            <div
              key={idx}
              className="rounded-2xl p-6"
              style={{
                background: "var(--bg-surface)",
                border: "1px solid var(--border)",
              }}
            >
              <h2
                className="text-base font-semibold mb-2"
                style={{ color: "var(--text-primary)" }}
              >
                {v.title}
              </h2>
              <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                {v.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {highlights.map((h, idx) => (
            <div
              key={idx}
              className="rounded-2xl p-6"
              style={{
                background: "var(--bg-surface)",
                border: "1px solid var(--border)",
              }}
            >
              <h3
                className="text-sm font-semibold mb-2"
                style={{ color: "var(--accent-light)" }}
              >
                {h.title}
              </h3>
              <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                {h.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
