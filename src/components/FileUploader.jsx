import { Upload, X, File, AlertCircle } from "lucide-react";
import { useState } from "react";

export default function FileUploader({
  onFilesAdded,
  maxFiles = 3,
  maxSizeMB = 10,
}) {
  const [files, setFiles] = useState([]);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const validateFile = (file) => {
    // Validar tipo
    const validTypes = [
      "application/pdf",
      "text/plain",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];
    if (!validTypes.includes(file.type)) {
      setError("Solo se permiten PDF, TXT, DOC y DOCX");
      return false;
    }

    // Validar tamaño
    if (file.size > maxSizeMB * 1024 * 1024) {
      setError(`Archivo muy grande. Máximo ${maxSizeMB}MB`);
      return false;
    }

    // Validar cantidad
    if (files.length >= maxFiles) {
      setError(`Máximo ${maxFiles} archivos permitidos`);
      return false;
    }

    return true;
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    setError(null);

    const droppedFiles = [...e.dataTransfer.files];
    const validFiles = droppedFiles.filter(validateFile);

    if (validFiles.length > 0) {
      const newFiles = [...files, ...validFiles].slice(0, maxFiles);
      setFiles(newFiles);
      onFilesAdded(newFiles);
    }
  };

  const handleChange = (e) => {
    setError(null);
    const selectedFiles = [...e.target.files];
    const validFiles = selectedFiles.filter(validateFile);

    if (validFiles.length > 0) {
      const newFiles = [...files, ...validFiles].slice(0, maxFiles);
      setFiles(newFiles);
      onFilesAdded(newFiles);
    }
  };

  const removeFile = (index) => {
    const newFiles = files.filter((_, i) => i !== index);
    setFiles(newFiles);
    onFilesAdded(newFiles);
  };

  return (
    <div className="w-full">
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-lg p-6 text-center transition cursor-pointer ${
          dragActive
            ? "border-white/20 bg-black/5"
            : "border-white/20 bg-black/5 hover:border-white/30"
        }`}
      >
        <Upload size={32} className="mx-auto mb-2 text-white/40" />
        <p className="text-sm font-medium text-white/70 mb-1">
          Arrastra archivos o click para seleccionar
        </p>
        <p className="text-xs text-white/40 mb-4">
          PDF, DOC, DOCX, TXT (máx {maxSizeMB}MB)
        </p>

        <input
          type="file"
          multiple
          onChange={handleChange}
          accept=".pdf,.txt,.doc,.docx"
          className="hidden"
          id="file-input"
        />

        <label htmlFor="file-input" className="inline-block">
          <button className="px-4 py-2 bg-black/20 text-white rounded-lg hover:bg-black/30 transition text-sm font-medium">
            Seleccionar Archivos
          </button>
        </label>
      </div>

      {/* Error */}
      {error && (
        <div className="mt-3 p-3 bg-red-950/30 border border-red-900/50 rounded-lg flex items-center gap-2 text-red-300 text-sm">
          <AlertCircle size={16} />
          {error}
        </div>
      )}

      {/* Files List */}
      {files.length > 0 && (
        <div className="mt-4 space-y-2">
          <p className="text-sm font-medium text-white/70">
            Archivos agregados ({files.length}/{maxFiles})
          </p>
          {files.map((file, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 bg-black border border-white/10 rounded-lg hover:bg-black/5"
            >
              <div className="flex items-center gap-2">
                <File size={18} className="text-white/60" />
                <div className="text-left">
                  <p className="text-sm font-medium text-white">{file.name}</p>
                  <p className="text-xs text-white/40">
                    {(file.size / 1024).toFixed(2)} KB
                  </p>
                </div>
              </div>
              <button
                onClick={() => removeFile(index)}
                className="p-1 hover:bg-red-100 rounded transition text-red-600"
              >
                <X size={18} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
