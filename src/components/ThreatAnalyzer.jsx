import { useState } from 'react';
import { Shield, Globe, Mail, MessageSquare, FileText, Send } from 'lucide-react';

export default function ThreatAnalyzer({ onAnalyze }) {
  const [activeTab, setActiveTab] = useState('url');
  const [inputs, setInputs] = useState({
    url: '',
    email: '',
    sms: '',
    text: ''
  });

  const tabs = [
    { id: 'url', label: 'URL Analysis', icon: Globe },
    { id: 'email', label: 'Email Content', icon: Mail },
    { id: 'sms', label: 'SMS / Message', icon: MessageSquare },
    { id: 'text', label: 'General Text', icon: FileText }
  ];

  const handleInputChange = (type, value) => {
    setInputs(prev => ({ ...prev, [type]: value }));
  };

  const handleAnalyze = () => {
    const input = inputs[activeTab].trim();
    if (input) {
      onAnalyze(input, activeTab);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      handleAnalyze();
    }
  };

  return (
    <div className="glass-panel p-6">
      <div className="panel-header">
        <div className="panel-title">
          <Shield className="w-6 h-6" />
          <span>Multi-Input Threat Analyzer</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-4 border-b border-cyber-cyan/20 pb-3">
        {tabs.map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 flex items-center gap-2 ${
                activeTab === tab.id
                  ? 'bg-cyber-cyan/20 text-cyber-cyan border border-cyber-cyan/40 neon-text'
                  : 'text-cyber-cyan/60 hover:text-cyber-cyan hover:bg-cyber-cyan/10'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Input Area */}
      <div className="mb-4">
        {activeTab === 'url' && (
          <input
            type="text"
            className="cyber-input"
            placeholder="Enter URL to analyze (e.g., https://example.com)"
            value={inputs.url}
            onChange={(e) => handleInputChange('url', e.target.value)}
            onKeyPress={handleKeyPress}
          />
        )}

        {activeTab === 'email' && (
          <textarea
            className="cyber-textarea"
            placeholder="Paste email content here (subject, body, headers)..."
            value={inputs.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            onKeyPress={handleKeyPress}
          />
        )}

        {activeTab === 'sms' && (
          <textarea
            className="cyber-textarea"
            placeholder="Enter SMS or message content to analyze..."
            value={inputs.sms}
            onChange={(e) => handleInputChange('sms', e.target.value)}
            onKeyPress={handleKeyPress}
          />
        )}

        {activeTab === 'text' && (
          <textarea
            className="cyber-textarea"
            placeholder="Enter any text content for threat analysis..."
            value={inputs.text}
            onChange={(e) => handleInputChange('text', e.target.value)}
            onKeyPress={handleKeyPress}
          />
        )}
      </div>

      {/* Analyze Button */}
      <button
        onClick={handleAnalyze}
        disabled={!inputs[activeTab].trim()}
        className="cyber-button-primary w-full flex items-center justify-center gap-2"
      >
        <Send className="w-4 h-4" />
        <span>Analyze Threat</span>
        <span className="text-xs opacity-70">(Ctrl+Enter)</span>
      </button>
    </div>
  );
}
