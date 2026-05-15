import React, { useState } from 'react';
import { generateCoverLetter } from './services/gemini';
import toast, { Toaster } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Send, 
  Copy, 
  RefreshCw, 
  Sparkles, 
  User, 
  Briefcase, 
  Building2, 
  Wrench,
  FileText,
  CheckCircle2
} from 'lucide-react';

function App() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    company: '',
    skills: '',
    details: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.role || !formData.company) {
      toast.error("Please fill in the required fields (Name, Role, Company)");
      return;
    }

    setLoading(true);
    setResult('');
    setErrorMsg('');
    
    try {
      const letter = await generateCoverLetter(formData);
      setResult(letter);
      toast.success("Cover letter generated successfully!");
    } catch (err) {
      const message = err.message || "Something went wrong!";
      setErrorMsg(message);
      toast.error(message);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(result);
    toast.success("Copied to clipboard!", {
      icon: '📋',
    });
  };

  const resetForm = () => {
    setFormData({
      name: '',
      role: '',
      company: '',
      skills: '',
      details: ''
    });
    setResult('');
    toast.success("Form cleared");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-blue-500/30">
      <Toaster position="top-right" />
      
      {/* Animated Background Gradients */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full" />
        <div className="absolute top-[20%] -right-[10%] w-[30%] h-[30%] bg-purple-600/10 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 py-12 md:py-20">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-4">
            <Sparkles size={14} />
            <span>AI-Powered Career Tools</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-slate-400 mb-4">
            AI Cover Letter Generator
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Create professional, tailored cover letters in seconds using Google's Gemini AI.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Input Form */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 p-6 md:p-8 rounded-2xl shadow-xl"
          >
            <form onSubmit={handleGenerate} className="space-y-5">
              <div className="grid grid-cols-1 gap-5">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400 flex items-center gap-2">
                    <User size={16} /> Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-400 flex items-center gap-2">
                      <Briefcase size={16} /> Target Role *
                    </label>
                    <input
                      type="text"
                      name="role"
                      value={formData.role}
                      onChange={handleChange}
                      placeholder="Software Engineer"
                      className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-400 flex items-center gap-2">
                      <Building2 size={16} /> Company *
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Google"
                      className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400 flex items-center gap-2">
                    <Wrench size={16} /> Skills (comma separated)
                  </label>
                  <input
                    type="text"
                    name="skills"
                    value={formData.skills}
                    onChange={handleChange}
                    placeholder="React, Node.js, TypeScript..."
                    className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400 flex items-center gap-2">
                    <FileText size={16} /> Job Description / Details
                  </label>
                  <textarea
                    name="details"
                    value={formData.details}
                    onChange={handleChange}
                    placeholder="Paste the job description or any specific details you want to include..."
                    rows={4}
                    className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all resize-none"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 disabled:cursor-not-allowed text-white font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20"
                >
                  {loading ? (
                    <>
                      <RefreshCw size={18} className="animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      Generate Letter
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-4 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl border border-slate-700 transition-all"
                >
                  <RefreshCw size={18} />
                </button>
              </div>
            </form>
          </motion.div>

          {/* Result Display */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col h-full"
          >
            <AnimatePresence mode="wait">
              {errorMsg ? (
                <motion.div
                  key="error"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-red-500/10 border border-red-500/50 p-6 rounded-2xl mb-6 text-red-400"
                >
                  <h3 className="font-bold flex items-center gap-2 mb-2">
                    <Sparkles size={18} className="rotate-180" />
                    Oops! Something went wrong
                  </h3>
                  <p className="text-sm opacity-90 leading-relaxed">
                    {errorMsg}
                  </p>
                  {errorMsg.includes("API Key") && (
                    <div className="mt-4 p-4 bg-red-500/20 rounded-lg border border-red-500/30">
                      <p className="text-xs font-bold uppercase tracking-wider mb-2 text-red-300">Quick Fix Guide:</p>
                      <ul className="text-xs space-y-2 list-disc list-inside text-red-200/80">
                        <li>Open <code className="bg-black/40 px-1 rounded">.env</code> in your editor</li>
                        <li>Replace <code className="bg-black/40 px-1 rounded">your_api_key_here</code> with your real key</li>
                        <li>Get a key from <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noreferrer" className="underline hover:text-white">Google AI Studio</a></li>
                        <li><strong>Restart</strong> your dev server (npm run dev)</li>
                      </ul>
                    </div>
                  )}
                </motion.div>
              ) : result ? (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-slate-900/50 backdrop-blur-xl border border-blue-500/30 p-6 md:p-8 rounded-2xl shadow-2xl relative group h-full"
                >
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-blue-400 flex items-center gap-2">
                      <CheckCircle2 size={20} /> Your Cover Letter
                    </h2>
                    <button
                      onClick={copyToClipboard}
                      className="p-2 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 rounded-lg border border-blue-500/20 transition-all flex items-center gap-2 text-sm font-medium"
                    >
                      <Copy size={16} /> Copy
                    </button>
                  </div>
                  <div className="prose prose-invert max-w-none">
                    <p className="whitespace-pre-wrap leading-relaxed text-slate-300 text-sm md:text-base">
                      {result}
                    </p>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-slate-900/30 border border-slate-800 border-dashed p-12 rounded-2xl flex flex-col items-center justify-center text-center h-full min-h-[400px]"
                >
                  <div className="w-16 h-16 bg-slate-800/50 rounded-full flex items-center justify-center mb-4 text-slate-600">
                    <FileText size={32} />
                  </div>
                  <h3 className="text-slate-400 font-medium mb-2">No letter generated yet</h3>
                  <p className="text-slate-500 text-sm max-w-[200px]">
                    Fill out the form and click generate to see your magic here.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.footer 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-20 text-center text-slate-500 text-sm"
        >
          <p>© {new Date().getFullYear()} AI Cover Letter Generator. Built with React & Gemini AI.</p>
        </motion.footer>
      </div>
    </div>
  );
}

export default App;
