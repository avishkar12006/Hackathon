import { AlertCircle, TrendingUp, Shield, Activity } from 'lucide-react';

const mockNews = [
  {
    id: 1,
    title: 'CERT-2024-001: Phishing Campaign Targeting Banking Institutions',
    category: 'critical',
    time: '2 hours ago',
    description: 'Massive phishing campaign detected using brand impersonation tactics. Over 50,000 emails intercepted.'
  },
  {
    id: 2,
    title: 'New Malware Variant Spreads via SMS Links',
    category: 'warning',
    time: '5 hours ago',
    description: 'Crypto-stealing malware distributed through shortened URL services in SMS messages.'
  },
  {
    id: 3,
    title: 'Government Entity Email Spoofing Alert',
    category: 'warning',
    time: '8 hours ago',
    description: 'Sophisticated email spoofing attack mimics official government communications.'
  },
  {
    id: 4,
    title: 'Fake Tech Support Scam Increases 300%',
    category: 'info',
    time: '12 hours ago',
    description: 'Scammers using urgency language and fake security alerts to target victims.'
  },
  {
    id: 5,
    title: 'New TLD Abuse Detected (.xyz, .top domains)',
    category: 'info',
    time: '1 day ago',
    description: 'Increased malicious activity associated with newly registered risky TLD domains.'
  },
  {
    id: 6,
    title: 'Social Media Brand Impersonation Surge',
    category: 'warning',
    time: '1 day ago',
    description: 'Fake social media accounts impersonating major brands for phishing purposes.'
  }
];

export default function NewsFeed() {
  const getNewsIcon = (category) => {
    switch (category) {
      case 'critical':
        return <AlertCircle className="w-5 h-5 text-red-400" />;
      case 'warning':
        return <TrendingUp className="w-5 h-5 text-orange-400" />;
      default:
        return <Shield className="w-5 h-5 text-cyber-cyan" />;
    }
  };

  const getNewsClass = (category) => {
    switch (category) {
      case 'critical':
        return 'news-item-critical';
      case 'warning':
        return 'news-item-warning';
      default:
        return 'news-item-info';
    }
  };

  return (
    <div className="glass-panel p-6 h-full flex flex-col">
      <div className="panel-header">
        <div className="panel-title">
          <Activity className="w-6 h-6" />
          <span>Live Cyber Threat Feed</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="pulse-dot"></div>
          <span className="text-xs text-cyber-cyan/60">LIVE</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-3 mt-2">
        {mockNews.map((news) => (
          <div key={news.id} className={getNewsClass(news.category)}>
            <div className="flex items-start gap-3">
              <div className="mt-0.5">
                {getNewsIcon(news.category)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="text-sm font-semibold text-cyber-cyan/90">
                    {news.title}
                  </h4>
                </div>
                <p className="text-xs text-cyber-cyan/60 mb-2 leading-relaxed">
                  {news.description}
                </p>
                <div className="flex items-center gap-2 text-xs text-cyber-cyan/40">
                  <span>{news.time}</span>
                  <span>•</span>
                  <span className="uppercase">{news.category}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-cyber-cyan/10 text-xs text-cyber-cyan/40 text-center">
        <p>Updated: {new Date().toLocaleString()}</p>
        <p className="mt-1">Source: TRUST.AI Threat Intelligence Network</p>
      </div>
    </div>
  );
}
