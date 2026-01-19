import { CheckCircle, XCircle, AlertTriangle, Info, Shield } from 'lucide-react';

export default function ResultDisplay({ analysis }) {
  if (!analysis) {
    return (
      <div className="glass-panel p-8 text-center">
        <Shield className="w-16 h-16 mx-auto mb-4 text-cyber-cyan/30" />
        <p className="text-cyber-cyan/50">No analysis performed yet. Enter content above to begin threat analysis.</p>
      </div>
    );
  }

  const { trustScore, riskLevel, threats, riskScore } = analysis;

  const getRiskIcon = () => {
    switch (riskLevel) {
      case 'CRITICAL':
      case 'HIGH':
        return <XCircle className="w-8 h-8 text-cyber-danger" />;
      case 'SUSPICIOUS':
        return <AlertTriangle className="w-8 h-8 text-cyber-warning" />;
      case 'LOW':
        return <Info className="w-8 h-8 text-cyber-cyan" />;
      default:
        return <CheckCircle className="w-8 h-8 text-cyber-accent" />;
    }
  };

  const getRiskColor = () => {
    switch (riskLevel) {
      case 'CRITICAL':
        return 'neon-text-danger';
      case 'HIGH':
        return 'text-red-400';
      case 'SUSPICIOUS':
        return 'neon-text-warning';
      case 'LOW':
        return 'text-cyber-cyan';
      default:
        return 'neon-text-safe';
    }
  };

  const getRiskBarClass = () => {
    switch (riskLevel) {
      case 'CRITICAL':
        return 'risk-critical';
      case 'HIGH':
        return 'risk-high';
      case 'SUSPICIOUS':
        return 'risk-suspicious';
      case 'LOW':
        return 'risk-low';
      default:
        return 'risk-safe';
    }
  };

  const getVerdict = () => {
    if (riskLevel === 'SAFE' || riskLevel === 'LOW') {
      return { text: 'VALID', color: 'text-cyber-accent' };
    } else {
      return { text: 'FAKE / SUSPICIOUS', color: 'text-cyber-danger' };
    }
  };

  const verdict = getVerdict();

  // Calculate circumference for circular progress
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (trustScore / 100) * circumference;

  return (
    <div className="glass-panel p-6 animate-slide-in">
      <div className="panel-header">
        <div className="panel-title">
          <Shield className="w-6 h-6" />
          <span>Threat Analysis Result</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Trust Score Circle */}
        <div className="flex flex-col items-center justify-center">
          <div className="circular-progress mb-4">
            <svg width="128" height="128" className="transform -rotate-90">
              <circle
                cx="64"
                cy="64"
                r={radius}
                stroke="rgba(0, 255, 255, 0.1)"
                strokeWidth="8"
                fill="none"
              />
              <circle
                cx="64"
                cy="64"
                r={radius}
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                className={`circular-progress-circle ${getRiskColor()}`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className={`text-3xl font-bold ${getRiskColor()}`}>
                  {trustScore}
                </div>
                <div className="text-xs text-cyber-cyan/60 mt-1">Trust Score</div>
              </div>
            </div>
          </div>
        </div>

        {/* Risk Level & Verdict */}
        <div className="flex flex-col justify-center">
          <div className="mb-4">
            <div className="flex items-center gap-3 mb-2">
              {getRiskIcon()}
              <div>
                <div className="text-sm text-cyber-cyan/60 mb-1">Risk Level</div>
                <div className={`text-2xl font-bold ${getRiskColor()}`}>
                  {riskLevel}
                </div>
              </div>
            </div>
          </div>

          <div className="mb-4">
            <div className="text-sm text-cyber-cyan/60 mb-2">Verdict</div>
            <div className={`text-xl font-bold ${verdict.color} ${verdict.text.includes('FAKE') ? 'neon-text-danger' : 'neon-text-safe'}`}>
              {verdict.text}
            </div>
          </div>

          <div className="risk-bar mt-2">
            <div
              className={`risk-bar-fill ${getRiskBarClass()}`}
              style={{ width: `${riskScore}%` }}
            />
          </div>
          <div className="text-xs text-cyber-cyan/50 mt-1">
            Risk Score: {riskScore}%
          </div>
        </div>
      </div>

      {/* Threat Tags */}
      {threats && threats.length > 0 && (
        <div className="mb-6">
          <div className="text-sm font-semibold text-cyber-cyan/80 mb-3">Threat Categories Detected:</div>
          <div className="flex flex-wrap gap-2">
            {threats.map((threat, index) => {
              let tagClass = 'threat-tag';
              if (threat === 'Phishing') tagClass = 'threat-tag-phishing';
              else if (threat === 'Scam') tagClass = 'threat-tag-scam';
              else if (threat === 'Malware') tagClass = 'threat-tag-malware';
              else if (threat === 'Brand Impersonation') tagClass = 'threat-tag-impersonation';

              return (
                <span key={index} className={tagClass}>
                  {threat}
                </span>
              );
            })}
          </div>
        </div>
      )}

      {(!threats || threats.length === 0) && (
        <div className="mb-6">
          <div className="threat-tag bg-green-500/20 text-green-400 border-green-500/40">
            No Specific Threats Detected
          </div>
        </div>
      )}
    </div>
  );
}
