import { useState, useEffect, useMemo } from 'react';
import { Globe, Activity, TrendingUp } from 'lucide-react';
import { countryPaths } from './WorldMapData.js';

// Attack locations by country (one per country for cleaner map)
const attackLocations = [
  { id: 1, lat: 39.8283, lon: -98.5795, country: 'United States', attacks: 1247, type: 'phishing' },
  { id: 2, lat: 51.5074, lon: -0.1278, country: 'United Kingdom', attacks: 1543, type: 'ddos' },
  { id: 3, lat: 46.2276, lon: 2.2137, country: 'France', attacks: 678, type: 'phishing' },
  { id: 4, lat: 51.1657, lon: 10.4515, country: 'Germany', attacks: 934, type: 'malware' },
  { id: 5, lat: 61.5240, lon: 105.3188, country: 'Russia', attacks: 1123, type: 'ddos' },
  { id: 6, lat: 36.2048, lon: 138.2529, country: 'Japan', attacks: 1876, type: 'phishing' },
  { id: 7, lat: 35.8617, lon: 104.1954, country: 'China', attacks: 2145, type: 'malware' },
  { id: 8, lat: 20.5937, lon: 78.9629, country: 'India', attacks: 1678, type: 'phishing' },
  { id: 9, lat: -25.2744, lon: 133.7751, country: 'Australia', attacks: 456, type: 'malware' },
  { id: 10, lat: -14.2350, lon: -51.9253, country: 'Brazil', attacks: 789, type: 'ddos' },
  { id: 11, lat: 26.8206, lon: 30.8025, country: 'Egypt', attacks: 567, type: 'phishing' },
  { id: 12, lat: -1.9403, lon: 29.8739, country: 'Rwanda', attacks: 345, type: 'malware' },
  { id: 13, lat: 23.4241, lon: 53.8478, country: 'UAE', attacks: 567, type: 'ddos' },
  { id: 14, lat: 40.4637, lon: -3.7492, country: 'Spain', attacks: 892, type: 'phishing' },
  { id: 15, lat: 41.8719, lon: 12.5674, country: 'Italy', attacks: 634, type: 'malware' },
];


