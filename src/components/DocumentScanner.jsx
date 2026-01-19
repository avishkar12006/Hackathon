import { useState, useRef } from 'react';
import { FileText, Upload, AlertTriangle, CheckCircle, X } from 'lucide-react';

export default function DocumentScanner({ onAnalyze }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = async (file) => {
    // Validate file size (max 10MB for frontend analysis)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      alert('File size exceeds 10MB limit. Please upload a smaller file.');
      return;
    }

    setSelectedFile(file);

    // Read file content for analysis
    try {
      const fileContent = await readFileContent(file);
      const fileName = file.name;
      const fileExtension = fileName.split('.').pop()?.toLowerCase() || '';
      
      // Prepare file data for analysis
      const fileData = {
        name: fileName,
        size: file.size,
        type: file.type,
        extension: fileExtension,
        content: fileContent,
        lastModified: file.lastModified
      };

      // Analyze the file
      onAnalyze(fileData, 'document');
    } catch (error) {
      console.error('Error reading file:', error);
      alert('Error reading file. Please try again.');
    }
  };

  const readFileContent = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      
      reader.onload = (e) => {
        // For text-based files, return content as string
        if (file.type.startsWith('text/') || 
            file.type === 'application/json' ||
            file.name.endsWith('.txt') ||
            file.name.endsWith('.js') ||
            file.name.endsWith('.html') ||
            file.name.endsWith('.css') ||
            file.name.endsWith('.htm')) {
          resolve(e.target.result);
        } else {
          // For binary files, we can't read as text - analyze metadata only
          resolve(null);
        }
      };
      
      reader.onerror = () => {
        // If reading fails, analyze metadata only
        resolve(null);
      };
      
      // Read as text for text files
      if (file.type.startsWith('text/') || 
          file.type === 'application/json' ||
          file.name.endsWith('.txt') ||
          file.name.endsWith('.js') ||
          file.name.endsWith('.html') ||
          file.name.endsWith('.css') ||
          file.name.endsWith('.htm')) {
        reader.readAsText(file);
      } else {
        // For binary files, resolve with null (metadata only)
        resolve(null);
      }
    });
  };

  const clearFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  return (
    <div className="glass-panel p-6">
      <div className="panel-header">
        <div className="panel-title">
          <FileText className="w-6 h-6" />
          <span>Document & File Scanner</span>
        </div>
      </div>

      <div className="mb-4">
        {!selectedFile ? (
          <div
            className={`border-2 border-dashed rounded-lg p-8 text-center transition-all duration-300 ${
              dragActive
                ? 'border-cyber-cyan bg-cyber-cyan/10'
                : 'border-cyber-cyan/30 hover:border-cyber-cyan/50'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <Upload className="w-12 h-12 mx-auto mb-4 text-cyber-cyan/60" />
            <p className="text-cyber-cyan/80 font-medium mb-2">
              Drag & drop file here, or click to browse
            </p>
            <p className="text-sm text-cyber-cyan/50 mb-4">
              Supports: PDF, DOC, DOCX, TXT, JS, HTML, Images, and more
            </p>
            <p className="text-xs text-cyber-cyan/40">
              Maximum file size: 10MB
            </p>
            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              onChange={handleFileInput}
              accept="*/*"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="cyber-button mt-4"
            >
              Select File
            </button>
          </div>
        ) : (
          <div className="border border-cyber-cyan/30 rounded-lg p-4 bg-cyber-dark/40">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-start gap-3 flex-1 min-w-0">
                <FileText className="w-8 h-8 text-cyber-cyan/70 mt-1 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-cyber-cyan/90 font-medium truncate mb-1">
                    {selectedFile.name}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-cyber-cyan/60">
                    <span>{formatFileSize(selectedFile.size)}</span>
                    <span>•</span>
                    <span className="uppercase">{selectedFile.name.split('.').pop() || 'Unknown'}</span>
                    <span>•</span>
                    <span>{selectedFile.type || 'Unknown type'}</span>
                  </div>
                </div>
              </div>
              <button
                onClick={clearFile}
                className="p-2 text-cyber-cyan/60 hover:text-cyber-danger hover:bg-cyber-danger/10 rounded-lg transition-all flex-shrink-0"
                title="Remove file"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <div className="flex items-center gap-2 mt-3 pt-3 border-t border-cyber-cyan/10">
              <CheckCircle className="w-4 h-4 text-cyber-accent" />
              <span className="text-xs text-cyber-cyan/70">File loaded. Analysis will begin automatically.</span>
            </div>
          </div>
        )}
      </div>

      {selectedFile && (
        <div className="text-xs text-cyber-cyan/50 text-center">
          <p>File will be analyzed for malicious code, suspicious patterns, and security threats.</p>
        </div>
      )}
    </div>
  );
}
