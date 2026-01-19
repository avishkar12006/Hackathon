import { useState, useCallback } from 'react';
import { Shield, Lock, Zap } from 'lucide-react';
import ThreatAnalyzer from './components/ThreatAnalyzer';
import DocumentScanner from './components/DocumentScanner';
import PwnedChecker from './components/PwnedChecker';
import CyberAttackMap from './components/CyberAttackMap';
import ResultDisplay from './components/ResultDisplay';
import AIExplanation from './components/AIExplanation';
import Timeline from './components/Timeline';
import NewsFeed from './components/NewsFeed';
import { analyzeThreat, generateAIExplanation } from './utils/riskEngine';

function App() {
  const [currentAnalysis, setCurrentAnalysis] = useState(null);
  const [history, setHistory] = useState([]);

  const handleAnalyze = useCallback((input, inputType) => {
    // Perform deterministic threat analysis
    const analysis = analyzeThreat(input, inputType);
    
    // Generate AI-style explanation
    // For documents, use file name as input for explanation
    const inputForExplanation = inputType === 'document' && input?.name 
      ? input.name 
      : (typeof input === 'object' ? JSON.stringify(input) : input);
    const explanation = generateAIExplanation(analysis, inputForExplanation, inputType);
    
    // Create analysis result with explanation
    const result = {
      ...analysis,
      explanation,
      input: inputType === 'document' && input?.name ? input.name : input,
      inputType
    };

    setCurrentAnalysis(result);

    // Add to history
    const historyItem = {
      id: Date.now(),
      timestamp: Date.now(),
      input: inputType === 'document' && input?.name ? input.name : input,
      inputType,
      analysis
    };

    setHistory(prev => [historyItem, ...prev].slice(0, 50)); // Keep last 50
  }, []);

  const handleReplay = useCallback((historyItem) => {
    // Generate explanation for replayed item
    const explanation = generateAIExplanation(
      historyItem.analysis,
      historyItem.input,
      historyItem.inputType
    );

    const result = {
      ...historyItem.analysis,
      explanation,
      input: historyItem.input,
      inputType: historyItem.inputType
    };

    setCurrentAnalysis(result);
  }, []);

  const handleClearHistory = useCallback(() => {
    if (window.confirm('Clear all analysis history?')) {
      setHistory([]);
    }
  }, []);

  return (
    <div className="min-h-screen bg-cyber-darker relative overflow-hidden">
      {/* Grid Overlay */}
      <div className="grid-overlay fixed inset-0 pointer-events-none opacity-50"></div>

      {/* Header */}
      <header className="relative z-10 border-b border-cyber-cyan/20 bg-cyber-dark/80 backdrop-blur-xl">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                <Shield className="w-10 h-10 text-cyber-cyan neon-text" />
                <div className="absolute inset-0 blur-xl opacity-50">
                  <Shield className="w-10 h-10 text-cyber-cyan" />
                </div>
              </div>
              <div>
                <h1 className="text-2xl font-bold neon-text">
                  TRUST.AI
                </h1>
                <p className="text-xs text-cyber-cyan/60 font-medium">
                  Government-Grade Cyber Threat Intelligence Platform
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-4 py-2 bg-cyber-cyan/10 border border-cyber-cyan/30 rounded-lg">
                <Lock className="w-4 h-4 text-cyber-cyan" />
                <span className="text-sm font-semibold text-cyber-cyan">CERT Mode</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-cyber-accent/10 border border-cyber-accent/30 rounded-lg">
                <Zap className="w-4 h-4 text-cyber-accent" />
                <span className="text-sm font-semibold text-cyber-accent">Live Analysis</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 container mx-auto px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Left Column - Threat Analyzer */}
          <div className="lg:col-span-2 space-y-6">
            {/* Threat Analyzer Panel */}
            <ThreatAnalyzer onAnalyze={handleAnalyze} />

            {/* Document Scanner Panel */}
            <DocumentScanner onAnalyze={handleAnalyze} />

            {/* Cyber Attack World Map */}
            <div style={{ minHeight: '500px' }}>
              <CyberAttackMap />
            </div>

            {/* Result Display Panel */}
            <ResultDisplay analysis={currentAnalysis} />

            {/* AI Explanation Panel */}
            <AIExplanation explanation={currentAnalysis?.explanation} />
          </div>

          {/* Right Column - Timeline & News */}
          <div className="space-y-6">
            {/* Email Breach Checker Panel */}
            <PwnedChecker />

            {/* Timeline Panel */}
            <div style={{ minHeight: '400px' }}>
              <Timeline 
                history={history} 
                onReplay={handleReplay}
                onClear={handleClearHistory}
              />
            </div>

            {/* News Feed Panel */}
            <div style={{ minHeight: '500px' }}>
              <NewsFeed />
            </div>
          </div>
        </div>

        {/* Footer Stats */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="glass-panel p-4 text-center">
            <div className="text-2xl font-bold text-cyber-cyan mb-1">
              {history.length}
            </div>
            <div className="text-xs text-cyber-cyan/60">Analyses Performed</div>
          </div>
          <div className="glass-panel p-4 text-center">
            <div className="text-2xl font-bold text-cyber-accent mb-1">
              {history.filter(h => h.analysis.riskLevel === 'CRITICAL' || h.analysis.riskLevel === 'HIGH').length}
            </div>
            <div className="text-xs text-cyber-cyan/60">Threats Detected</div>
          </div>
          <div className="glass-panel p-4 text-center">
            <div className="text-2xl font-bold text-cyber-warning mb-1">
              {history.filter(h => h.analysis.threats && h.analysis.threats.length > 0).length}
            </div>
            <div className="text-xs text-cyber-cyan/60">Suspicious Items</div>
          </div>
          <div className="glass-panel p-4 text-center">
            <div className="text-2xl font-bold text-cyber-teal mb-1">
              {history.length > 0 
                ? Math.round(history.reduce((sum, h) => sum + h.analysis.trustScore, 0) / history.length)
                : '0'}
            </div>
            <div className="text-xs text-cyber-cyan/60">Avg Trust Score</div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-cyber-cyan/20 bg-cyber-dark/80 backdrop-blur-xl mt-12">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between text-sm text-cyber-cyan/60">
            <div>
              <span className="font-semibold text-cyber-cyan/80">TRUST.AI v2.1</span>
              <span className="mx-2">•</span>
              <span>Deterministic Threat Intelligence Engine</span>
            </div>
            <div className="flex items-center gap-4">
              <span>System Status: <span className="text-cyber-accent font-semibold">OPERATIONAL</span></span>
              <span>•</span>
              <span>Last Update: {new Date().toLocaleTimeString()}</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