export default function CyberAttackMap() {
  const [activeAttacks, setActiveAttacks] = useState([]);
  const [totalAttacks, setTotalAttacks] = useState(0);
  const [liveCount, setLiveCount] = useState(0);
  const [connections, setConnections] = useState([]);

  // Generate curved path between two points (like reference image)
  const createCurvedPath = (x1, y1, x2, y2) => {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const midX = (x1 + x2) / 2;
    const midY = (y1 + y2) / 2;
    // Create subtle arc
    const curveHeight = Math.abs(dx) * 0.15;
    const cpX = midX;
    const cpY = midY - curveHeight;
    return `M ${x1} ${y1} Q ${cpX} ${cpY} ${x2} ${y2}`;
  };

  useEffect(() => {
    // Initialize with all attacks
    const initialAttacks = attackLocations.map(loc => ({
      ...loc,
      id: `attack-${loc.id}`,
      intensity: Math.random() * 0.5 + 0.3,
    }));
    setActiveAttacks(initialAttacks);
    setTotalAttacks(attackLocations.reduce((sum, loc) => sum + loc.attacks, 0));

    // Generate connections between attacks (like reference - lines between countries)
    const generateConnections = () => {
      const newConnections = [];
      // Connect each country to 1-3 others (realistic attack patterns)
      initialAttacks.forEach((attack, idx) => {
        const numConnections = Math.floor(Math.random() * 2) + 1; // 1-2 connections
        const targets = initialAttacks
          .filter((a, i) => i !== idx && a.country !== attack.country)
          .sort(() => Math.random() - 0.5)
          .slice(0, numConnections);
        
        targets.forEach(target => {
          newConnections.push({
            id: `${attack.id}-${target.id}`,
            from: attack,
            to: target,
            type: attack.type,
          });
        });
      });
      setConnections(newConnections);
    };

    generateConnections();

    // Simulate live updates
    const attackInterval = setInterval(() => {
      setLiveCount(prev => {
        const change = Math.floor(Math.random() * 5) + 1;
        return (prev + change) % 5000;
      });
    }, 1500);

    return () => clearInterval(attackInterval);
  }, []);

  // Convert lat/lon to SVG coordinates (Equirectangular projection)
  const projectCoordinates = (lat, lon, width = 800, height = 400) => {
    const x = ((lon + 180) / 360) * width;
    const y = ((90 - lat) / 180) * height;
    return { x, y };
  };

  const getAttackColor = (type) => {
    switch (type) {
      case 'phishing':
        return '#ff3366'; // red
      case 'malware':
        return '#ffaa00'; // orange/yellow
      case 'ddos':
        return '#ff00ff'; // magenta/purple
      default:
        return '#00ffff'; // cyan
    }
  };

  // Memoize attack coordinates
  const attackCoords = useMemo(() => {
    return activeAttacks.reduce((acc, attack) => {
      acc[attack.id] = projectCoordinates(attack.lat, attack.lon);
      return acc;
    }, {});
  }, [activeAttacks]);

  return (
    <div className="glass-panel p-6 h-full flex flex-col">
      <div className="panel-header">
        <div className="panel-title">
          <Globe className="w-6 h-6" />
          <span>Live Cyber Threat Map</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="pulse-dot"></div>
          <span className="text-xs text-cyber-cyan/60">LIVE</span>
        </div>
      </div>

      <div className="flex items-center justify-between mb-4 pt-2">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-cyber-cyan" />
            <span className="text-sm font-semibold text-cyber-cyan">
              {liveCount.toLocaleString()} Active
            </span>
          </div>
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-cyber-warning" />
            <span className="text-sm text-cyber-warning">
              {totalAttacks.toLocaleString()} Total (24h)
            </span>
          </div>
        </div>
      </div>

      {/* World Map SVG */}
      <div className="flex-1 relative bg-cyber-dark/60 rounded-lg overflow-hidden border border-cyber-cyan/20 min-h-[450px]">
        <svg
          viewBox="0 0 800 400"
          className="w-full h-full"
          style={{ background: 'linear-gradient(135deg, rgba(5, 8, 17, 0.95) 0%, rgba(10, 14, 39, 0.9) 100%)' }}
        >
          <defs>
            {/* Subtle grid */}
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="rgba(0, 255, 255, 0.03)"
                strokeWidth="0.5"
              />
            </pattern>
            
            {/* Glow filter for small markers */}
            <filter id="markerGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="1" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          {/* Background */}
          <rect width="800" height="400" fill="url(#grid)" />

          {/* World map countries - Complete detailed borders */}
          <g className="countries-layer">
            {countryPaths.map((country) => (
              <path
                key={country.name}
                d={country.path}
                fill="rgba(0,255,255,0.08)"
                stroke="rgba(0,255,255,0.35)"
                strokeWidth="0.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="country-border"
                style={{
                  vectorEffect: 'non-scaling-stroke',
                }}
              />
            ))}
          </g>

          {/* Attack connection lines (curved) */}
          {connections.map((connection) => {
            const fromCoords = attackCoords[connection.from.id];
            const toCoords = attackCoords[connection.to.id];
            if (!fromCoords || !toCoords) return null;

            const color = getAttackColor(connection.type);
            const path = createCurvedPath(fromCoords.x, fromCoords.y, toCoords.x, toCoords.y);

            return (
              <path
                key={connection.id}
                d={path}
                fill="none"
                stroke={color}
                strokeWidth="1"
                opacity="0.4"
              >
                <animate
                  attributeName="opacity"
                  values="0.3;0.5;0.3"
                  dur="3s"
                  repeatCount="indefinite"
                />
              </path>
            );
          })}

          {/* Small attack markers (like reference image) */}
          {activeAttacks.map((attack) => {
            const coords = attackCoords[attack.id];
            if (!coords) return null;

            const { x, y } = coords;
            const color = getAttackColor(attack.type);

            return (
              <g key={attack.id}>
                {/* Small marker (2-3px like reference) */}
                <circle
                  cx={x}
                  cy={y}
                  r="2"
                  fill={color}
                  filter="url(#markerGlow)"
                  opacity="0.9"
                >
                  <animate
                    attributeName="r"
                    values="1.5;2.5;1.5"
                    dur="2s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0.7;1;0.7"
                    dur="2s"
                    repeatCount="indefinite"
                  />
                </circle>

                {/* Country name label (like reference) */}
                <text
                  x={x}
                  y={y - 8}
                  fill="rgba(255, 255, 255, 0.9)"
                  fontSize="9"
                  fontWeight="500"
                  textAnchor="middle"
                  className="pointer-events-none"
                  style={{ textShadow: '0 0 3px rgba(0, 0, 0, 0.8)' }}
                >
                  {attack.country}
                </text>
              </g>
            );
          })}

          {/* Legend */}
          <g transform="translate(20, 360)">
            <text x="0" y="0" fill="rgba(0, 255, 255, 0.8)" fontSize="10" fontWeight="bold">
              Attack Types:
            </text>
            {[
              { name: 'Phishing', color: '#ff3366' },
              { name: 'Malware', color: '#ffaa00' },
              { name: 'DDoS', color: '#ff00ff' }
            ].map((type, idx) => (
              <g key={type.name} transform={`translate(${idx * 80 + 85}, 0)`}>
                <circle cx="0" cy="0" r="3" fill={type.color} />
                <text x="7" y="3" fill="rgba(0, 255, 255, 0.7)" fontSize="9">
                  {type.name}
                </text>
              </g>
            ))}
          </g>
        </svg>
      </div>

      {/* Attack statistics */}
      <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
        <div className="glass-panel p-2 text-center">
          <div className="text-cyber-danger font-bold">{activeAttacks.filter(a => a.type === 'phishing').length}</div>
          <div className="text-cyber-cyan/60">Phishing</div>
        </div>
        <div className="glass-panel p-2 text-center">
          <div className="text-cyber-warning font-bold">{activeAttacks.filter(a => a.type === 'malware').length}</div>
          <div className="text-cyber-cyan/60">Malware</div>
        </div>
        <div className="glass-panel p-2 text-center">
          <div className="text-purple-400 font-bold">{activeAttacks.filter(a => a.type === 'ddos').length}</div>
          <div className="text-cyber-cyan/60">DDoS</div>
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-cyber-cyan/10 text-xs text-cyber-cyan/40 text-center">
        <p>Real-time global cyber threat visualization • Updated every 2 seconds</p>
      </div>
    </div>
  );
}
