import { Brain, Sparkles } from 'lucide-react';

export default function AIExplanation({ explanation }) {
  if (!explanation) {
    return (
      <div className="ai-explanation">
        <div className="flex items-center gap-2 mb-3">
          <Brain className="w-5 h-5 text-cyber-teal" />
          <span className="text-lg font-semibold text-cyber-teal">AI Analysis Engine</span>
          <Sparkles className="w-4 h-4 text-cyber-teal/60 animate-pulse" />
        </div>
        <p className="text-cyber-cyan/50 italic">Awaiting analysis input...</p>
      </div>
    );
  }

  return (
    <div className="ai-explanation animate-fade-in">
      <div className="flex items-center gap-2 mb-4">
        <Brain className="w-5 h-5 text-cyber-teal neon-text" />
        <span className="text-lg font-semibold text-cyber-teal neon-text">AI Analysis Engine</span>
        <Sparkles className="w-4 h-4 text-cyber-teal/60 animate-pulse" />
      </div>
      
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-cyber-teal/50 to-cyber-cyan/30 rounded-full"></div>
        <div className="pl-4">
          <p className="ai-explanation-text">
            {explanation}
          </p>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-cyber-cyan/10 flex items-center gap-2 text-xs text-cyber-cyan/40">
        <span>• Model: TRUST.AI v2.1</span>
        <span>• Confidence: High</span>
        <span>• Analysis Type: Deterministic Pattern Recognition</span>
      </div>
    </div>
  );
}
