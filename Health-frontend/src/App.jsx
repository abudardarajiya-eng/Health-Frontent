import { useState } from "react";
import FileUpload from "./components/FileUpload";
import DrugInput from "./components/DrugInput";
import ResultsDisplay from "./components/ResultsDisplay";
import { analyzeVCF } from "./services/api";
// Optional: Import an icon library like lucide-react for that medical feel
import { Activity, Beaker, ShieldCheck } from "lucide-react";

export default function App() {
  const [file, setFile] = useState(null);
  const [drugs, setDrugs] = useState("");
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!file || !drugs) return;
    setLoading(true);
    try {
      const data = await analyzeVCF(file, drugs);
      setResults(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-blue-100">
      {/* Top Navigation / Header */}
      <nav className="border-b border-slate-200 bg-white/80 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-1.5 rounded-lg">
              <ShieldCheck className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-semibold tracking-tight text-slate-800">
              Pharma<span className="text-blue-600">Vise</span>
            </span>
          </div>
          <div className="text-xs font-medium uppercase tracking-widest text-slate-400">
            RIFT 2026 • Precision Medicine
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Input Section */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Patient Analysis</h2>
              <p className="text-slate-500 text-sm leading-relaxed">
                Upload a genomic VCF file (v4.2) and specify medications to evaluate potential adverse drug reactions.
              </p>
            </div>

            <div className="space-y-6 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <div className="space-y-4">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">1. Genomic Data</label>
                <FileUpload setFile={setFile} selectedFile={file} />
              </div>

              <div className="space-y-4">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">2. Medication Selection</label>
                <DrugInput drugs={drugs} setDrugs={setDrugs} />
              </div>

              <button
                disabled={!file || !drugs || loading}
                onClick={handleSubmit}
                className={`w-full py-4 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center gap-2
                  ${loading 
                    ? "bg-slate-100 text-slate-400 cursor-not-allowed" 
                    : "bg-slate-900 text-white hover:bg-blue-600 shadow-lg shadow-blue-900/10 active:scale-[0.98]"
                  }`}
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-slate-300 border-t-white rounded-full animate-spin" />
                    Processing Genome...
                  </>
                ) : (
                  "Run Risk Assessment"
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Results Section */}
          <div className="lg:col-span-7">
            {results ? (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <ResultsDisplay results={results} />
              </div>
            ) : (
              <div className="h-full min-h-[400px] border-2 border-dashed border-slate-200 rounded-3xl flex flex-col items-center justify-center p-12 text-center bg-white/50">
                <div className="bg-slate-100 p-4 rounded-full mb-4">
                  <Beaker className="w-8 h-8 text-slate-400" />
                </div>
                <h3 className="text-lg font-medium text-slate-800">No Analysis Pending</h3>
                <p className="text-slate-500 text-sm max-w-xs mx-auto mt-2">
                  Complete the clinical inputs on the left to generate the Pharmacogenomic Risk Profile.
                </p>
              </div>
            )}
          </div>
          
        </div>
      </main>
    </div>
  );
}
