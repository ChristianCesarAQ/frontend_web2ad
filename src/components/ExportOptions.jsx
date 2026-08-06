import { Download, Mail, Share2, FileJson } from "lucide-react";

export default function ExportOptions({ data }) {
  if (!data) return null;

  const handleDownloadJSON = () => {
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ads-export-${Date.now()}.json`;
    a.click();
  };

  const handleDownloadCSV = () => {
    let csv = "Platform,Hook,Body/Caption\n";
    data.social_ads?.forEach((ad) => {
      csv += `${ad.platform || "social"},"${ad.hook || ""}","${ad.caption || ad.body || ""}"\n`;
    });
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ads-export-${Date.now()}.csv`;
    a.click();
  };

  const handleDownloadHTML = () => {
    if (data.email_html) {
      const blob = new Blob([data.email_html], { type: "text/html" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `email-${Date.now()}.html`;
      a.click();
    }
  };

  return (
    <div className="flex gap-2 flex-wrap">
      <button
        onClick={handleDownloadJSON}
        className="flex items-center gap-2 px-3 py-2 bg-black/5 text-white/70 rounded-lg hover:bg-black/10 transition text-sm font-medium"
      >
        <FileJson size={16} />
        JSON
      </button>
      <button
        onClick={handleDownloadCSV}
        className="flex items-center gap-2 px-3 py-2 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition text-sm font-medium"
      >
        <Download size={16} />
        CSV
      </button>
      {data.email_html && (
        <button
          onClick={handleDownloadHTML}
          className="flex items-center gap-2 px-3 py-2 bg-black/5 text-white/60 rounded-lg hover:bg-black/10 transition text-sm font-medium"
        >
          <Mail size={16} />
          Email HTML
        </button>
      )}
      <button className="flex items-center gap-2 px-3 py-2 bg-black/5 text-white/70 rounded-lg hover:bg-black/10 transition text-sm font-medium">
        <Share2 size={16} />
        Share
      </button>
    </div>
  );
}
