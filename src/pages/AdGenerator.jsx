import PageLayout from "../components/PageLayout";
import GeneratorForm from "../components/GeneratorForm";
import Results from "../components/Results";
import { useState } from "react";

export default function AdGenerator({ isAuth, user, onLogin, onLogout }) {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  return (
    <PageLayout
      isAuth={isAuth}
      user={user}
      onLogin={onLogin}
      onLogout={onLogout}
    >
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-white">Ad Generator</h1>
        <p className="text-white/60 mt-2">
          Genera anuncios multi-plataforma e imágenes AI
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GeneratorForm
          setResult={setResult}
          setLoading={setLoading}
          loading={loading}
        />
        <Results data={result} loading={loading} />
      </div>
    </PageLayout>
  );
}
