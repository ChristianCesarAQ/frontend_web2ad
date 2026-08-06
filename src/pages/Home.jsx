import { Link } from "react-router-dom";
import {
  Zap,
  Mail,
  Image,
  BarChart2,
  Globe,
  Layers,
  ArrowRight,
  Check,
  ChevronRight,
  Sparkles,
} from "lucide-react";

const PLANS = [
  {
    name: "Free",
    price: "$0",
    period: "Siempre gratis",
    description: "Para explorar la plataforma",
    features: [
      "5 generaciones/mes",
      "1 plantilla de email",
      "Imágenes básicas con IA",
      "Soporte por email",
    ],
    cta: "Empezar gratis",
    href: "/register",
    popular: false,
  },
  {
    name: "Pro",
    price: "$29",
    period: "/ mes",
    description: "Para profesionales y agencias",
    features: [
      "100 generaciones/mes",
      "15 plantillas premium",
      "Imágenes de alta calidad",
      "Envío Gmail ilimitado",
      "Generación de anuncios sociales",
      "Soporte prioritario",
    ],
    cta: "Probar 7 días gratis",
    href: "/register",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "Para equipos grandes",
    features: [
      "Generaciones ilimitadas",
      "API personalizada",
      "Integración custom",
      "Gestión de equipo",
      "SSO / Active Directory",
      "Soporte 24/7 dedicado",
    ],
    cta: "Contactar ventas",
    href: "/register",
    popular: false,
  },
];

const FEATURES = [
  {
    icon: Globe,
    title: "Scraping inteligente",
    desc: "Extrae automáticamente título, descripción, imágenes y propuesta de valor de cualquier URL en segundos.",
    color: "#2DD4BF",
    bg: "rgba(13,148,136,0.1)",
  },
  {
    icon: Sparkles,
    title: "IA generativa",
    desc: "GPT-4 redacta copies persuasivos adaptados a cada canal: email, Instagram, LinkedIn o Twitter.",
    color: "#60a5fa",
    bg: "rgba(59,130,246,0.1)",
  },
  {
    icon: Layers,
    title: "15+ plantillas",
    desc: "Diseños profesionales para email marketing: minimal, luxury, dark, estacional y más.",
    color: "#34d399",
    bg: "rgba(52,211,153,0.08)",
  },
  {
    icon: Mail,
    title: "Gmail integrado",
    desc: "Conecta tu Gmail y envía campañas a listas de contactos sin salir de la plataforma.",
    color: "#fb923c",
    bg: "rgba(251,146,60,0.1)",
  },
  {
    icon: Image,
    title: "Imágenes con IA",
    desc: "Genera imágenes publicitarias únicas adaptadas al producto y la plataforma destino.",
    color: "#f472b6",
    bg: "rgba(244,114,182,0.1)",
  },
  {
    icon: BarChart2,
    title: "Historial completo",
    desc: "Guarda, revisa y reutiliza todas tus campañas anteriores con un solo clic.",
    color: "#fcd34d",
    bg: "rgba(251,191,36,0.08)",
  },
];

const STEPS = [
  {
    num: "01",
    title: "Pega tu URL",
    desc: "Ingresa la URL de tu producto, landing page o servicio. Web2AD extrae toda la información relevante automáticamente.",
    accent: "#2DD4BF",
  },
  {
    num: "02",
    title: "Elige plantilla",
    desc: "Selecciona entre 15+ templates profesionales y personaliza el tono, idioma y estilo en segundos.",
    accent: "#60a5fa",
  },
  {
    num: "03",
    title: "Publica o exporta",
    desc: "Envía directamente por Gmail, exporta el HTML o copia el copy para tus anuncios sociales. Listo.",
    accent: "#34d399",
  },
];

