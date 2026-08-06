import { BookOpen, Zap, Shield, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

/**
 * Página de Documentación - Ruta pública
 * Accesible en /docs sin necesidad de autenticación
 */
export default function DocsPage() {
  const sections = [
    {
      icon: Zap,
      title: "Inicio rápido",
      description: "Comienza en minutos",
      items: ["Crear una cuenta", "Pegar URL", "Generar y revisar resultados"],
      accent: {
        bg: "var(--accent-dim)",
        border: "rgba(13,148,136,0.2)",
        color: "var(--accent-light)",
      },
    },
    {
      icon: Shield,
      title: "Seguridad",
      description: "Protege tus datos",
      items: [
        "Autenticación OAuth2",
        "Encriptación de datos",
        "Buenas prácticas de privacidad",
      ],
      accent: {
        bg: "rgba(34,211,238,0.08)",
        border: "rgba(34,211,238,0.2)",
        color: "#67e8f9",
      },
    },
    {
      icon: BookOpen,
      title: "Guías",
      description: "Cómo sacar el máximo provecho",
      items: [
        "Mejores prácticas",
        "Casos de uso",
        "Resolución de problemas comunes",
      ],
      accent: {
        bg: "rgba(251,191,36,0.08)",
        border: "rgba(251,191,36,0.2)",
        color: "#fcd34d",
      },
    },
  ];

  const steps = [
    {
      n: 1,
      title: "Crear cuenta",
      desc: "Regístrate con tu email o conecta con OAuth. Solo tarda un minuto.",
    },
    {
      n: 2,
      title: "Pegar URL",
      desc: "Ingresa la URL de tu sitio web o contenido que deseas convertir en campaña.",
    },
    {
      n: 3,
      title: "Generar",
      desc: 'Haz clic en "Generar" y la plataforma creará un email listo para enviar.',
    },
    {
      n: 4,
      title: "Enviar o exportar",
      desc: "Envía directamente por Gmail o exporta el HTML para tu proveedor favorito.",
    },
  ];

  const features = [
    {
      title: "Generación automática",
      desc: "Produce campañas completas a partir de una URL en segundos.",
    },
    {
      title: "Plantillas profesionales",
      desc: "Acceso a 15 plantillas diseñadas para distintos casos de uso.",
    },
    {
      title: "Integración Gmail",
      desc: "Envía tus campañas directamente a contactos seleccionados.",
    },
    {
      title: "Editor con IA",
      desc: "Refina el contenido con instrucciones en lenguaje natural.",
    },
    {
      title: "Historial completo",
      desc: "Accede a todas tus generaciones anteriores en cualquier momento.",
    },
    {
      title: "Analítica",
      desc: "Estadísticas sobre el rendimiento de tus campañas.",
    },
  ];

  return (
    <div className="w-full py-16 px-4">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="text-center mb-14">
          <h1
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{ color: "var(--text-primary)" }}
          >
            Documentación
          </h1>
          <p
            className="text-lg max-w-xl mx-auto"
            style={{ color: "var(--text-secondary)" }}
          >
            Todo lo que necesitas saber para usar Web2AD al máximo.
          </p>
        </div>

        {/* Quick nav cards */}
        <div className="grid md:grid-cols-3 gap-4 mb-16">
          {sections.map((section, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl transition"
              style={{
                background: "var(--bg-surface)",
                border: "1px solid var(--border)",
              }}
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center mb-3"
                style={{
                  background: section.accent.bg,
                  border: `1px solid ${section.accent.border}`,
                }}
              >
                <section.icon
                  size={16}
                  style={{ color: section.accent.color }}
                />
              </div>
              <h3
                className="font-semibold text-sm mb-1"
                style={{ color: "var(--text-primary)" }}
              >
                {section.title}
              </h3>
              <p
                className="text-xs mb-3"
                style={{ color: "var(--text-muted)" }}
              >
                {section.description}
              </p>
              <ul className="space-y-1.5">
                {section.items.map((item, i) => (
                  <li
                    key={i}
                    className="text-xs"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    → {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Main content */}
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* Quick start */}
            <section
              className="p-7 rounded-2xl"
              style={{
                background: "var(--bg-surface)",
                border: "1px solid var(--border)",
              }}
            >
              <h2
                className="text-xl font-bold mb-6"
                style={{ color: "var(--text-primary)" }}
              >
                Inicio rápido
              </h2>
              <div className="space-y-5">
                {steps.map((step) => (
                  <div key={step.n} className="flex gap-3">
                    <span
                      className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold shrink-0"
                      style={{
                        background: "var(--accent-dim)",
                        color: "var(--accent-light)",
                      }}
                    >
                      {step.n}
                    </span>
                    <div>
                      <h3
                        className="text-sm font-semibold mb-1"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {step.title}
                      </h3>
                      <p
                        className="text-sm"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Features */}
            <section>
              <h2
                className="text-xl font-bold mb-4"
                style={{ color: "var(--text-primary)" }}
              >
                Características principales
              </h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl"
                    style={{
                      background: "var(--bg-surface)",
                      border: "1px solid var(--border)",
                    }}
                  >
                    <h3
                      className="text-sm font-semibold mb-1"
                      style={{ color: "var(--accent-light)" }}
                    >
                      {feature.title}
                    </h3>
                    <p
                      className="text-xs"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {feature.desc}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* CTA column */}
          <aside
            className="p-6 rounded-2xl h-fit"
            style={{
              background: "var(--bg-surface)",
              border: "1px solid var(--border)",
            }}
          >
            <h3
              className="text-sm font-semibold mb-2"
              style={{ color: "var(--text-primary)" }}
            >
              Resumen rápido
            </h3>
            <p className="text-sm mb-5" style={{ color: "var(--text-muted)" }}>
              Web2AD convierte contenido web en campañas de email listas para
              enviar. Enfócate en el mensaje, nosotros nos encargamos del diseño
              y la entrega.
            </p>
            <div className="space-y-2.5">
              <Link
                to="/register"
                className="flex items-center justify-center gap-1.5 w-full rounded-xl py-2.5 text-sm font-semibold transition"
                style={{ background: "var(--accent)", color: "#fff" }}
              >
                Crear cuenta gratis
                <ArrowRight size={14} />
              </Link>
              <Link
                to="/pricing"
                className="block text-center text-sm py-2 transition"
                style={{ color: "var(--accent-light)" }}
              >
                Ver planes y precios
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
