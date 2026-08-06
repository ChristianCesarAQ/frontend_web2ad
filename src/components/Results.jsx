import { useState } from "react";
import Tabs from "./Tabs";
import ExportOptions from "./ExportOptions";
import { Copy, Check } from "lucide-react";

export default function Results({ data, loading }) {
  const [tab, setTab] = useState("ads");
  const [copied, setCopied] = useState(null);

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  if (loading) {
    return (
      <div className="bg-black p-6 rounded-xl shadow-sm border border-white/5 flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin text-4xl mb-4">⏳</div>
          <p className="text-lg font-medium text-white/70">
            Generating your content...
          </p>
          <p className="text-sm text-white/40">This may take a minute</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="bg-black/50 p-6 rounded-xl shadow-sm border border-white/5 flex items-center justify-center h-96">
        <div className="text-center">
          <p className="text-lg font-medium text-white/60">
            No content generated yet
          </p>
          <p className="text-sm text-white/40">
            Enter a URL and click Generate to create ads
          </p>
        </div>
      </div>
    );
  }

  if (data.error) {
    return (
      <div className="bg-red-950/30 p-6 rounded-xl shadow-sm border border-red-900/50">
        <p className="text-red-300 font-medium">Error: {data.error}</p>
      </div>
    );
  }

  return (
    <div className="bg-black p-6 rounded-xl shadow-sm border border-white/5">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold">Generated Content</h3>
          <ExportOptions data={data} />
        </div>
        <Tabs active={tab} setActive={setTab} />
      </div>

      {/* ADS TAB */}
      {tab === "ads" && (
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {data.social_ads?.length > 0 ? (
            data.social_ads.map((ad, i) => (
              <div
                key={i}
                className="p-4 border border-white/10 rounded-lg hover:bg-black/5 transition"
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <span className="text-xs font-semibold text-white/60 bg-black/5 px-2 py-1 rounded">
                      {ad.platform || "Social"}
                    </span>
                  </div>
                  <button
                    onClick={() =>
                      copyToClipboard(
                        ad.hook + "\n" + (ad.caption || ad.body || ""),
                        `ad-${i}`,
                      )
                    }
                    className="p-2 hover:bg-white/10 rounded transition"
                  >
                    {copied === `ad-${i}` ? (
                      <Check size={16} className="text-green-600" />
                    ) : (
                      <Copy size={16} className="text-white/40" />
                    )}
                  </button>
                </div>
                <h4 className="font-bold text-white mb-2">{ad.hook}</h4>
                <p className="text-white/70 text-sm">{ad.caption || ad.body}</p>
              </div>
            ))
          ) : (
            <p className="text-white/40">No ads generated</p>
          )}
        </div>
      )}

      {/* EMAIL TAB */}
      {tab === "email" && (
        <div className="border border-white/10 rounded-lg overflow-hidden h-96">
          {data.email_html ? (
            <iframe className="w-full h-full" srcDoc={data.email_html} />
          ) : (
            <p className="p-4 text-white/40">No email generated</p>
          )}
        </div>
      )}

      {/* IMAGES TAB */}
      {tab === "images" && (
        <div className="grid grid-cols-1 gap-4 max-h-96 overflow-y-auto">
          {data.images?.length > 0 ? (
            data.images.map((img, i) => (
              <div
                key={i}
                className="border border-white/10 rounded-lg overflow-hidden"
              >
                {img.error ? (
                  <div className="bg-red-950/30 p-4 text-red-300 text-sm">
                    Error: {img.error}
                  </div>
                ) : (
                  <img
                    src={img.path}
                    alt={`Generated ${i + 1}`}
                    className="w-full h-auto"
                  />
                )}
              </div>
            ))
          ) : (
            <p className="text-white/40">No images generated</p>
          )}
        </div>
      )}
    </div>
  );
}
