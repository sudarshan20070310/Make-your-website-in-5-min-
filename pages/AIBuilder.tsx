import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { generateAppPlan } from '../services/geminiService';
import { Cpu, Download, Loader2, Sparkles, AlertCircle } from 'lucide-react';
// Use a slightly hacky way to get syntax highlighting to work nicely with react-markdown without huge bundle
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism';

const AIBuilder: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError("Please describe your app idea first.");
      return;
    }
    
    setError('');
    setLoading(true);
    setResult('');

    try {
      const generatedPlan = await generateAppPlan(prompt);
      setResult(generatedPlan);
    } catch (err) {
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (!result) return;
    const blob = new Blob([result], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'buildcraft-plan.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-3 bg-blue-100 rounded-2xl mb-4 text-primary">
            <Cpu size={32} />
          </div>
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4">AI Application Builder</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Describe your dream website or application below. Our advanced AI will generate a comprehensive development plan, file structure, and starter code.
          </p>
        </div>

        {/* Input Section */}
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 mb-8 border border-slate-200">
          <label htmlFor="prompt" className="block text-sm font-medium text-slate-700 mb-2">
            Describe your project
          </label>
          <div className="relative">
            <textarea
              id="prompt"
              rows={5}
              className="block w-full rounded-xl border-slate-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm p-4 bg-slate-50 resize-y border outline-none transition-all"
              placeholder="e.g., A fitness tracking app using Flutter and Firebase where users can log workouts, view progress charts, and share achievements socially..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />
            <div className="absolute bottom-3 right-3 text-xs text-slate-400">
              Powered by Gemini 2.5
            </div>
          </div>
          
          {error && (
            <div className="mt-4 p-3 bg-red-50 text-red-700 rounded-lg flex items-center gap-2 text-sm">
              <AlertCircle size={16} />
              {error}
            </div>
          )}

          <div className="mt-6 flex justify-end">
            <button
              onClick={handleGenerate}
              disabled={loading}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold transition-all shadow-md ${
                loading
                  ? 'bg-slate-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-primary to-blue-600 hover:from-blue-600 hover:to-blue-700 hover:shadow-lg transform hover:-translate-y-0.5'
              }`}
            >
              {loading ? (
                <>
                  <Loader2 size={20} className="animate-spin" /> Generating Plan...
                </>
              ) : (
                <>
                  <Sparkles size={20} /> Generate Blueprint
                </>
              )}
            </button>
          </div>
        </div>

        {/* Output Section */}
        {result && (
          <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden animate-fade-in-up">
            <div className="bg-slate-900 px-6 py-4 flex items-center justify-between border-b border-slate-800">
              <h3 className="text-white font-semibold flex items-center gap-2">
                <Cpu size={18} className="text-green-400" /> Generated Plan
              </h3>
              <button
                onClick={handleDownload}
                className="flex items-center gap-2 px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg text-sm transition-colors"
              >
                <Download size={16} /> Download .md
              </button>
            </div>
            
            <div className="p-8 prose prose-slate max-w-none prose-pre:bg-slate-900 prose-pre:rounded-xl">
              <ReactMarkdown
                components={{
                  code({node, inline, className, children, ...props}: any) {
                    const match = /language-(\w+)/.exec(className || '')
                    return !inline && match ? (
                      <SyntaxHighlighter
                        children={String(children).replace(/\n$/, '')}
                        style={atomDark}
                        language={match[1]}
                        PreTag="div"
                        {...props}
                      />
                    ) : (
                      <code className={className} {...props}>
                        {children}
                      </code>
                    )
                  }
                }}
              >
                {result}
              </ReactMarkdown>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIBuilder;
