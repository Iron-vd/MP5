import React from 'react';
import { motion } from 'motion/react';

interface BilanChartProps {
  noteEnergie: number;
  noteProgression: number;
  objectifsFixesCount: number;
  objectifsAccomplisCount: number;
}

export default function BilanChart({
  noteEnergie,
  noteProgression,
  objectifsFixesCount,
  objectifsAccomplisCount
}: BilanChartProps) {
  
  // Calculate percentage of accomplished objectives
  const percentAccomplis = objectifsFixesCount > 0 
    ? Math.round((objectifsAccomplisCount / objectifsFixesCount) * 100) 
    : 0;

  // Custom SVG line chart coordinates mapping (simulation of last 4 months)
  const scoreHistory = [
    { month: 'Fév', prog: 5, energ: 6 },
    { month: 'Mar', prog: 7, energ: 7 },
    { month: 'Avr', prog: 6, energ: 8 },
    { month: 'Mai', prog: noteProgression, energ: noteEnergie }
  ];

  // SVG dimensions
  const width = 450;
  const height = 150;
  const padding = 30;

  const pointsProg = scoreHistory.map((h, idx) => {
    const x = padding + (idx * (width - padding * 2)) / (scoreHistory.length - 1);
    const y = height - padding - (h.prog / 10) * (height - padding * 2);
    return { x, y };
  });

  const pointsEnerg = scoreHistory.map((h, idx) => {
    const x = padding + (idx * (width - padding * 2)) / (scoreHistory.length - 1);
    const y = height - padding - (h.energ / 10) * (height - padding * 2);
    return { x, y };
  });

  const progPathD = pointsProg.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const energPathD = pointsEnerg.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      
      {/* Circle metrics progress */}
      <div className="rounded-lg border border-[#F3EFE9] bg-white p-6 flex flex-col items-center justify-center text-center space-y-4">
        <h4 className="font-serif text-xs font-bold uppercase tracking-wider text-gray-400">
          Taux de Victoires Stratégiques
        </h4>
        
        {/* Animated Radial Circle Chart */}
        <div className="relative flex items-center justify-center h-28 w-28">
          <svg className="h-full w-full rotate-[-90deg]">
            <circle
              cx="56"
              cy="56"
              r="45"
              className="stroke-gray-100 fill-none"
              strokeWidth="6"
            />
            <motion.circle
              cx="56"
              cy="56"
              r="45"
              className="stroke-[#C9A84C] fill-none"
              strokeWidth="6"
              strokeDasharray={282}
              initial={{ strokeDashoffset: 282 }}
              animate={{ strokeDashoffset: 282 - (percentAccomplis / 100) * 282 }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
            />
          </svg>
          <div className="absolute flex flex-col items-center justify-center">
            <span className="font-serif text-2xl font-bold text-[#1B3A6B]">{percentAccomplis}%</span>
            <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">{objectifsAccomplisCount}/{objectifsFixesCount} accomplis</span>
          </div>
        </div>
        
        <p className="text-[11px] text-gray-500 font-light leading-relaxed max-w-[200px]">
          Ratio d'accomplissement des objectifs fixés pour ce mois de mai.
        </p>
      </div>

      {/* SVG Line curve chart */}
      <div className="lg:col-span-2 rounded-lg border border-[#F3EFE9] bg-white p-6 space-y-4 flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-[#FAF8F5] pb-2">
          <h4 className="font-serif text-xs font-bold uppercase tracking-wider text-gray-400">
            Évolution d'Énergie & de Progression
          </h4>
          <div className="flex items-center space-x-3 text-[10px] font-bold">
            <div className="flex items-center space-x-1">
              <span className="h-2 w-2 rounded-full bg-[#1B3A6B]"></span>
              <span className="text-[#1B3A6B]">Souveraineté (Prog.)</span>
            </div>
            <div className="flex items-center space-x-1">
              <span className="h-2 w-2 rounded-full bg-[#C9A84C]"></span>
              <span className="text-[#C9A84C]">Vitalité (Énergie)</span>
            </div>
          </div>
        </div>

        {/* Dynamic Canvas Container */}
        <div className="relative w-full h-36">
          <svg className="w-full h-full" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMinYMin meet">
            {/* Grid Helper Lines */}
            <line x1={padding} y1={padding} x2={width - padding} y2={padding} stroke="#f4f4f4" strokeWidth="1" />
            <line x1={padding} y1={height / 2} x2={width - padding} y2={height / 2} stroke="#f4f4f4" strokeWidth="1" />
            <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#f1eeea" strokeWidth="1" />

            {/* Line Path curves */}
            <motion.path
              d={progPathD}
              fill="none"
              stroke="#1B3A6B"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1 }}
            />
            <motion.path
              d={energPathD}
              fill="none"
              stroke="#C9A84C"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1 }}
            />

            {/* Render data dot markers */}
            {pointsProg.map((p, idx) => (
              <circle key={`p-${idx}`} cx={p.x} cy={p.y} r="4" className="fill-[#1B3A6B] stroke-white stroke-2 shadow-sm" />
            ))}
            {pointsEnerg.map((p, idx) => (
              <circle key={`e-${idx}`} cx={p.x} cy={p.y} r="4" className="fill-[#C9A84C] stroke-white stroke-2 shadow-sm" />
            ))}

            {/* Label texts */}
            {scoreHistory.map((h, idx) => {
              const x = padding + (idx * (width - padding * 2)) / (scoreHistory.length - 1);
              return (
                <text
                  key={`lbl-${idx}`}
                  x={x}
                  y={height - 8}
                  className="font-mono text-[9px] text-gray-400 origin-center text-center leading-none uppercase font-bold"
                  textAnchor="middle"
                >
                  {h.month}
                </text>
              );
            })}
          </svg>
        </div>

        <div className="grid grid-cols-2 gap-4 text-center border-t border-[#FAF8F5] pt-3 text-xs">
          <div>
            <span className="block text-[10px] uppercase text-gray-400 font-bold">Niveau d'Énergie Vital</span>
            <span className="font-serif text-lg font-bold text-[#C9A84C]">{noteEnergie}/10</span>
          </div>
          <div>
            <span className="block text-[10px] uppercase text-gray-400 font-bold">Autonomie Stratégique</span>
            <span className="font-serif text-lg font-bold text-[#1B3A6B]">{noteProgression}/10</span>
          </div>
        </div>

      </div>

    </div>
  );
}