export default function Home() {
  return (
    <div className="w-full">
      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden pt-28 pb-20 px-4">
        {/* Background glow orbs */}
        <div
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-700 h-400 rounded-full opacity-30"
          style={{
            background:
              "radial-gradient(ellipse, rgba(13,148,136,0.25) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
        <div
          className="pointer-events-none absolute top-40 right-0 w-80 h-80 rounded-full opacity-20"
          style={{
            background:
              "radial-gradient(circle, rgba(59,130,246,0.2) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />

        <div className="mx-auto max-w-4xl text-center relative">
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold mb-8"
            style={{
              background: "rgba(13,148,136,0.1)",
              border: "1px solid rgba(13,148,136,0.25)",
              color: "#2DD4BF",
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full inline-block animate-pulse"
              style={{ background: "#2DD4BF" }}
            />
            Plataforma de marketing impulsada por IA
          </div>

          {/* Headline */}
          <h1
            className="text-5xl md:text-7xl font-bold mb-6 leading-[1.05] tracking-tight"
            style={{ color: "var(--text-primary)" }}
          >
            De URL a campaña,
            <br />
            <span
              style={{
                background:
                  "linear-gradient(135deg, #2DD4BF 0%, #60a5fa 50%, #34d399 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              en segundos
            </span>
          </h1>

          <p
            className="text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            Pega cualquier URL. Web2AD extrae la información, redacta el copy
            con IA y genera emails, anuncios sociales e imágenes listos para
            publicar. Sin diseñadores, sin horas de trabajo.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            <Link
              to="/register"
              className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white transition"
              style={{
                background: "linear-gradient(135deg, #0D9488 0%, #0F766E 100%)",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.9")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            >
              Empezar gratis <ArrowRight size={15} />
            </Link>
            <Link
              to="/pricing"
              className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition"
              style={{
                background: "var(--bg-elevated)",
                border: "1px solid var(--border)",
                color: "var(--text-secondary)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(13,148,136,0.4)";
                e.currentTarget.style.color = "var(--text-primary)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--border)";
                e.currentTarget.style.color = "var(--text-secondary)";
              }}
            >
              Ver planes <ChevronRight size={15} />
            </Link>
          </div>

          {/* Stats bar */}
          <div
            className="inline-flex items-center gap-6 px-6 py-3 rounded-2xl text-sm"
            style={{
              background: "var(--bg-surface)",
              border: "1px solid var(--border)",
            }}
          >
            {[
              { value: "15+", label: "Plantillas" },
              { value: "3", label: "Plataformas de ads" },
              { value: "GPT-4", label: "Motor de IA" },
              { value: "0", label: "Diseñadores necesarios" },
            ].map((stat, i) => (
              <div key={i} className="flex items-center gap-4">
                {i > 0 && (
                  <div
                    className="w-px h-5"
                    style={{ background: "var(--border)" }}
                  />
                )}
                <div className="text-center">
                  <div
                    className="font-bold text-sm"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {stat.value}
                  </div>
                  <div
                    className="text-[11px]"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PRODUCT PREVIEW MOCKUP ===== */}
      <section className="px-4 pb-24">
        <div className="mx-auto max-w-5xl">
          <div
            className="rounded-2xl overflow-hidden"
            style={{
              background: "var(--bg-surface)",
              border: "1px solid var(--border)",
              boxShadow:
                "0 0 0 1px rgba(13,148,136,0.08), 0 40px 80px rgba(0,0,0,0.4)",
            }}
          >
            {/* Browser chrome */}
            <div
              className="flex items-center gap-2 px-4 py-3"
              style={{
                borderBottom: "1px solid var(--border)",
                background: "var(--bg-elevated)",
              }}
            >
              <div className="flex gap-1.5">
                <div
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ background: "#ef4444" }}
                />
                <div
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ background: "#f59e0b" }}
                />
                <div
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ background: "#22c55e" }}
                />
              </div>
              <div className="flex-1 mx-4">
                <div
                  className="rounded-md px-3 py-1 text-xs flex items-center gap-2"
                  style={{
                    background: "var(--bg-base)",
                    color: "var(--text-muted)",
                    maxWidth: "240px",
                  }}
                >
                  <Globe size={10} style={{ color: "var(--text-muted)" }} />
                  web2ad.app/dashboard
                </div>
              </div>
            </div>

            {/* App UI mockup */}
            <div className="flex" style={{ minHeight: "360px" }}>
              {/* Sidebar */}
              <div
                className="w-14 shrink-0 py-4 flex flex-col items-center gap-3"
                style={{
                  borderRight: "1px solid var(--border)",
                  background: "var(--bg-elevated)",
                }}
              >
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs font-bold"
                  style={{ background: "var(--accent)" }}
                >
                  W
                </div>
                {[Globe, Mail, Image, Layers, BarChart2].map((Icon, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-lg flex items-center justify-center transition"
                    style={{
                      background:
                        i === 0 ? "rgba(13,148,136,0.15)" : "transparent",
                      color: i === 0 ? "#2DD4BF" : "var(--text-muted)",
                    }}
                  >
                    <Icon size={14} />
                  </div>
                ))}
              </div>

              {/* Main content */}
              <div className="flex-1 p-5 flex flex-col gap-4">
                {/* URL input */}
                <div>
                  <div
                    className="text-xs font-medium mb-2"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    URL del producto
                  </div>
                  <div className="flex gap-2">
                    <div
                      className="flex-1 rounded-lg px-3 py-2 text-xs flex items-center gap-2"
                      style={{
                        background: "var(--bg-base)",
                        border: "1px solid rgba(13,148,136,0.3)",
                        color: "#2DD4BF",
                      }}
                    >
                      <Globe size={11} />
                      https://miecommerce.com/producto/zapatillas-running
                    </div>
                    <div
                      className="px-3 py-2 rounded-lg text-xs font-semibold text-white flex items-center gap-1.5"
                      style={{ background: "var(--accent)" }}
                    >
                      <Zap size={11} /> Generar
                    </div>
                  </div>
                </div>

                {/* Generated content preview */}
                <div className="grid grid-cols-2 gap-3 flex-1">
                  {/* Email preview */}
                  <div
                    className="rounded-xl overflow-hidden"
                    style={{ border: "1px solid var(--border)" }}
                  >
                    <div
                      className="px-3 py-2 text-[10px] font-semibold flex items-center gap-1.5"
                      style={{
                        background: "var(--bg-elevated)",
                        borderBottom: "1px solid var(--border)",
                        color: "var(--text-secondary)",
                      }}
                    >
                      <Mail size={9} /> Email generado
                    </div>
                    <div className="p-3 space-y-2">
                      <div
                        className="h-2 rounded-full w-3/4"
                        style={{ background: "rgba(45,212,191,0.3)" }}
                      />
                      <div
                        className="h-1.5 rounded-full w-full"
                        style={{ background: "var(--bg-elevated)" }}
                      />
                      <div
                        className="h-1.5 rounded-full w-5/6"
                        style={{ background: "var(--bg-elevated)" }}
                      />
                      <div
                        className="h-12 rounded-lg mt-2"
                        style={{
                          background: "rgba(13,148,136,0.1)",
                          border: "1px solid rgba(13,148,136,0.15)",
                        }}
                      />
                      <div
                        className="h-1.5 rounded-full w-full"
                        style={{ background: "var(--bg-elevated)" }}
                      />
                      <div
                        className="h-1.5 rounded-full w-4/5"
                        style={{ background: "var(--bg-elevated)" }}
                      />
                      <div
                        className="h-6 rounded-lg w-28"
                        style={{ background: "rgba(13,148,136,0.25)" }}
                      />
                    </div>
                  </div>

                  {/* Ad preview */}
                  <div
                    className="rounded-xl overflow-hidden"
                    style={{ border: "1px solid var(--border)" }}
                  >
                    <div
                      className="px-3 py-2 text-[10px] font-semibold flex items-center gap-1.5"
                      style={{
                        background: "var(--bg-elevated)",
                        borderBottom: "1px solid var(--border)",
                        color: "var(--text-secondary)",
                      }}
                    >
                      <Image size={9} /> Anuncio social
                    </div>
                    <div className="p-3">
                      <div
                        className="h-24 rounded-lg mb-2 flex items-center justify-center"
                        style={{
                          background:
                            "linear-gradient(135deg, rgba(13,148,136,0.2) 0%, rgba(59,130,246,0.15) 100%)",
                          border: "1px solid rgba(13,148,136,0.15)",
                        }}
                      >
                        <div className="text-center">
                          <div
                            className="w-6 h-6 rounded-lg mx-auto mb-1 flex items-center justify-center"
                            style={{ background: "rgba(45,212,191,0.2)" }}
                          >
                            <Sparkles size={10} style={{ color: "#2DD4BF" }} />
                          </div>
                          <div
                            className="text-[9px]"
                            style={{ color: "#2DD4BF" }}
                          >
                            IA generando...
                          </div>
                        </div>
                      </div>
                      <div
                        className="h-1.5 rounded-full w-4/5 mb-1.5"
                        style={{ background: "var(--bg-elevated)" }}
                      />
                      <div
                        className="h-1.5 rounded-full w-2/3"
                        style={{ background: "var(--bg-elevated)" }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="px-4 pb-24">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-14">
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium mb-4"
              style={{
                background: "rgba(52,211,153,0.08)",
                border: "1px solid rgba(52,211,153,0.15)",
                color: "#34d399",
              }}
            >
              Así de simple
            </div>
            <h2
              className="text-3xl md:text-4xl font-bold mb-4"
              style={{ color: "var(--text-primary)" }}
            >
              De idea a campaña en 3 pasos
            </h2>
            <p
              className="max-w-xl mx-auto text-base"
              style={{ color: "var(--text-secondary)" }}
            >
              Sin curva de aprendizaje. Sin configuraciones complicadas. Solo
              pega, elige y publica.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {STEPS.map((step, i) => (
              <div
                key={i}
                className="relative p-6 rounded-2xl"
                style={{
                  background: "var(--bg-surface)",
                  border: "1px solid var(--border)",
                }}
              >
                {/* Connector line */}
                {i < 2 && (
                  <div
                    className="hidden md:block absolute top-10 right-0 translate-x-1/2 w-5 h-px z-10"
                    style={{ background: "var(--border)" }}
                  />
                )}
                <div
                  className="text-3xl font-black mb-4 leading-none"
                  style={{ color: step.accent, opacity: 0.25 }}
                >
                  {step.num}
                </div>
                <h3
                  className="font-bold text-base mb-2"
                  style={{ color: "var(--text-primary)" }}
                >
                  {step.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--text-muted)" }}
                >
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section className="px-4 pb-24">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-14">
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium mb-4"
              style={{
                background: "rgba(13,148,136,0.08)",
                border: "1px solid rgba(13,148,136,0.2)",
                color: "#2DD4BF",
              }}
            >
              Capacidades
            </div>
            <h2
              className="text-3xl md:text-4xl font-bold mb-4"
              style={{ color: "var(--text-primary)" }}
            >
              Todo lo que necesitas para escalar
            </h2>
            <p
              className="max-w-xl mx-auto text-base"
              style={{ color: "var(--text-secondary)" }}
            >
              Una plataforma completa para crear, personalizar y distribuir
              contenido de marketing.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {FEATURES.map((f, i) => (
              <div
                key={i}
                className="p-5 rounded-2xl transition group"
                style={{
                  background: "var(--bg-surface)",
                  border: "1px solid var(--border)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = f.color + "40";
                  e.currentTarget.style.background = "var(--bg-elevated)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--border)";
                  e.currentTarget.style.background = "var(--bg-surface)";
                }}
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: f.bg, border: `1px solid ${f.color}20` }}
                >
                  <f.icon size={16} style={{ color: f.color }} />
                </div>
                <h3
                  className="font-semibold text-sm mb-2"
                  style={{ color: "var(--text-primary)" }}
                >
                  {f.title}
                </h3>
                <p
                  className="text-xs leading-relaxed"
                  style={{ color: "var(--text-muted)" }}
                >
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PRICING ===== */}
      <section className="px-4 pb-24">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-14">
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium mb-4"
              style={{
                background: "rgba(59,130,246,0.08)",
                border: "1px solid rgba(59,130,246,0.2)",
                color: "#60a5fa",
              }}
            >
              Precios
            </div>
            <h2
              className="text-3xl md:text-4xl font-bold mb-4"
              style={{ color: "var(--text-primary)" }}
            >
              Simple y sin sorpresas
            </h2>
            <p
              className="max-w-xl mx-auto text-base"
              style={{ color: "var(--text-secondary)" }}
            >
              Empieza gratis y escala cuando lo necesites.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5 items-stretch">
            {PLANS.map((plan, i) => (
              <div
                key={i}
                className="relative flex flex-col rounded-2xl p-7"
                style={{
                  background: plan.popular
                    ? "var(--bg-elevated)"
                    : "var(--bg-surface)",
                  border: plan.popular
                    ? "1px solid rgba(13,148,136,0.4)"
                    : "1px solid var(--border)",
                  boxShadow: plan.popular
                    ? "0 0 0 1px rgba(13,148,136,0.12), 0 20px 50px rgba(13,148,136,0.1)"
                    : "none",
                }}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span
                      className="px-3 py-1 rounded-full text-xs font-semibold text-white"
                      style={{
                        background:
                          "linear-gradient(135deg, #0D9488 0%, #0F766E 100%)",
                      }}
                    >
                      Más popular
                    </span>
                  </div>
                )}
                <h3
                  className="text-base font-bold mb-1"
                  style={{ color: "var(--text-primary)" }}
                >
                  {plan.name}
                </h3>
                <p
                  className="text-xs mb-5"
                  style={{ color: "var(--text-muted)" }}
                >
                  {plan.description}
                </p>
                <div className="flex items-baseline gap-1 mb-6">
                  <span
                    className="text-4xl font-black"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {plan.price}
                  </span>
                  <span
                    className="text-sm"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {plan.period}
                  </span>
                </div>
                <Link
                  to={plan.href}
                  className="block w-full text-center py-2.5 rounded-xl font-semibold text-sm transition mb-6"
                  style={
                    plan.popular
                      ? { background: "var(--accent)", color: "#fff" }
                      : {
                          background: "var(--bg-overlay, var(--bg-base))",
                          border: "1px solid var(--border)",
                          color: "var(--text-secondary)",
                        }
                  }
                  onMouseEnter={(e) =>
                    !plan.popular &&
                    (e.currentTarget.style.borderColor = "rgba(13,148,136,0.4)")
                  }
                  onMouseLeave={(e) =>
                    !plan.popular &&
                    (e.currentTarget.style.borderColor = "var(--border)")
                  }
                >
                  {plan.cta}
                </Link>
                <ul className="space-y-2.5 flex-1">
                  {plan.features.map((f, fi) => (
                    <li key={fi} className="flex items-start gap-2.5">
                      <Check
                        size={14}
                        className="shrink-0 mt-0.5"
                        style={{
                          color: plan.popular ? "#2DD4BF" : "var(--text-muted)",
                        }}
                      />
                      <span
                        className="text-sm"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="text-center mt-6">
            <Link
              to="/pricing"
              className="text-sm inline-flex items-center gap-1 transition"
              style={{ color: "var(--text-muted)" }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "var(--accent-light)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "var(--text-muted)")
              }
            >
              Ver comparación completa de planes <ChevronRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <section className="px-4 pb-24">
        <div className="mx-auto max-w-3xl">
          <div
            className="rounded-3xl p-12 text-center relative overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, rgba(13,148,136,0.15) 0%, rgba(59,130,246,0.1) 100%)",
              border: "1px solid rgba(13,148,136,0.25)",
            }}
          >
            <div
              className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-80 h-40 rounded-full opacity-40"
              style={{
                background:
                  "radial-gradient(ellipse, rgba(13,148,136,0.3) 0%, transparent 70%)",
                filter: "blur(30px)",
              }}
            />
            <div className="relative">
              <h2
                className="text-3xl md:text-4xl font-bold mb-4"
                style={{ color: "var(--text-primary)" }}
              >
                ¿Listo para transformar tu marketing?
              </h2>
              <p
                className="mb-8 max-w-lg mx-auto"
                style={{ color: "var(--text-secondary)" }}
              >
                Únete a cientos de marcas que ya crean campañas profesionales en
                segundos. Empieza gratis, sin tarjeta de crédito.
              </p>
              <Link
                to="/register"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-bold text-sm text-white transition"
                style={{
                  background:
                    "linear-gradient(135deg, #0D9488 0%, #0F766E 100%)",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.9")}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
              >
                Empezar gratis ahora <ArrowRight size={15} />
              </Link>
              <p
                className="mt-4 text-xs"
                style={{ color: "var(--text-muted)" }}
              >
                Sin tarjeta de crédito · Cancela cuando quieras · 5 generaciones
                gratis
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer
        className="px-4 pb-12 pt-4"
        style={{ borderTop: "1px solid var(--border)" }}
      >
        <div className="mx-auto max-w-5xl flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div
              className="w-6 h-6 rounded-md flex items-center justify-center text-white text-xs font-bold"
              style={{ background: "var(--accent)" }}
            >
              W
            </div>
            <span
              className="font-semibold text-sm"
              style={{ color: "var(--text-primary)" }}
            >
              Web2AD
            </span>
            <span
              className="text-xs ml-2"
              style={{ color: "var(--text-muted)" }}
            >
              © 2025
            </span>
          </div>
          <div
            className="flex items-center gap-6 text-xs"
            style={{ color: "var(--text-muted)" }}
          >
            <Link
              to="/pricing"
              className="hover:text-white transition"
              style={{ color: "var(--text-muted)" }}
            >
              Precios
            </Link>
            <Link
              to="/docs"
              className="hover:text-white transition"
              style={{ color: "var(--text-muted)" }}
            >
              Docs
            </Link>
            <Link
              to="/about"
              className="hover:text-white transition"
              style={{ color: "var(--text-muted)" }}
            >
              About
            </Link>
            <Link
              to="/login"
              className="hover:text-white transition"
              style={{ color: "var(--text-muted)" }}
            >
              Login
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
