import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Eye, X, Sparkles } from "lucide-react";
import { emailTemplates, getAllCategories } from "../data/templates";

const TONE_COLORS = {
  professional: {
    bg: "rgba(99,102,241,0.1)",
    text: "#818cf8",
    border: "rgba(99,102,241,0.2)",
  },
  friendly: {
    bg: "rgba(52,211,153,0.08)",
    text: "#6ee7b7",
    border: "rgba(52,211,153,0.2)",
  },
  casual: {
    bg: "rgba(251,191,36,0.08)",
    text: "#fcd34d",
    border: "rgba(251,191,36,0.18)",
  },
  aggressive: {
    bg: "rgba(239,68,68,0.08)",
    text: "#fca5a5",
    border: "rgba(239,68,68,0.18)",
  },
  luxury: {
    bg: "rgba(201,168,76,0.1)",
    text: "#c9a84c",
    border: "rgba(201,168,76,0.25)",
  },
};

const STYLE_LABELS = {
  minimal: { label: "Light", dot: "#6366f1" },
  dark: { label: "Dark", dot: "#10b981" },
  luxury: { label: "Luxury", dot: "#c9a84c" },
};

function ToneBadge({ tone }) {
  const s = TONE_COLORS[tone] || TONE_COLORS.professional;
  return (
    <span
      className="text-[10px] font-semibold px-2 py-0.5 rounded capitalize"
      style={{
        background: s.bg,
        color: s.text,
        border: `1px solid ${s.border}`,
      }}
    >
      {tone}
    </span>
  );
}

function StyleDot({ style }) {
  const s = STYLE_LABELS[style] || STYLE_LABELS.minimal;
  return (
    <span
      className="flex items-center gap-1"
      style={{ color: "var(--text-muted)" }}
    >
      <span
        style={{
          width: 6,
          height: 6,
          borderRadius: "50%",
          background: s.dot,
          display: "inline-block",
          flexShrink: 0,
        }}
      />
      <span className="text-[10px] font-medium">{s.label}</span>
    </span>
  );
}

