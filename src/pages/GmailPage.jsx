import PageLayout from "../components/PageLayout";
import GmailGenerator from "../components/GmailGenerator";
import GmailPreview from "../components/GmailPreview";
import GmailListSender from "../components/GmailListSender";
import { useState } from "react";

export default function GmailPage({ isAuth, user, onLogin, onLogout }) {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  return (
    <PageLayout
      isAuth={isAuth}
      user={user}
      onLogin={onLogin}
      onLogout={onLogout}
    >
      {/* Header */}
      <div>
        <h1
          className="text-2xl font-bold"
          style={{ color: "var(--text-primary)" }}
        >
          Email Generator
        </h1>
        <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>
          Pega una URL, elige un template y genera una campaña lista para enviar
        </p>
      </div>

      {/* Generator + Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <GmailGenerator
          result={result}
          setResult={setResult}
          setLoading={setLoading}
          loading={loading}
          user={user}
        />
        <GmailPreview data={result} loading={loading} />
      </div>

      {/* Sender - only shows when email is ready */}
      {result && <GmailListSender emailContent={result} user={user} />}
    </PageLayout>
  );
}
