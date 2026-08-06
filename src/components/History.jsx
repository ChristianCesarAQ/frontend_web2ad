import { Trash2, ExternalLink, Copy } from "lucide-react";
import { useState } from "react";

export default function History({ items = [] }) {
  const [copied, setCopied] = useState(null);

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const sampleItems =
    items.length > 0
      ? items
      : [
          {
            id: 1,
            url: "https://example.com",
            date: "2 hours ago",
            type: "Ads + Images",
            status: "completed",
            preview: "Lorem ipsum dolor sit amet...",
          },
          {
            id: 2,
            url: "https://another.com",
            date: "1 day ago",
            type: "Email Campaign",
            status: "completed",
            preview: "Consectetur adipiscing elit...",
          },
        ];

  return (
    <div className="bg-black rounded-xl shadow-sm border border-white/5 p-6">
      <h3 className="text-lg font-bold mb-4">Recent Generations</h3>
      <div className="space-y-3">
        {sampleItems.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between p-3 border border-white/5 rounded-lg hover:bg-black/5 transition"
          >
            <div className="flex-1">
              <p className="font-medium text-white">{item.url}</p>
              <div className="flex items-center gap-3 text-sm text-white/40">
                <span>{item.date}</span>
                <span className="text-white/60 font-medium">{item.type}</span>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => copyToClipboard(item.preview, item.id)}
                className="p-2 hover:bg-white/10 rounded transition"
                title="Copy"
              >
                {copied === item.id ? (
                  <span className="text-xs text-green-600">✓</span>
                ) : (
                  <Copy size={16} className="text-white/40" />
                )}
              </button>
              <a
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="p-2 hover:bg-white/10 rounded transition"
              >
                <ExternalLink size={16} className="text-white/40" />
              </a>
              <button className="p-2 hover:bg-red-100 rounded transition">
                <Trash2 size={16} className="text-red-500" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
