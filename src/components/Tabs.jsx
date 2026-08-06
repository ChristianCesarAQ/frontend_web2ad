export default function Tabs({ active, setActive }) {
  const tabs = [
    { id: "ads", label: "Ads", icon: "📱" },
    { id: "email", label: "Email", icon: "📧" },
    { id: "images", label: "Images", icon: "🖼️" },
  ];

  return (
    <div className="flex gap-2 border-b border-white/10 pb-0">
      {tabs.map((tabItem) => (
        <button
          key={tabItem.id}
          onClick={() => setActive(tabItem.id)}
          className={`px-4 py-3 font-medium text-sm transition border-b-2 ${
            active === tabItem.id
              ? "border-white/30 text-white/60"
              : "border-transparent text-white/40 hover:text-white/70"
          }`}
        >
          {tabItem.icon} {tabItem.label}
        </button>
      ))}
    </div>
  );
}
