import { Mail, Download, Copy, RefreshCw, ExternalLink } from "lucide-react";
import { useState } from "react";

export default function GmailPreview({ data, loading }) {
  const [copied, setCopied] = useState(false);

  const handleCopyHtml = () => {
    if (!data?.email_html) return;
    navigator.clipboard.writeText(data.email_html).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleDownloadHtml = () => {
    if (!data?.email_html) return;
    const blob = new Blob([data.email_html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "email-campaign.html";
    a.click();
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div
        className="rounded-xl flex flex-col items-center justify-center"
        style={{
          background: "var(--bg-surface)",
          border: "1px solid var(--border)",
          minHeight: "480px",
        }}
      >
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center mb-4"
          style={{
            background: "var(--accent-dim)",
            border: "1px solid rgba(124,58,237,0.2)",
          }}
        >
          <RefreshCw
            size={18}
            className="animate-spin"
            style={{ color: "var(--accent-light)" }}
          />
        </div>
        <p
          className="text-sm font-medium"
          style={{ color: "var(--text-secondary)" }}
        >
          Generando email...
        </p>
        <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
          Esto puede tardar unos segundos
        </p>
      </div>
    );
  }

  if (!data?.email_ad) {
    return (
      <div
        className="rounded-xl flex flex-col items-center justify-center"
        style={{
          background: "var(--bg-surface)",
          border: "1px solid var(--border)",
          minHeight: "480px",
        }}
      >
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
          style={{
            background: "var(--bg-elevated)",
            border: "1px solid var(--border)",
          }}
        >
          <Mail size={20} style={{ color: "var(--text-muted)" }} />
        </div>
        <p
          className="text-sm font-medium"
          style={{ color: "var(--text-secondary)" }}
        >
          Sin email generado
        </p>
        <p
          className="text-xs mt-1.5 text-center max-w-40"
          style={{ color: "var(--text-muted)" }}
        >
          Pega una URL y genera tu primera campaña
        </p>
      </div>
    );
  }

  const { email_ad, email_html } = data;

  return (
    <div
      className="rounded-xl flex flex-col overflow-hidden"
      style={{
        background: "var(--bg-surface)",
        border: "1px solid var(--border)",
        maxHeight: "calc(100vh - 120px)",
      }}
    >
      {/* Header */}
      <div
        className="px-5 py-4 flex items-center justify-between shrink-0"
        style={{ borderBottom: "1px solid var(--border)" }}
      >
        <div className="flex items-center gap-2.5">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
            style={{
              background: "var(--accent-dim)",
              border: "1px solid rgba(124,58,237,0.2)",
            }}
          >
            <Mail size={13} style={{ color: "var(--accent-light)" }} />
          </div>
          <div>
            <p
              className="text-xs font-semibold"
              style={{ color: "var(--text-primary)" }}
            >
              Preview
            </p>
            <p className="text-[11px]" style={{ color: "var(--text-muted)" }}>
              Render del email generado
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={handleCopyHtml}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition"
            style={{
              background: copied
                ? "rgba(52,211,153,0.1)"
                : "var(--bg-elevated)",
              border: `1px solid ${copied ? "rgba(52,211,153,0.3)" : "var(--border)"}`,
              color: copied ? "#6ee7b7" : "var(--text-secondary)",
            }}
          >
            <Copy size={11} />
            {copied ? "Copiado" : "HTML"}
          </button>
          <button
            onClick={handleDownloadHtml}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition"
            style={{
              background: "var(--bg-elevated)",
              border: "1px solid var(--border)",
              color: "var(--text-secondary)",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.color = "var(--text-primary)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = "var(--text-secondary)")
            }
          >
            <Download size={11} />
            Descargar
          </button>
        </div>
      </div>

      {/* Subject line */}
      <div
        className="px-5 py-3 hrink-0"
        style={{
          borderBottom: "1px solid var(--border)",
          background: "var(--bg-elevated)",
        }}
      >
        <p
          className="text-[10px] font-semibold uppercase tracking-wider mb-0.5"
          style={{ color: "var(--text-muted)" }}
        >
          Asunto
        </p>
        <p
          className="text-sm font-medium"
          style={{ color: "var(--text-primary)" }}
        >
          {email_ad?.subject || "Sin asunto"}
        </p>
      </div>

      {/* Email render */}
      <div className="flex-1 overflow-y-auto p-4">
        <div
          className="rounded-xl overflow-hidden shadow-lg"
          style={{ border: "1px solid #e4e4e7" }}
        >
          {email_html ? (
            <div dangerouslySetInnerHTML={{ __html: email_html }} />
          ) : (
            <div className="bg-white p-8">
              <p className="text-gray-800 whitespace-pre-line leading-relaxed text-sm">
                {email_ad?.body || "Sin contenido"}
              </p>
              {email_ad?.cta && (
                <div className="mt-6">
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white"
                    style={{ background: "#7c3aed" }}
                  >
                    {email_ad.cta}
                    <ExternalLink size={13} />
                  </a>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