export default function TemplateLibrary() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [previewingTemplate, setPreviewingTemplate] = useState(null);
  const categories = getAllCategories();

  const displayedTemplates =
    selectedCategory && selectedCategory !== "All"
      ? emailTemplates[selectedCategory] || []
      : Object.values(emailTemplates).flat();

  const handleUseTemplate = (template) => {
    localStorage.setItem(
      "selectedTemplate",
      JSON.stringify({
        id: template.id,
        name: template.name,
        style: template.style,
        tone: template.tone,
        context: template.context,
        aiPrompt: template.aiPrompt,
      }),
    );
    navigate("/gmail");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1
          className="text-2xl font-bold"
          style={{ color: "var(--text-primary)" }}
        >
          Template Library
        </h1>
        <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>
          {Object.values(emailTemplates).flat().length} professional templates —
          pick one, add a URL, get a campaign.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-1 flex-wrap">
        <button
          onClick={() => setSelectedCategory(null)}
          className="px-3.5 py-1.5 rounded-lg text-sm font-medium transition"
          style={{
            background:
              selectedCategory === null
                ? "var(--accent)"
                : "var(--bg-elevated)",
            color: selectedCategory === null ? "#fff" : "var(--text-secondary)",
            border:
              selectedCategory === null ? "none" : "1px solid var(--border)",
          }}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className="px-3.5 py-1.5 rounded-lg text-sm font-medium transition"
            style={{
              background:
                selectedCategory === cat
                  ? "var(--accent)"
                  : "var(--bg-elevated)",
              color:
                selectedCategory === cat ? "#fff" : "var(--text-secondary)",
              border:
                selectedCategory === cat ? "none" : "1px solid var(--border)",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {displayedTemplates.map((template) => (
          <div
            key={template.id}
            className="rounded-xl overflow-hidden flex flex-col transition group"
            style={{
              background: "var(--bg-surface)",
              border: "1px solid var(--border)",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.borderColor = "rgba(13,148,136,0.3)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.borderColor = "var(--border)")
            }
          >
            {/* Thumbnail preview */}
            <div
              className="relative overflow-hidden shrink-0 cursor-pointer"
              style={{ height: "190px", background: "#09090b" }}
              onClick={() => setPreviewingTemplate(template)}
            >
              <div
                style={{
                  transform: "scale(0.4)",
                  transformOrigin: "top left",
                  width: "250%",
                  pointerEvents: "none",
                  userSelect: "none",
                  lineHeight: "normal",
                }}
                dangerouslySetInnerHTML={{ __html: template.previewHtml }}
              />
              {/* Hover overlay */}
              <div
                className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                style={{
                  background: "rgba(0,0,0,0.45)",
                  backdropFilter: "blur(2px)",
                }}
              >
                <div
                  className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold"
                  style={{
                    background: "rgba(255,255,255,0.1)",
                    border: "1px solid rgba(255,255,255,0.2)",
                    color: "#fff",
                  }}
                >
                  <Eye size={13} />
                  Ver preview completo
                </div>
              </div>
              {/* Bottom fade */}
              <div
                className="absolute bottom-0 left-0 right-0 h-10 pointer-events-none"
                style={{ background: "linear-gradient(transparent, #09090b)" }}
              />
            </div>

            {/* Info */}
            <div className="p-4 flex flex-col flex-1">
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <div>
                  <h4
                    className="text-sm font-semibold"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {template.name}
                  </h4>
                  <div className="flex items-center gap-2 mt-0.5">
                    <p
                      className="text-[11px]"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {template.category}
                    </p>
                    <span style={{ color: "var(--border)" }}>·</span>
                    <StyleDot style={template.style} />
                  </div>
                </div>
                <ToneBadge tone={template.tone} />
              </div>

              <p
                className="text-xs leading-relaxed flex-1 mt-1"
                style={{ color: "var(--text-muted)" }}
              >
                {template.preview}
              </p>

              <div className="flex gap-2 mt-4">
                {/* Glass "Use template" button */}
                <button
                  onClick={() => handleUseTemplate(template)}
                  className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition"
                  style={{
                    background: "rgba(13,148,136,0.08)",
                    color: "var(--accent-light)",
                    border: "1px solid rgba(13,148,136,0.22)",
                    backdropFilter: "blur(8px)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "rgba(13,148,136,0.16)";
                    e.currentTarget.style.borderColor = "rgba(13,148,136,0.4)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "rgba(13,148,136,0.08)";
                    e.currentTarget.style.borderColor = "rgba(13,148,136,0.22)";
                  }}
                >
                  Use template
                  <ArrowRight size={12} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Preview Modal */}
      {previewingTemplate && (
        <div
          className="fixed inset-0 flex items-center justify-center z-50 p-4"
          style={{
            background: "rgba(0,0,0,0.75)",
            backdropFilter: "blur(10px)",
          }}
          onClick={() => setPreviewingTemplate(null)}
        >
          <div
            className="relative rounded-xl overflow-hidden flex flex-col w-full max-w-xl"
            style={{
              background: "var(--bg-surface)",
              border: "1px solid var(--border)",
              maxHeight: "90vh",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal header */}
            <div
              className="flex items-center justify-between px-5 py-3.5 shrink-0"
              style={{ borderBottom: "1px solid var(--border)" }}
            >
              <div className="flex items-center gap-3">
                <div>
                  <h3
                    className="font-semibold text-sm"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {previewingTemplate.name}
                  </h3>
                  <div className="flex items-center gap-2 mt-0.5">
                    <p
                      className="text-[11px]"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {previewingTemplate.category}
                    </p>
                    <span style={{ color: "var(--border)" }}>·</span>
                    <StyleDot style={previewingTemplate.style} />
                  </div>
                </div>
                <ToneBadge tone={previewingTemplate.tone} />
              </div>
              <button
                onClick={() => setPreviewingTemplate(null)}
                className="p-1.5 rounded-lg transition"
                style={{ color: "var(--text-muted)" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--text-primary)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "var(--text-muted)")
                }
              >
                <X size={16} />
              </button>
            </div>

            {/* Full email preview — scrollable */}
            <div
              className="overflow-y-auto flex-1"
              style={{ background: "#09090b" }}
            >
              <div
                dangerouslySetInnerHTML={{
                  __html: previewingTemplate.previewHtml,
                }}
              />
            </div>

            {/* AI prompt + action */}
            <div
              className="px-5 py-4 shrink-0"
              style={{
                borderTop: "1px solid var(--border)",
                background: "var(--bg-elevated)",
              }}
            >
              <div className="flex items-start gap-2 mb-3">
                <Sparkles
                  size={12}
                  style={{
                    color: "var(--accent-light)",
                    marginTop: 2,
                    flexShrink: 0,
                  }}
                />
                <p
                  className="text-[11px] leading-relaxed"
                  style={{ color: "var(--text-muted)" }}
                >
                  {previewingTemplate.aiPrompt}
                </p>
              </div>
              <button
                onClick={() => {
                  handleUseTemplate(previewingTemplate);
                  setPreviewingTemplate(null);
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition"
                style={{
                  background: "rgba(13,148,136,0.1)",
                  color: "var(--accent-light)",
                  border: "1px solid rgba(13,148,136,0.25)",
                  backdropFilter: "blur(8px)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(13,148,136,0.18)";
                  e.currentTarget.style.borderColor = "rgba(13,148,136,0.45)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(13,148,136,0.1)";
                  e.currentTarget.style.borderColor = "rgba(13,148,136,0.25)";
                }}
              >
                Use this template
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
