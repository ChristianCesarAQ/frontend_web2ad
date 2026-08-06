import {
  Mail,
  Plus,
  X,
  Send,
  AlertCircle,
  Upload,
  RefreshCw,
  Users,
} from "lucide-react";
import { useState } from "react";
import * as XLSX from "xlsx";

export default function GmailListSender({ emailContent, user }) {
  const [emails, setEmails] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [sending, setSending] = useState(false);

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleAddEmail = () => {
    const trimmed = inputValue.trim();
    if (!trimmed) {
      setError("Ingresa un email");
      return;
    }
    if (!validateEmail(trimmed)) {
      setError("Email inválido");
      return;
    }
    if (emails.includes(trimmed)) {
      setError("Este email ya está en la lista");
      return;
    }
    setEmails([...emails, trimmed]);
    setInputValue("");
    setError("");
  };

  const handleRemoveEmail = (index) =>
    setEmails(emails.filter((_, i) => i !== index));

  const handlePasteEmails = () => {
    navigator.clipboard.readText().then((text) => {
      const parsed = text
        .split(/[\n,;]+/)
        .map((e) => e.trim())
        .filter((e) => validateEmail(e));
      if (parsed.length === 0) {
        setError("No se encontraron emails válidos en el portapapeles");
        return;
      }
      const newEmails = [...new Set([...emails, ...parsed])];
      setEmails(newEmails);
      setError("");
    });
  };

  const handleExcelUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: "array" });
        const worksheet = workbook.Sheets[workbook.SheetNames[0]];
        const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
        const parsedEmails = [];
        jsonData.forEach((row) =>
          row.forEach((cell) => {
            if (typeof cell === "string" && validateEmail(cell.trim()))
              parsedEmails.push(cell.trim());
          }),
        );
        if (parsedEmails.length === 0) {
          setError("No se encontraron emails válidos en el archivo");
          return;
        }
        setEmails([...new Set([...emails, ...parsedEmails])]);
        setError("");
      } catch (err) {
        setError("Error al procesar el archivo: " + err.message);
      }
    };
    reader.readAsArrayBuffer(file);
  };

  const handleSendAll = async () => {
    if (emails.length === 0) {
      setError("Agrega al menos un destinatario");
      return;
    }
    if (!emailContent) {
      setError("Genera un email primero");
      return;
    }
    if (!user?.accessToken) {
      setError("Debes estar autenticado con Google para enviar emails");
      return;
    }

    setSending(true);
    setError("");
    setSuccess("");

    try {
      const subject = emailContent?.email_ad?.subject || "Sin asunto";
      const body =
        emailContent?.email_ad?.body ||
        emailContent?.email_ad?.content ||
        "Contenido del email";

      for (const email of emails) {
        const formData = new FormData();
        formData.append("to", email);
        formData.append("subject", subject);
        formData.append("body", body);
        formData.append(
          "html_body",
          emailContent?.email_html ||
            `<div>${body.replace(/\n/g, "<br/>")}</div>`,
        );
        formData.append("user_email", user.email);
        const res = await fetch("/email/send", {
          method: "POST",
          body: formData,
        });
        if (!res.ok) throw new Error(`Error enviando a ${email}`);
      }

      setSuccess(`Campaña enviada a ${emails.length} destinatario(s)`);
      setEmails([]);
    } catch (err) {
      setError("Error al enviar: " + err.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <div
      className="rounded-xl p-6"
      style={{
        background: "var(--bg-surface)",
        border: "1px solid var(--border)",
      }}
    >
      {/* Header */}
      <div
        className="flex items-center gap-3 mb-6"
        style={{
          borderBottom: "1px solid var(--border)",
          paddingBottom: "16px",
        }}
      >
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
          style={{
            background: "rgba(52,211,153,0.1)",
            border: "1px solid rgba(52,211,153,0.2)",
          }}
        >
          <Users size={15} style={{ color: "#6ee7b7" }} />
        </div>
        <div>
          <h2
            className="text-sm font-semibold"
            style={{ color: "var(--text-primary)" }}
          >
            Enviar Campaña
          </h2>
          <p className="text-[11px]" style={{ color: "var(--text-muted)" }}>
            Envía a una lista de destinatarios
          </p>
        </div>
        {emails.length > 0 && (
          <div
            className="ml-auto px-2.5 py-1 rounded-full text-xs font-semibold"
            style={{
              background: "var(--accent-dim)",
              color: "var(--accent-light)",
              border: "1px solid rgba(124,58,237,0.2)",
            }}
          >
            {emails.length} contacto{emails.length !== 1 ? "s" : ""}
          </div>
        )}
      </div>

      <div className="space-y-5">
        {/* Alerts */}
        {error && (
          <div
            className="flex items-start gap-2.5 px-3 py-2.5 rounded-lg"
            style={{
              background: "rgba(239,68,68,0.08)",
              border: "1px solid rgba(239,68,68,0.2)",
            }}
          >
            <AlertCircle
              size={13}
              className="shrink-0 mt-0.5"
              style={{ color: "#f87171" }}
            />
            <p className="text-xs" style={{ color: "#fca5a5" }}>
              {error}
            </p>
          </div>
        )}
        {success && (
          <div
            className="px-3 py-2.5 rounded-lg text-xs"
            style={{
              background: "rgba(52,211,153,0.08)",
              border: "1px solid rgba(52,211,153,0.2)",
              color: "#6ee7b7",
            }}
          >
            {success}
          </div>
        )}

        {/* Add email */}
        <div>
          <label
            className="block text-xs font-semibold mb-2"
            style={{ color: "var(--text-secondary)" }}
          >
            Agregar destinatario
          </label>
          <div className="flex gap-2">
            <input
              type="email"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAddEmail()}
              placeholder="ejemplo@correo.com"
              className="flex-1 rounded-lg px-3 py-2 text-sm"
              style={{
                background: "var(--bg-elevated)",
                border: "1px solid var(--border)",
                color: "var(--text-primary)",
                outline: "none",
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "rgba(124,58,237,0.5)";
                e.target.style.boxShadow = "0 0 0 3px rgba(124,58,237,0.1)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "var(--border)";
                e.target.style.boxShadow = "none";
              }}
            />
            <button
              onClick={handleAddEmail}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition"
              style={{ background: "var(--accent)", color: "#fff" }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.85")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            >
              <Plus size={13} />
              Agregar
            </button>
          </div>
          <div className="flex items-center gap-3 mt-2">
            <button
              onClick={handlePasteEmails}
              className="text-[11px] transition"
              style={{ color: "var(--text-muted)" }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "var(--accent-light)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "var(--text-muted)")
              }
            >
              Pegar desde portapapeles
            </button>
            <span style={{ color: "var(--border)" }}>·</span>
            <label
              className="text-[11px] cursor-pointer transition"
              style={{ color: "var(--text-muted)" }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "var(--accent-light)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "var(--text-muted)")
              }
            >
              <Upload size={11} className="inline mr-1" />
              Importar Excel
              <input
                type="file"
                accept=".xlsx,.xls"
                onChange={handleExcelUpload}
                className="hidden"
              />
            </label>
          </div>
        </div>

        {/* Email list */}
        {emails.length > 0 && (
          <div>
            <label
              className="block text-xs font-semibold mb-2"
              style={{ color: "var(--text-secondary)" }}
            >
              Lista de envío
            </label>
            <div
              className="rounded-lg p-2 space-y-1 overflow-y-auto custom-scroll"
              style={{
                background: "var(--bg-elevated)",
                border: "1px solid var(--border)",
                maxHeight: "180px",
              }}
            >
              {emails.map((email, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between px-3 py-2 rounded-lg group"
                  style={{ background: "var(--bg-base)" }}
                >
                  <span
                    className="text-xs"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {email}
                  </span>
                  <button
                    onClick={() => handleRemoveEmail(index)}
                    className="opacity-0 group-hover:opacity-100 p-0.5 rounded transition"
                    style={{ color: "var(--text-muted)" }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "#f87171")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "var(--text-muted)")
                    }
                  >
                    <X size={12} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Email summary */}
        {emailContent && (
          <div
            className="px-4 py-3 rounded-lg"
            style={{
              background: "var(--bg-elevated)",
              border: "1px solid var(--border)",
            }}
          >
            <p
              className="text-[11px] font-semibold mb-0.5"
              style={{ color: "var(--text-muted)" }}
            >
              Email a enviar
            </p>
            <p
              className="text-xs font-medium"
              style={{ color: "var(--text-secondary)" }}
            >
              {emailContent?.email_ad?.subject || "Sin asunto"}
            </p>
            <p
              className="text-[11px] mt-1"
              style={{ color: "var(--text-muted)" }}
            >
              {emails.length} destinatario{emails.length !== 1 ? "s" : ""}
            </p>
          </div>
        )}

        {/* Send button */}
        <button
          onClick={handleSendAll}
          disabled={emails.length === 0 || !emailContent || sending}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-lg font-semibold text-sm transition"
          style={{
            background:
              emails.length > 0 && emailContent && !sending
                ? "#059669"
                : "var(--bg-elevated)",
            color:
              emails.length > 0 && emailContent && !sending
                ? "#fff"
                : "var(--text-muted)",
            border:
              emails.length > 0 && emailContent
                ? "none"
                : "1px solid var(--border)",
            cursor:
              emails.length === 0 || !emailContent || sending
                ? "not-allowed"
                : "pointer",
            opacity: sending ? 0.7 : 1,
          }}
        >
          {sending ? (
            <>
              <RefreshCw size={14} className="animate-spin" /> Enviando{" "}
              {emails.length} emails...
            </>
          ) : (
            <>
              <Send size={14} /> Enviar a {emails.length} destinatario
              {emails.length !== 1 ? "s" : ""}
            </>
          )}
        </button>

        {/* Tips */}
        <div
          className="px-4 py-3 rounded-lg"
          style={{
            background: "var(--bg-elevated)",
            border: "1px solid var(--border)",
          }}
        >
          <p
            className="text-[11px] font-semibold mb-1.5"
            style={{ color: "var(--text-secondary)" }}
          >
            Consejos
          </p>
          <ul className="space-y-1">
            {[
              "Puedes pegar una lista separada por comas desde Excel",
              "Sube un archivo .xlsx con emails en cualquier columna",
              "Máximo 100 destinatarios por campaña",
              "Revisa el preview antes de enviar",
            ].map((tip, i) => (
              <li
                key={i}
                className="flex items-start gap-1.5 text-[11px]"
                style={{ color: "var(--text-muted)" }}
              >
                <span style={{ color: "var(--accent-light)", flexShrink: 0 }}>
                  ·
                </span>
                {tip}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
