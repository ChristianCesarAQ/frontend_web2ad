import { useState } from "react";
import { Sparkles } from "lucide-react";

export default function GeneratorForm({
  setResult,
  setLoading,
  loading,
  isAuth,
}) {
  const [url, setUrl] = useState("");
  const [tone, setTone] = useState("professional");

  const [generateAds, setGenerateAds] = useState(true);
  const [generateImages, setGenerateImages] = useState(false);
  const [generateEmail, setGenerateEmail] = useState(false);

  const isValid = url.trim().length > 0;

  const handleSubmit = async () => {
    if (!isValid) return;

    if (!isAuth) {
      alert("Debes iniciar sesión para generar contenido.");
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      // FormData en vez de JSON
      const formData = new FormData();
      formData.append("url", url);
      formData.append("tone", tone);
      formData.append("generate_ads", generateAds);
      formData.append("generate_images", generateImages);
      formData.append("generate_email", generateEmail);

      const res = await fetch("/generate/", {
        method: "POST",
        body: formData, //  SIN headers
      });

      if (!res.ok) throw new Error("API error");
      const data = await res.json();

      if (data.error) {
        alert("Error: " + data.error);
      } else {
        setResult(data);
      }
    } catch (err) {
      alert("Error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-black p-6 rounded-xl shadow-sm border border-white/5">
      <div className="flex items-center gap-2 mb-6">
        <Sparkles size={24} className="text-white/60" />
        <h2 className="text-xl font-bold">Generate Content</h2>
      </div>

      <div className="space-y-4">
        {/* URL Input */}
        <div>
          <label className="block text-sm font-medium text-white/70 mb-2">
            Website URL
          </label>
          <input
            className="w-full border border-white/20 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/30"
            placeholder="https://example.com"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
        </div>

        {/* Tone Selection */}
        <div>
          <label className="block text-sm font-medium text-white/70 mb-2">
            Tone
          </label>
          <select
            className="w-full border border-white/20 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-white/30"
            value={tone}
            onChange={(e) => setTone(e.target.value)}
          >
            <option value="professional">Professional</option>
            <option value="casual">Casual</option>
            <option value="aggressive">Aggressive</option>
            <option value="friendly">Friendly</option>
            <option value="luxury">Luxury</option>
          </select>
        </div>

        {/* Options */}
        <div className="bg-black/5 p-4 rounded-lg space-y-3">
          <p className="text-sm font-medium text-white/70">Generate:</p>

          <label className="flex items-center gap-3 cursor-pointer hover:bg-black/30 p-2 rounded transition">
            <input
              type="checkbox"
              checked={generateAds}
              onChange={() => setGenerateAds(!generateAds)}
              className="w-4 h-4 rounded appearance-none border-2 border-white/30 bg-black/50 cursor-pointer checked:bg-white/30 checked:border-white/60 transition hover:border-white/50"
            />
            <span className="text-sm font-medium text-white/70">
              Social Media Ads
            </span>
            <span className="text-xs bg-black/10 text-white/70 px-2 py-1 rounded">
              Recommended
            </span>
          </label>

          <label className="flex items-center gap-3 cursor-pointer hover:bg-black/30 p-2 rounded transition">
            <input
              type="checkbox"
              checked={generateImages}
              onChange={() => setGenerateImages(!generateImages)}
              className="w-4 h-4 rounded appearance-none border-2 border-white/30 bg-black/50 cursor-pointer checked:bg-white/30 checked:border-white/60 transition hover:border-white/50"
            />
            <span className="text-sm font-medium text-white/70">AI Images</span>
            <span className="text-xs text-white/40">(~30s per image)</span>
          </label>

          <label className="flex items-center gap-3 cursor-pointer hover:bg-black/30 p-2 rounded transition">
            <input
              type="checkbox"
              checked={generateEmail}
              onChange={() => setGenerateEmail(!generateEmail)}
              className="w-4 h-4 rounded appearance-none border-2 border-white/30 bg-black/50 cursor-pointer checked:bg-white/30 checked:border-white/60 transition hover:border-white/50"
            />
            <span className="text-sm font-medium text-white/70">
              Email Campaign
            </span>
          </label>
        </div>

        {/* Submit */}
        <button
          onClick={handleSubmit}
          disabled={!isValid || loading}
          className="w-full bg-linear-to-r from-white/10 to-white/20 text-white py-3 rounded-lg font-semibold hover:from-white/20 hover:to-white/30 disabled:opacity-50 disabled:cursor-not-allowed transition flex items-center justify-center gap-2"
        >
          {loading ? (
            <>Generating...</>
          ) : (
            <>
              <Sparkles size={18} />
              Generate Now
            </>
          )}
        </button>
      </div>
    </div>
  );
}
