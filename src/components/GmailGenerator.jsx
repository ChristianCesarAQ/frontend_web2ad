import {
  Mail,
  Sparkles,
  FileText,
  AlertCircle,
  X,
  Upload,
  ArrowRight,
  RefreshCw,
} from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import FileUploader from "./FileUploader";

const TONES = [
  { key: "professional", label: "Professional", desc: "Formal y corporativo" },
  { key: "casual", label: "Casual", desc: "Relajado y conversacional" },
  { key: "aggressive", label: "Aggressive", desc: "Directo y persuasivo" },
  { key: "friendly", label: "Friendly", desc: "Cálido y accesible" },
  { key: "luxury", label: "Luxury", desc: "Elegante y premium" },
];

const STYLES = [
  { key: "minimal", label: "Minimal", desc: "Limpio y moderno" },
  { key: "dark", label: "Dark", desc: "Sofisticado oscuro" },
  { key: "luxury", label: "Luxury", desc: "Premium y elegante" },
];

export default function GmailGenerator({
  result,
  setResult,
  setLoading,
  loading,
  user,
}) {
  const navigate = useNavigate();
  const [url, setUrl] = useState("");
  const [subject, setSubject] = useState("");
  const [tone, setTone] = useState("professional");
  const [style, setStyle] = useState("minimal");
  const [files, setFiles] = useState([]);
  const [logoFile, setLogoFile] = useState(null);
  const [logoPreview, setLogoPreview] = useState(null);
  const [heroFile, setHeroFile] = useState(null);
  const [heroPreview, setHeroPreview] = useState(null);
  const [showLogo, setShowLogo] = useState(true);
  const [showHeroImage, setShowHeroImage] = useState(true);
  const [error, setError] = useState("");
  const [instruction, setInstruction] = useState("");
  const [editSubject, setEditSubject] = useState("");
  const [editBody, setEditBody] = useState("");
  const [chatHistory, setChatHistory] = useState([]);
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  const isValid = url.trim().length > 0;

  useEffect(() => {
    const templateData = localStorage.getItem("selectedTemplate");
    if (templateData) {
      const template = JSON.parse(templateData);
      setSelectedTemplate(template);
      setSubject(template.context?.subject || "");
      setStyle(template.style || "minimal");
      if (template.tone) setTone(template.tone);
      localStorage.removeItem("selectedTemplate");
    }
  }, []);

  useEffect(() => {
    if (result?.email_ad) {
      setEditSubject(result.email_ad.subject || "");
      setEditBody(result.email_ad.body || "");
    }
  }, [result]);

  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith("image/")) {
      setLogoFile(file);
      const reader = new FileReader();
      reader.onload = (ev) => setLogoPreview(ev.target?.result);
      reader.readAsDataURL(file);
    } else {
      setError("El logo debe ser una imagen (PNG, JPG, JPEG, WEBP)");
    }
  };

  const handleHeroUpload = (e) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith("image/")) {
      setHeroFile(file);
      const reader = new FileReader();
      reader.onload = (ev) => setHeroPreview(ev.target?.result);
      reader.readAsDataURL(file);
    } else {
      setError("La imagen hero debe ser PNG, JPG, JPEG o WEBP");
    }
  };

  const handleGenerate = async () => {
    if (!isValid) {
      setError("Ingresa una URL válida para continuar");
      return;
    }
    setError("");
    setLoading(true);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("url", url);
      formData.append("tone", tone);
      formData.append("style", style);
      formData.append("subject", subject || "");
      formData.append("generate_email", "true");
      formData.append("generate_ads", "false");
      formData.append("generate_images", "false");
      formData.append("show_logo", showLogo);
      formData.append("show_hero_image", showHeroImage);
      if (selectedTemplate?.id)
        formData.append("template_id", selectedTemplate.id);
      if (user?.email) formData.append("user_email", user.email);
      files.forEach((file) => formData.append("additional_files", file));
      if (logoFile) formData.append("logo_file", logoFile);
      if (heroFile) formData.append("hero_file", heroFile);

      const res = await fetch("/generate/", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Error al generar el email");
      }

      const data = await res.json();
      if (data.error) setError("Error: " + data.error);
      else setResult(data);
    } catch (err) {
      setError("Error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleApplyEdits = async () => {
    if (!result?.email_ad) {
      setError("Genera un email antes de refinarlo.");
      return;
    }
    setError("");

    const payload = {
      url: result.input_url || "",
      subject: editSubject,
      body: editBody,
      cta: result.email_ad.cta || "Ver",
      style,
      instruction: instruction.trim() || undefined,
      brand_name: result.scraped_data?.title || "",
      brand_logo: result.scraped_data?.main_image || "",
    };

    try {
      const response = await fetch("/chat/refine-email/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || "Error refinando el email");
      }

      const data = await response.json();
      setResult({
        ...result,
        email_ad: {
          ...result.email_ad,
          subject: data.email_ad?.subject || editSubject,
          body: data.email_ad?.body || editBody,
          cta: data.email_ad?.cta || result.email_ad.cta,
        },
        email_html: data.email_html || result.email_html,
      });

      setChatHistory((prev) => [
        ...prev,
        {
          role: "user",
          text: instruction.trim(),
          response: "Email actualizado",
        },
      ]);
    } catch (err) {
      setError("Error al refinar: " + err.message);
    } finally {
      setInstruction("");
    }
  };

  return (
    <div
      className="rounded-xl overflow-y-auto"
      style={{
        background: "var(--bg-surface)",
        border: "1px solid var(--border)",
        maxHeight: "calc(100vh - 120px)",
      }}
    >
      {/* Header */}
      <div
        className="px-6 py-5 flex items-center gap-3"
        style={{ borderBottom: "1px solid var(--border)" }}
      >
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
          style={{
            background: "var(--accent-dim)",
            border: "1px solid rgba(13,148,136,0.25)",
          }}
        >
          <Mail size={15} style={{ color: "var(--accent-light)" }} />
        </div>
        <div>
          <h2
            className="font-semibold text-sm"
            style={{ color: "var(--text-primary)" }}
          >
            Email Generator
          </h2>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            Pega una URL y genera una campaña lista para enviar
          </p>
        </div>
      </div>

      <div className="p-6 space-y-5">
        {/* Template badge */}
        {selectedTemplate && (
          <div
            className="flex items-center justify-between gap-3 px-4 py-3 rounded-lg"
            style={{
              background: "var(--accent-dim)",
              border: "1px solid rgba(13,148,136,0.2)",
            }}
          >
            <div className="flex items-center gap-2.5">
              <Sparkles
                size={14}
                style={{ color: "var(--accent-light)", flexShrink: 0 }}
              />
              <div>
                <p
                  className="text-xs font-semibold"
                  style={{ color: "var(--accent-light)" }}
                >
                  {selectedTemplate.name}
                </p>
                <p
                  className="text-[11px] mt-0.5"
                  style={{ color: "var(--text-muted)" }}
                >
                  Template activo — el AI seguirá su estructura
                </p>
              </div>
            </div>
            <button
              onClick={() => setSelectedTemplate(null)}
              className="p-1 rounded transition"
              style={{ color: "var(--text-muted)" }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "var(--text-primary)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "var(--text-muted)")
              }
            >
              <X size={14} />
            </button>
          </div>
        )}

        {/* Error */}
        {error && (
          <div
            className="flex items-start gap-2.5 px-4 py-3 rounded-lg"
            style={{
              background: "rgba(239,68,68,0.08)",
              border: "1px solid rgba(239,68,68,0.2)",
            }}
          >
            <AlertCircle
              size={14}
              className="shrink-0 mt-0.5"
              style={{ color: "#f87171" }}
            />
            <p className="text-xs" style={{ color: "#fca5a5" }}>
              {error}
            </p>
          </div>
        )}

        {/* URL */}
        <div>
          <label
            className="block text-xs font-semibold mb-1.5"
            style={{ color: "var(--text-secondary)" }}
          >
            Website URL <span style={{ color: "#f87171" }}>*</span>
          </label>
          <input
            type="url"
            className="input-base"
            placeholder="https://example.com"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
          <p
            className="text-[11px] mt-1"
            style={{ color: "var(--text-muted)" }}
          >
            Scrapearemos el contenido para generar el email
          </p>
        </div>

        {/* Subject */}
        <div>
          <label
            className="block text-xs font-semibold mb-1.5"
            style={{ color: "var(--text-secondary)" }}
          >
            Asunto del Email{" "}
            <span
              className="font-normal"
              style={{ color: "var(--text-muted)" }}
            >
              (opcional)
            </span>
          </label>
          <input
            type="text"
            className="input-base"
            placeholder="ej: Descubre nuestras nuevas funciones"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />
        </div>

        {/* Tone */}
        <div>
          <label
            className="block text-xs font-semibold mb-2"
            style={{ color: "var(--text-secondary)" }}
          >
            Tono
          </label>
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
            {TONES.map(({ key, label, desc }) => (
              <button
                key={key}
                onClick={() => setTone(key)}
                className="p-3 rounded-lg text-left transition"
                style={{
                  background:
                    tone === key ? "var(--accent-dim)" : "var(--bg-elevated)",
                  border:
                    tone === key
                      ? "1px solid rgba(13,148,136,0.35)"
                      : "1px solid var(--border)",
                }}
              >
                <p
                  className="font-semibold text-xs"
                  style={{
                    color: tone === key ? "#5EEAD4" : "var(--text-secondary)",
                  }}
                >
                  {label}
                </p>
                <p
                  className="text-[10px] mt-0.5"
                  style={{ color: "var(--text-muted)" }}
                >
                  {desc}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Style */}
        <div>
          <label
            className="block text-xs font-semibold mb-2"
            style={{ color: "var(--text-secondary)" }}
          >
            Estilo del Email
          </label>
          <div className="grid grid-cols-3 gap-1.5">
            {STYLES.map(({ key, label, desc }) => (
              <button
                key={key}
                onClick={() => setStyle(key)}
                className="p-3 rounded-lg text-left transition"
                style={{
                  background:
                    style === key ? "var(--accent-dim)" : "var(--bg-elevated)",
                  border:
                    style === key
                      ? "1px solid rgba(13,148,136,0.35)"
                      : "1px solid var(--border)",
                }}
              >
                <p
                  className="font-semibold text-xs"
                  style={{
                    color: style === key ? "#5EEAD4" : "var(--text-secondary)",
                  }}
                >
                  {label}
                </p>
                <p
                  className="text-[10px] mt-0.5"
                  style={{ color: "var(--text-muted)" }}
                >
                  {desc}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Files */}
        <div>
          <label
            className="flex items-center gap-1.5 text-xs font-semibold mb-1.5"
            style={{ color: "var(--text-secondary)" }}
          >
            <FileText size={13} />
            Material adicional{" "}
            <span
              className="font-normal"
              style={{ color: "var(--text-muted)" }}
            >
              (opcional)
            </span>
          </label>
          <p
            className="text-[11px] mb-2.5"
            style={{ color: "var(--text-muted)" }}
          >
            PDFs o documentos que den contexto extra al email
          </p>
          <FileUploader onFilesAdded={setFiles} maxFiles={3} maxSizeMB={10} />
          {files.length > 0 && (
            <p className="text-[11px] mt-2" style={{ color: "#6ee7b7" }}>
              {files.length} archivo(s) listo(s)
            </p>
          )}
        </div>

        {/* Brand Assets */}
        <div
          className="rounded-lg p-4 space-y-4"
          style={{
            border: "1px solid var(--border)",
            background: "var(--bg-elevated)",
          }}
        >
          <div>
            <p
              className="text-xs font-semibold"
              style={{ color: "var(--text-secondary)" }}
            >
              Brand Assets{" "}
              <span
                className="font-normal"
                style={{ color: "var(--text-muted)" }}
              >
                (opcional)
              </span>
            </p>
            <p
              className="text-[11px] mt-0.5"
              style={{ color: "var(--text-muted)" }}
            >
              Si no subes imágenes, se usarán las del sitio web
            </p>
          </div>

          {/* Logo */}
          <div>
            <p
              className="text-[11px] font-medium mb-2"
              style={{ color: "var(--text-secondary)" }}
            >
              Logo
            </p>
            {logoPreview ? (
              <div className="flex items-center gap-3">
                <img
                  src={logoPreview}
                  alt="Logo"
                  className="h-10 w-auto rounded-lg"
                  style={{ border: "1px solid var(--border)" }}
                />
                <button
                  onClick={() => {
                    setLogoFile(null);
                    setLogoPreview(null);
                  }}
                  className="flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-lg transition"
                  style={{
                    background: "rgba(239,68,68,0.1)",
                    color: "#fca5a5",
                    border: "1px solid rgba(239,68,68,0.2)",
                  }}
                >
                  <X size={12} /> Remover
                </button>
              </div>
            ) : (
              <label
                className="flex flex-col items-center justify-center rounded-lg p-5 cursor-pointer transition"
                style={{
                  border: "1.5px dashed var(--border)",
                  background: "var(--bg-base)",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.borderColor = "rgba(13,148,136,0.4)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.borderColor = "var(--border)")
                }
              >
                <Upload
                  size={18}
                  style={{ color: "var(--text-muted)", marginBottom: 6 }}
                />
                <span
                  className="text-xs"
                  style={{ color: "var(--text-muted)" }}
                >
                  Cargar logo
                </span>
                <span
                  className="text-[10px] mt-0.5"
                  style={{ color: "var(--text-muted)" }}
                >
                  PNG, JPG, WEBP · máx 10MB
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleLogoUpload}
                  className="hidden"
                />
              </label>
            )}
          </div>

          {/* Hero */}
          <div>
            <p
              className="text-[11px] font-medium mb-2"
              style={{ color: "var(--text-secondary)" }}
            >
              Imagen Hero
            </p>
            {heroPreview ? (
              <div className="space-y-2">
                <img
                  src={heroPreview}
                  alt="Hero"
                  className="w-full h-32 object-cover rounded-lg"
                  style={{ border: "1px solid var(--border)" }}
                />
                <button
                  onClick={() => {
                    setHeroFile(null);
                    setHeroPreview(null);
                  }}
                  className="flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-lg transition"
                  style={{
                    background: "rgba(239,68,68,0.1)",
                    color: "#fca5a5",
                    border: "1px solid rgba(239,68,68,0.2)",
                  }}
                >
                  <X size={12} /> Remover imagen
                </button>
              </div>
            ) : (
              <label
                className="flex flex-col items-center justify-center rounded-lg p-5 cursor-pointer transition"
                style={{
                  border: "1.5px dashed var(--border)",
                  background: "var(--bg-base)",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.borderColor = "rgba(13,148,136,0.4)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.borderColor = "var(--border)")
                }
              >
                <Upload
                  size={18}
                  style={{ color: "var(--text-muted)", marginBottom: 6 }}
                />
                <span
                  className="text-xs"
                  style={{ color: "var(--text-muted)" }}
                >
                  Cargar imagen hero
                </span>
                <span
                  className="text-[10px] mt-0.5"
                  style={{ color: "var(--text-muted)" }}
                >
                  PNG, JPG, WEBP · máx 10MB
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleHeroUpload}
                  className="hidden"
                />
              </label>
            )}
          </div>

          {/* Display options */}
          <div className="space-y-2 pt-1">
            <p
              className="text-[11px] font-medium"
              style={{ color: "var(--text-secondary)" }}
            >
              Opciones de visualización
            </p>
            {[
              {
                label: "Mostrar logo en el email",
                value: showLogo,
                set: setShowLogo,
              },
              {
                label: "Mostrar imagen hero",
                value: showHeroImage,
                set: setShowHeroImage,
              },
            ].map(({ label, value, set }) => (
              <label
                key={label}
                className="flex items-center gap-2.5 cursor-pointer"
              >
                <div
                  className="w-4 h-4 rounded flex items-center justify-center shrink-0 transition"
                  style={{
                    background: value ? "var(--accent)" : "var(--bg-base)",
                    border: value
                      ? "1px solid var(--accent)"
                      : "1px solid var(--border-strong)",
                  }}
                  onClick={() => set(!value)}
                >
                  {value && (
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                      <path
                        d="M1 4L3.5 6.5L9 1"
                        stroke="white"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </div>
                <span
                  className="text-xs"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {label}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Generate button */}
        <button
          onClick={handleGenerate}
          disabled={!isValid || loading}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-lg font-semibold text-sm transition"
          style={{
            background:
              isValid && !loading ? "var(--accent)" : "var(--bg-elevated)",
            color: isValid && !loading ? "#fff" : "var(--text-muted)",
            border: isValid && !loading ? "none" : "1px solid var(--border)",
            cursor: !isValid || loading ? "not-allowed" : "pointer",
            opacity: loading ? 0.7 : 1,
          }}
        >
          {loading ? (
            <>
              <RefreshCw size={15} className="animate-spin" />
              Generando email...
            </>
          ) : (
            <>
              <Sparkles size={15} />
              Generar Email
              <ArrowRight size={14} />
            </>
          )}
        </button>

        {/* Refine section */}
        {result?.email_ad && (
          <div
            className="rounded-xl p-5 space-y-4"
            style={{
              background: "var(--bg-elevated)",
              border: "1px solid var(--border)",
            }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p
                  className="text-xs font-semibold"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Refinar email
                </p>
                <p
                  className="text-[11px] mt-0.5"
                  style={{ color: "var(--text-muted)" }}
                >
                  Da instrucciones para mejorar el contenido
                </p>
              </div>
              <button
                onClick={() => {
                  setEditSubject(result.email_ad.subject || "");
                  setEditBody(result.email_ad.body || "");
                  setInstruction("");
                  setChatHistory([]);
                }}
                className="text-[11px] px-2.5 py-1.5 rounded-lg transition"
                style={{
                  background: "var(--bg-base)",
                  color: "var(--text-muted)",
                  border: "1px solid var(--border)",
                }}
              >
                Reiniciar
              </button>
            </div>

            <div>
              <label
                className="block text-[11px] font-medium mb-1.5"
                style={{ color: "var(--text-secondary)" }}
              >
                Instrucción
              </label>
              <textarea
                value={instruction}
                onChange={(e) => setInstruction(e.target.value)}
                rows={3}
                placeholder='Ej: "Hazlo más corto y añade un CTA más agresivo"'
                className="w-full rounded-lg px-3 py-2.5 text-xs resize-none"
                style={{
                  background: "var(--bg-base)",
                  border: "1px solid var(--border)",
                  color: "var(--text-primary)",
                  outline: "none",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = "rgba(13,148,136,0.5)";
                  e.target.style.boxShadow = "0 0 0 3px rgba(13,148,136,0.1)";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "var(--border)";
                  e.target.style.boxShadow = "none";
                }}
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  className="block text-[11px] font-medium mb-1.5"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Asunto
                </label>
                <input
                  value={editSubject}
                  onChange={(e) => setEditSubject(e.target.value)}
                  className="w-full rounded-lg px-3 py-2 text-xs"
                  style={{
                    background: "var(--bg-base)",
                    border: "1px solid var(--border)",
                    color: "var(--text-primary)",
                    outline: "none",
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = "rgba(13,148,136,0.5)";
                    e.target.style.boxShadow = "0 0 0 3px rgba(13,148,136,0.1)";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "var(--border)";
                    e.target.style.boxShadow = "none";
                  }}
                />
              </div>
              <div>
                <label
                  className="block text-[11px] font-medium mb-1.5"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Cuerpo
                </label>
                <textarea
                  value={editBody}
                  onChange={(e) => setEditBody(e.target.value)}
                  rows={4}
                  className="w-full rounded-lg px-3 py-2 text-xs resize-none"
                  style={{
                    background: "var(--bg-base)",
                    border: "1px solid var(--border)",
                    color: "var(--text-primary)",
                    outline: "none",
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = "rgba(13,148,136,0.5)";
                    e.target.style.boxShadow = "0 0 0 3px rgba(13,148,136,0.1)";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "var(--border)";
                    e.target.style.boxShadow = "none";
                  }}
                />
              </div>
            </div>

            <button
              onClick={handleApplyEdits}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-semibold transition"
              style={{ background: "var(--accent)", color: "#fff" }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            >
              <Sparkles size={13} />
              Aplicar refinamiento
            </button>

            {chatHistory.length > 0 && (
              <div
                className="space-y-2 pt-3"
                style={{ borderTop: "1px solid var(--border)" }}
              >
                <p
                  className="text-[11px] font-semibold"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Historial de refinamientos
                </p>
                {chatHistory.map((item, i) => (
                  <div
                    key={i}
                    className="px-3 py-2.5 rounded-lg"
                    style={{
                      background: "var(--bg-base)",
                      border: "1px solid var(--border)",
                    }}
                  >
                    <p
                      className="text-[10px] font-medium mb-1"
                      style={{ color: "var(--text-muted)" }}
                    >
                      Instrucción
                    </p>
                    <p
                      className="text-xs"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {item.text}
                    </p>
                    <p
                      className="text-[10px] mt-1.5"
                      style={{ color: "#6ee7b7" }}
                    >
                      {item.response}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
