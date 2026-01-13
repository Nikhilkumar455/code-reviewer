import React, { useState } from 'react';
import { FileCode, Sparkles, Loader2, AlertCircle } from 'lucide-react';

export default function CodeReviewer() {
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [explanation, setExplanation] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const analyzeCode = async () => {
    if (!code.trim()) {
      setError('Please enter some code to review');
      return;
    }

    setLoading(true);
    setError('');
    setExplanation('');

    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          messages: [
            {
              role: 'user',
              content: `You are a friendly code reviewer. Analyze this ${language} code and explain it in simple, easy-to-understand language. Break down what the code does, explain key concepts, and mention any potential improvements or issues.

Code:
\`\`\`${language}
${code}
\`\`\`

Provide your explanation in a clear, beginner-friendly way.`
            }
          ]
        })
      });

      const data = await response.json();
      
      if (data.content && data.content[0] && data.content[0].text) {
        setExplanation(data.content[0].text);
      } else {
        setError('Unable to analyze the code. Please try again.');
      }
    } catch (err) {
      setError('An error occurred while analyzing the code. Please try again.');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = e.target.selectionStart;
      const end = e.target.selectionEnd;
      const newValue = code.substring(0, start) + '  ' + code.substring(end);
      setCode(newValue);
      setTimeout(() => {
        e.target.selectionStart = e.target.selectionEnd = start + 2;
      }, 0);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <FileCode className="w-12 h-12 text-purple-400" />
            <h1 className="text-4xl font-bold text-white">AI Code Reviewer</h1>
          </div>
          <p className="text-purple-200 text-lg">
            Paste your code and get an easy-to-understand explanation
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="mb-4">
              <label className="block text-white font-semibold mb-2">
                Programming Language
              </label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full px-4 py-3 bg-white/10 border border-white/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="javascript" className="bg-slate-800">JavaScript</option>
                <option value="python" className="bg-slate-800">Python</option>
                <option value="java" className="bg-slate-800">Java</option>
                <option value="cpp" className="bg-slate-800">C++</option>
              </select>
            </div>

            <div className="mb-4">
              <label className="block text-white font-semibold mb-2">
                Your Code
              </label>
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={`Paste your ${language} code here...`}
                className="w-full h-96 px-4 py-3 bg-slate-900/50 border border-white/30 rounded-lg text-white font-mono text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
              />
            </div>

            <button
              onClick={analyzeCode}
              disabled={loading}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Review Code
                </>
              )}
            </button>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-yellow-400" />
              Code Explanation
            </h2>

            {error && (
              <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-4 mb-4 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                <p className="text-red-200">{error}</p>
              </div>
            )}

            {loading && (
              <div className="flex items-center justify-center h-96">
                <div className="text-center">
                  <Loader2 className="w-12 h-12 text-purple-400 animate-spin mx-auto mb-4" />
                  <p className="text-purple-200">Analyzing your code...</p>
                </div>
              </div>
            )}

            {!loading && !explanation && !error && (
              <div className="flex items-center justify-center h-96">
                <div className="text-center text-purple-300">
                  <FileCode className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p className="text-lg">Your code explanation will appear here</p>
                </div>
              </div>
            )}

            {explanation && (
              <div className="bg-slate-900/50 rounded-lg p-6 h-96 overflow-y-auto">
                <div className="text-white whitespace-pre-wrap leading-relaxed">
                  {explanation}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-8 bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
          <h3 className="text-white font-semibold mb-3">Supported Languages:</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {['JavaScript', 'Python', 'Java', 'C++'].map((lang) => (
              <div key={lang} className="bg-white/10 rounded-lg px-4 py-2 text-center text-purple-200">
                {lang}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}