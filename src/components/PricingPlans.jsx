import { Check } from "lucide-react";

export default function PricingPlans() {
  const plans = [
    {
      name: "Starter",
      price: "Free",
      description: "Perfect for trying it out",
      features: [
        "50 ads/month",
        "5 image generations",
        "1 email template",
        "Basic support",
      ],
      highlighted: false,
    },
    {
      name: "Pro",
      price: "$29",
      period: "/month",
      description: "For growing businesses",
      features: [
        "1000 ads/month",
        "100 image generations",
        "Unlimited email templates",
        "Priority support",
        "Advanced analytics",
        "Custom branding",
      ],
      highlighted: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "For large teams",
      features: [
        "Unlimited everything",
        "Dedicated account manager",
        "API access",
        "24/7 support",
        "Custom integrations",
        "Team management",
      ],
      highlighted: false,
    },
  ];

  return (
    <div className="py-8">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-3">Simple, Transparent Pricing</h2>
        <p className="text-white/60">Choose the plan that fits your needs</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {plans.map((plan, i) => (
          <div
            key={i}
            className={`rounded-xl border transition ${
              plan.highlighted
                ? "border-white/30 ring-2 ring-white/30 shadow-lg scale-105"
                : "border-white/10"
            } p-6`}
          >
            {plan.highlighted && (
              <div className="bg-black/20 text-white text-xs font-bold px-3 py-1 rounded-full inline-block mb-4">
                POPULAR
              </div>
            )}

            <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
            <p className="text-white/60 text-sm mb-4">{plan.description}</p>

            <div className="mb-6">
              <span className="text-3xl font-bold">{plan.price}</span>
              {plan.period && (
                <span className="text-white/60">{plan.period}</span>
              )}
            </div>

            <button
              className={`w-full py-2 rounded-lg font-semibold mb-6 transition ${
                plan.highlighted
                  ? "bg-black/20 text-white hover:bg-black/30"
                  : "border border-white/20 hover:bg-black/5"
              }`}
            >
              Get Started
            </button>

            <div className="space-y-3">
              {plan.features.map((feature, j) => (
                <div key={j} className="flex items-center gap-3 text-sm">
                  <Check size={16} className="text-green-600" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
