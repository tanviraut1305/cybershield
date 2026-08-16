import React, { useState } from 'react';
import { useSecurity } from '../../context/SecurityContext';
import { Globe, ShieldAlert, Navigation } from 'lucide-react';

export const GeoThreatMap: React.FC = () => {
  const { geoThreats } = useSecurity();
  const [selectedGeo, setSelectedGeo] = useState<typeof geoThreats[0]>(geoThreats[0]);

  // Convert lat/lng to approximate SVG x/y coordinates (Equirectangular projection)
  const getCoordinates = (lat: number, lng: number) => {
    const x = ((lng + 180) / 360) * 800;
    const y = ((90 - lat) / 180) * 400;
    return { x, y };
  };

  return (
    <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl relative overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2 pb-3 border-b border-slate-800">
        <div>
          <h3 className="text-sm font-extrabold text-white flex items-center gap-2">
            <Globe className="w-4 h-4 text-cyan-400" />
            <span>Geographic Threat Telemetry & Attack Vectors</span>
          </h3>
          <p className="text-xs text-slate-400">
            Real-time global attack origins, Tor node vectors, and target asset locations
          </p>
        </div>
        <div className="flex items-center space-x-2 text-xs font-mono">
          <span className="px-2 py-0.5 rounded bg-rose-950 text-rose-400 border border-rose-800 font-bold">
            {geoThreats.length} Active Attack Arcs
          </span>
        </div>
      </div>

      {/* SVG Map Container */}
      <div className="relative w-full aspect-[2/1] bg-slate-950 rounded-xl border border-slate-800/80 overflow-hidden shadow-inner flex items-center justify-center">
        {/* Decorative Grid Lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20 pointer-events-none" />

        <svg viewBox="0 0 800 400" className="w-full h-full">
          {/* World Map Outline SVG paths (simplified continent shapes) */}
          <g fill="#1e293b" stroke="#334155" strokeWidth="0.8" opacity="0.6">
            {/* North America */}
            <path d="M 120 70 L 220 60 L 250 120 L 220 180 L 150 170 L 100 120 Z" />
            {/* South America */}
            <path d="M 230 200 L 280 220 L 260 320 L 220 280 L 210 220 Z" />
            {/* Europe */}
            <path d="M 380 60 L 450 50 L 460 110 L 400 120 L 370 90 Z" />
            {/* Africa */}
            <path d="M 380 130 L 470 140 L 460 260 L 400 280 L 370 180 Z" />
            {/* Asia */}
            <path d="M 470 50 L 680 60 L 720 160 L 580 180 L 470 110 Z" />
            {/* Australia */}
            <path d="M 640 250 L 720 260 L 710 320 L 630 310 Z" />
          </g>

          {/* Render Attack Arcs and Points */}
          {geoThreats.map((gt) => {
            const src = getCoordinates(gt.sourceCoords[0], gt.sourceCoords[1]);
            const dst = getCoordinates(gt.targetCoords[0], gt.targetCoords[1]);

            // Arc midpoint control point for curved line
            const midX = (src.x + dst.x) / 2;
            const midY = (src.y + dst.y) / 2 - 50;

            const isSelected = selectedGeo?.id === gt.id;

            return (
              <g key={gt.id} onClick={() => setSelectedGeo(gt)} className="cursor-pointer group">
                {/* Curved Attack Arc */}
                <path
                  d={`M ${src.x} ${src.y} Q ${midX} ${midY} ${dst.x} ${dst.y}`}
                  fill="none"
                  stroke={isSelected ? '#ef4444' : '#f97316'}
                  strokeWidth={isSelected ? '2.5' : '1.5'}
                  strokeDasharray="6 4"
                  className="animate-pulse"
                  opacity={isSelected ? 1 : 0.7}
                />

                {/* Source IP Pulse Point */}
                <circle
                  cx={src.x}
                  cy={src.y}
                  r="6"
                  fill="#ef4444"
                  className="animate-ping opacity-75"
                />
                <circle
                  cx={src.x}
                  cy={src.y}
                  r="4"
                  fill="#ef4444"
                  stroke="#ffffff"
                  strokeWidth="1"
                />

                {/* Target Asset Point */}
                <circle
                  cx={dst.x}
                  cy={dst.y}
                  r="4"
                  fill="#06b6d4"
                  stroke="#ffffff"
                  strokeWidth="1"
                />

                {/* Label on Hover / Select */}
                {isSelected && (
                  <g transform={`translate(${src.x - 40}, ${src.y - 15})`}>
                    <rect x="0" y="0" width="110" height="22" rx="4" fill="#090d16" stroke="#ef4444" strokeWidth="1" />
                    <text x="5" y="14" fill="#ffffff" fontSize="9" fontFamily="monospace" fontWeight="bold">
                      {gt.ip} ({gt.attackType})
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Selected Geo Threat Detail Bar */}
      {selectedGeo && (
        <div className="mt-3 p-3 rounded-xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-2">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-rose-950/80 border border-rose-800 text-rose-400">
              <ShieldAlert className="w-4 h-4" />
            </div>
            <div>
              <div className="font-bold text-white flex items-center gap-2">
                <span>{selectedGeo.sourceCountry}</span>
                <Navigation className="w-3 h-3 text-amber-400" />
                <span className="text-cyan-400">{selectedGeo.targetLocation}</span>
              </div>
              <p className="text-[11px] text-slate-400 font-mono mt-0.5">
                IP: {selectedGeo.ip} • Vector: {selectedGeo.attackType} • Timestamp: {selectedGeo.timestamp}
              </p>
            </div>
          </div>
          <span className="text-[10px] font-mono uppercase px-2.5 py-1 rounded bg-rose-950 text-rose-400 border border-rose-800 font-bold self-start sm:self-auto">
            {selectedGeo.severity} Severity
          </span>
        </div>
      )}
    </div>
  );
};
