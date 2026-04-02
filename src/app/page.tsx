"use client";

import { useState, useRef } from "react";
import { Upload, Copy, Check, FileText, Cpu, Zap } from "lucide-react";

export default function Home() {
  const [view, setView] = useState("playground"); // "playground" or "dashboard"
  const [jsonResult, setJsonResult] = useState<any>({
    status: "waiting",
    message: "Upload a document to see the magic...",
  });
  const [isUploading, setIsUploading] = useState(false);
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  const [documentType, setDocumentType] = useState("thai_id");

  const processFile = async (file: File) => {
    setIsUploading(true);
    setJsonResult({
      status: "processing",
      filename: file.name,
      tasks: ["Scanning Thai characters...", "Analyzing structure with Typhoon LLM..."],
    });

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("document_type", documentType); // Using dynamic state

      const response = await fetch("http://localhost:8000/api/v1/ocr/extract", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Server responded with ${response.status}`);
      }

      const result = await response.json();
      setJsonResult(result);
    } catch (error: any) {
      setJsonResult({
        status: "error",
        message: "Failed to connect to the Thai AI Engine.",
        error: error.message,
      });
    } finally {
      setIsUploading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(JSON.stringify(jsonResult, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="container">
      <nav className="navbar">
        <div className="logo">
          Thai<span>AI</span>
        </div>
        <div className="nav-links">
          <a onClick={() => setView("playground")} className={view === "playground" ? "active" : ""}>
            Playground
          </a>
          <a onClick={() => setView("dashboard")} className={view === "dashboard" ? "active" : ""}>
            Dashboard
          </a>
          <a href="#docs">Docs</a>
          <button className="btn btn-primary" onClick={() => setView("dashboard")}>Upgrade</button>
        </div>
      </nav>

      {view === "playground" ? (
        <>
          <header className="hero">
            <h1>
              The Developer-First <br />
              <span>Thai AI</span> Infrastructure
            </h1>
            <p>สกัดข้อมูลจากเอกสารไทย (ID Card, Slip, Receipt) เป็น Structured JSON ในไม่กี่วินาที</p>
          </header>

          <section id="playground" className="playground-section">
            <div className="card glass-card">
              <div className="card-header">
                <div className="header-title">
                  <Cpu size={20} className="icon-purple" />
                  <h2>API Interactive Playground</h2>
                </div>
                
                <div className="flex-row">
                  <span className="label-small">Doc Type:</span>
                  <select 
                    className="select-glass"
                    value={documentType}
                    onChange={(e) => setDocumentType(e.target.value)}
                  >
                    <option value="thai_id">Thai ID Card</option>
                    <option value="transfer_slip">Transfer Slip</option>
                    <option value="tax_invoice">Tax Invoice</option>
                    <option value="general">General AI</option>
                  </select>
                  <span className="badge">/v1/ocr/extract</span>
                </div>
              </div>

              <div className="playground-grid">
                <div
                  className={`upload-area ${isUploading ? "uploading" : ""}`}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={onDrop}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload size={48} className="upload-icon" />
                  <h3>Upload Thai Document</h3>
                  <p>Drag & drop or click to select image (PNG, JPG, PDF)</p>
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileUpload}
                    hidden
                    accept="image/*,.pdf"
                  />
                  <button className="btn btn-secondary">Choose File</button>
                </div>

                <div className="result-area">
                  <div className="result-header">
                    <div className="flex-row">
                      <FileText size={18} />
                      <h3>JSON Result</h3>
                    </div>
                    <button className="btn btn-small btn-secondary flex-row" onClick={copyToClipboard}>
                      {copied ? <Check size={14} /> : <Copy size={14} />}
                      {copied ? "Copied!" : "Copy JSON"}
                    </button>
                  </div>
                  <pre className={isUploading ? "animate-pulse" : ""}>
                    {JSON.stringify(jsonResult, null, 2)}
                  </pre>
                </div>
              </div>
            </div>
          </section>
        </>
      ) : (
        <section className="dashboard-section">
          <header className="hero">
            <h1>Developer <span>Dashboard</span></h1>
            <p>จัดการ API Keys และตรวจสอบการใช้งานระบบ Thai AI</p>
          </header>

          <div className="glass-card dashboard-grid">
            <div className="dashboard-content">
              <h3>Live API Usage</h3>
              <div className="stats-row">
                <div className="stat-card">
                  <span className="label-small">Requests</span>
                  <p className="stat-value">1,234</p>
                </div>
                <div className="stat-card">
                  <span className="label-small">Confidence Avg</span>
                  <p className="stat-value">98.2%</p>
                </div>
              </div>

              <div className="api-keys-section">
                <h3>Your API Keys</h3>
                <div className="key-row">
                  <code>thai_ai_live_xxxxxxxxxxxx</code>
                  <button className="btn btn-small btn-secondary">Manage</button>
                </div>
              </div>
            </div>

            <div className="upgrade-card glass-card">
              <Zap size={32} className="icon-purple" />
              <h3>Upgrade to Pro</h3>
              <p>฿0.10 / Document Extraction</p>
              <ul className="benefits">
                <li><Check size={14} /> Higher Priority Processing</li>
                <li><Check size={14} /> Document Storage (30 days)</li>
                <li><Check size={14} /> Dedicated Thai Support</li>
              </ul>
              <button 
                className="btn btn-primary btn-full"
                onClick={async () => {
                  const res = await fetch("http://localhost:8000/api/v1/billing/checkout?email=test@example.com", { method: "POST" });
                  const data = await res.json();
                  if (data.checkout_url) window.location.href = data.checkout_url;
                }}
              >
                Go Pro Now
              </button>
            </div>
          </div>
        </section>
      )}

      <style jsx>{`
        .label-small { font-size: 0.75rem; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.05em; }
        .select-glass { 
          background: rgba(255, 255, 255, 0.05); 
          border: 1px solid rgba(255, 255, 255, 0.1); 
          color: white; 
          border-radius: 8px; 
          padding: 4px 8px; 
          font-size: 0.85rem; 
          outline: none;
          cursor: pointer;
        }
        .select-glass option { background: #0f172a; color: white; }
        .icon-purple { color: #a855f7; margin-right: 10px; }
        .dashboard-grid { display: grid; grid-template-columns: 1fr 350px; gap: 2rem; margin-top: 2rem; }
        .stats-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin: 1.5rem 0; }
        .stat-card { background: rgba(255, 255, 255, 0.03); padding: 1.5rem; border-radius: 16px; border: 1px solid var(--glass-border); }
        .stat-value { font-size: 2rem; font-weight: 700; color: var(--primary); }
        .api-keys-section { margin-top: 2rem; }
        .key-row { display: flex; justify-content: space-between; align-items: center; background: #000; padding: 1rem; border-radius: 12px; margin-top: 1rem; border: 1px solid var(--glass-border); }
        .upgrade-card { display: flex; flex-direction: column; gap: 1.5rem; text-align: center; background: linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(168, 85, 247, 0.1) 100%); }
        .benefits { list-style: none; text-align: left; font-size: 0.9rem; color: #94a3b8; display: flex; flex-direction: column; gap: 0.5rem; }
        .btn-full { width: 100%; }
        .header-title { display: flex; align-items: center; }
        .flex-row { display: flex; align-items: center; gap: 8px; }
        .uploading { border-color: #6366f1; background: rgba(99, 102, 241, 0.05); }
        .animate-pulse { opacity: 0.6; }
      `}</style>
    </main>
  );
}
