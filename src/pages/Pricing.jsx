import { Check } from "lucide-react";
import { Link } from "react-router-dom";

/**
 * Página de Precios - Ruta pública
 * Accesible en /pricing sin necesidad de autenticación
 */
export default function PricingPage() {
  const plans = [
    {
      name: "Free",
      price: "$0",
      period: "Siempre gratis",
      description: "Perfecto para empezar",
      features: [
        "5 generaciones/mes",
        "Imágenes básicas",
        "1 plantilla",
        "Soporte por email",
      ],
      button: "Comenzar ahora",
      popular: false,
    },
    {
      name: "Pro",
      price: "$29",
      period: "/ mes",
      description: "Para profesionales",
      features: [
        "100 generaciones/mes",
        "Imágenes premium",
        "15 plantillas",
        "Envío Gmail ilimitado",
        "Prioridad en soporte",
        "Exportación avanzada",
      ],
      button: "Probar gratis",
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
        "Administración de equipo",
        "SSO / Active Directory",
        "Soporte 24/7 dedicado",
      ],
      button: "Contactar ventas",
      popular: false,
    },
  ];

  const faqs = [
    {
      q: "¿Puedo cambiar de plan en cualquier momento?",
      a: "Sí, puedes cambiar o cancelar tu suscripción en cualquier momento desde tu panel de control.",
    },
    {
      q: "¿Qué pasa si me quedo sin generaciones?",
      a: "Puedes actualizar a un plan superior o esperar al siguiente ciclo de facturación.",
    },
    {
      q: "¿Ofrecen reembolsos?",
      a: "Sí, ofrecemos reembolsos de 30 días si no estás completamente satisfecho.",
    },
    {
      q: "¿Cómo funciona el soporte?",
      a: "El soporte por email está disponible 24/7. Los planes Pro y Enterprise tienen prioridad.",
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
            Precios simples y justos
          </h1>
          <p
            className="text-lg max-w-xl mx-auto"
            style={{ color: "var(--text-secondary)" }}
          >
            Elige el plan que mejor se adapte a tus necesidades. Siempre puedes
            cambiar más tarde.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-5 items-start">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className="relative rounded-2xl p-7 transition"
              style={{
                background: plan.popular
                  ? "var(--bg-elevated)"
                  : "var(--bg-surface)",
                border: plan.popular
                  ? "1px solid rgba(13,148,136,0.4)"
                  : "1px solid var(--border)",
                boxShadow: plan.popular
                  ? "0 0 0 1px rgba(13,148,136,0.15), 0 16px 40px rgba(13,148,136,0.12)"
                  : "none",
              }}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span
                    className="px-3 py-1 rounded-full text-xs font-semibold"
                    style={{
                      background:
                        "linear-gradient(135deg, #0D9488 0%, #0F766E 100%)",
                      color: "#fff",
                    }}
                  >
                    Más popular
                  </span>
                </div>
              )}

              <h3
                className="text-lg font-semibold mb-1"
                style={{ color: "var(--text-primary)" }}
              >
                {plan.name}
              </h3>
              <p
                className="text-sm mb-6"
                style={{ color: "var(--text-muted)" }}
              >
                {plan.description}
              </p>

              <div className="mb-6 flex items-baseline gap-1">
                <span
                  className="text-4xl font-bold"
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
                to="/register"
                className="block w-full text-center py-2.5 rounded-xl font-semibold text-sm transition"
                style={
                  plan.popular
                    ? { background: "var(--accent)", color: "#fff" }
                    : {
                        background: "var(--bg-elevated)",
                        border: "1px solid var(--border)",
                        color: "var(--text-secondary)",
                      }
                }
              >
                {plan.button}
              </Link>

              <div className="mt-7 space-y-3">
                {plan.features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <Check
                      size={15}
                      style={{
                        color: "var(--accent-light)",
                        flexShrink: 0,
                        marginTop: 2,
                      }}
                    />
                    <span
                      className="text-sm"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="mt-24">
          <h2
            className="text-2xl font-bold text-center mb-10"
            style={{ color: "var(--text-primary)" }}
          >
            Preguntas frecuentes
          </h2>

          <div className="grid md:grid-cols-2 gap-4 max-w-3xl mx-auto">
            {faqs.map((item, idx) => (
              <div
                key={idx}
                className="p-5 rounded-xl"
                style={{
                  background: "var(--bg-surface)",
                  border: "1px solid var(--border)",
                }}
              >
                <h3
                  className="text-sm font-semibold mb-2"
                  style={{ color: "var(--text-primary)" }}
                >
                  {item.q}
                </h3>
                <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
