import { Clock, Play, Trash2 } from 'lucide-react';

export default function Timeline({ history, onReplay, onClear }) {
  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric'
    });
  };

  const getRiskColor = (riskLevel) => {
    switch (riskLevel) {
      case 'CRITICAL': return 'border-l-red-500';
      case 'HIGH': return 'border-l-orange-500';
      case 'SUSPICIOUS': return 'border-l-yellow-500';
      case 'LOW': return 'border-l-cyber-cyan';
      default: return 'border-l-cyber-accent';
    }
  };

  const getRiskTextColor = (riskLevel) => {
    switch (riskLevel) {
      case 'CRITICAL': return 'text-red-400';
      case 'HIGH': return 'text-orange-400';
      case 'SUSPICIOUS': return 'text-yellow-400';
      case 'LOW': return 'text-cyber-cyan';
      default: return 'text-cyber-accent';
    }
  };

  return (
    <div className="glass-panel p-6 h-full flex flex-col">
      <div className="panel-header">
        <div className="panel-title">
          <Clock className="w-6 h-6" />
          <span>Analysis Timeline</span>
        </div>
        {history.length > 0 && (
          <button
            onClick={onClear}
            className="p-2 text-cyber-cyan/60 hover:text-cyber-danger hover:bg-cyber-danger/10 rounded-lg transition-all"
            title="Clear History"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto space-y-3 mt-2">
        {history.length === 0 ? (
          <div className="text-center py-8 text-cyber-cyan/40">
            <Clock className="w-12 h-12 mx-auto mb-2 opacity-30" />
            <p>No analysis history</p>
            <p className="text-xs mt-1">Performed analyses will appear here</p>
          </div>
        ) : (
          history.map((item, index) => (
            <div
              key={item.id}
              className={`timeline-item border-l-4 ${getRiskColor(item.analysis.riskLevel)}`}
              onClick={() => onReplay(item)}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`font-semibold text-sm ${getRiskTextColor(item.analysis.riskLevel)}`}>
                      {item.analysis.riskLevel}
                    </span>
                    <span className="text-xs text-cyber-cyan/60">
                      {item.analysis.trustScore}% Trust
                    </span>
                  </div>
                  <div className="text-xs text-cyber-cyan/70 truncate mb-1">
                    {item.input.substring(0, 60)}{item.input.length > 60 ? '...' : ''}
                  </div>
                  <div className="flex items-center gap-3 text-xs text-cyber-cyan/50">
                    <span>{formatDate(item.timestamp)}</span>
                    <span>{formatTime(item.timestamp)}</span>
                    <span className="capitalize">{item.inputType}</span>
                  </div>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onReplay(item);
                  }}
                  className="ml-2 p-2 text-cyber-cyan/60 hover:text-cyber-cyan hover:bg-cyber-cyan/10 rounded-lg transition-all"
                  title="Replay Analysis"
                >
                  <Play className="w-4 h-4" />
                </button>
              </div>
              {item.analysis.threats && item.analysis.threats.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-2">
                  {item.analysis.threats.slice(0, 3).map((threat, idx) => (
                    <span key={idx} className="text-xs px-2 py-0.5 bg-cyber-cyan/10 text-cyber-cyan/70 rounded">
                      {threat}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
