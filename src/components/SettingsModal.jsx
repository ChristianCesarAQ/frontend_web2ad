import { X, Save } from "lucide-react";
import { useState } from "react";

export default function SettingsModal({ isOpen, onClose }) {
  const [settings, setSettings] = useState({
    apiUrl: "",
    autoSave: true,
    notifications: true,
    defaultTone: "professional",
  });

  if (!isOpen) return null;

  const handleSave = () => {
    localStorage.setItem("app_settings", JSON.stringify(settings));
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-black rounded-xl shadow-lg w-full max-w-md">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-lg font-bold">Settings</h2>
          <button onClick={onClose} className="p-1 hover:bg-black/10 rounded">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">API URL</label>
            <input
              type="text"
              value={settings.apiUrl}
              onChange={(e) =>
                setSettings({ ...settings, apiUrl: e.target.value })
              }
              className="w-full border rounded-lg p-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Default Tone
            </label>
            <select
              value={settings.defaultTone}
              onChange={(e) =>
                setSettings({ ...settings, defaultTone: e.target.value })
              }
              className="w-full border rounded-lg p-2 text-sm"
            >
              <option value="professional">Professional</option>
              <option value="casual">Casual</option>
              <option value="aggressive">Aggressive</option>
            </select>
          </div>

          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={settings.autoSave}
              onChange={(e) =>
                setSettings({ ...settings, autoSave: e.target.checked })
              }
              className="w-4 h-4 rounded"
            />
            <span className="text-sm font-medium">Auto-save results</span>
          </label>

          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={settings.notifications}
              onChange={(e) =>
                setSettings({ ...settings, notifications: e.target.checked })
              }
              className="w-4 h-4 rounded"
            />
            <span className="text-sm font-medium">Enable notifications</span>
          </label>
        </div>

        {/* Footer */}
        <div className="flex gap-2 p-6 border-t justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-white/70 hover:bg-black/10 transition"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 rounded-lg bg-black/20 text-white hover:bg-black/30 transition flex items-center gap-2"
          >
            <Save size={16} />
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
