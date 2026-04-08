import React from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface GeometrySVGProps {
  step: number;
  theta: number;
}

export const GeometrySVG: React.FC<GeometrySVGProps> = ({ step, theta }) => {
  // Base coordinates
  const A = { x: 200, y: 70 };
  const C = { x: 200, y: 250 };
  const B = { x: 20, y: 250 };

  // Dynamic coordinates based on theta
  const r = 60; // Scale factor for AN = 1
  const N = {
    x: A.x + r * Math.cos(theta),
    y: A.y + r * Math.sin(theta)
  };
  const M = {
    x: N.x - r * Math.sin(theta),
    y: N.y + r * Math.cos(theta)
  };

  // Midpoints
  const D = { x: (C.x + M.x) / 2, y: (C.y + M.y) / 2 };
  const E = { x: (B.x + C.x) / 2, y: (B.y + C.y) / 2 };
  const F = { x: (M.x + N.x) / 2, y: (M.y + N.y) / 2 };

  // Calculate H (Projection of F onto ED extended)
  const ed_dx = D.x - E.x;
  const ed_dy = D.y - E.y;
  const ed_len = Math.hypot(ed_dx, ed_dy);
  const u_x = ed_dx / ed_len;
  const u_y = ed_dy / ed_len;
  const ef_dx = F.x - E.x;
  const ef_dy = F.y - E.y;
  const t = ef_dx * u_x + ef_dy * u_y;
  const H = { x: E.x + t * u_x, y: E.y + t * u_y };

  // Helper to render lines
  const renderLine = (p1: {x: number, y: number}, p2: {x: number, y: number}, className: string, key: string, animated = false, dashed = false) => {
    const dashProps = dashed ? { strokeDasharray: "4 4" } : {};
    if (animated) {
      return (
        <motion.line
          key={key}
          x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y}
          className={className}
          {...dashProps}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        />
      );
    }
    return <line key={key} x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} className={className} {...dashProps} />;
  };

  // Helper to render polygons
  const renderPolygon = (points: {x: number, y: number}[], className: string, key: string) => {
    const pointsStr = points.map(p => `${p.x},${p.y}`).join(' ');
    return (
      <motion.polygon
        key={key}
        points={pointsStr}
        className={className}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
      />
    );
  };

  return (
    <div className="w-full h-full flex items-start pt-8 justify-center relative">
      <svg viewBox="0 0 350 350" className="w-full max-w-[400px] h-auto overflow-visible">
        {/* Base Triangles (Always visible) */}
        <polygon points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`} className="fill-transparent stroke-slate-800 stroke-2" />
        <polygon points={`${A.x},${A.y} ${M.x},${M.y} ${N.x},${N.y}`} className="fill-transparent stroke-slate-800 stroke-2" />
        
        {/* Base Lines */}
        <line x1={C.x} y1={C.y} x2={M.x} y2={M.y} className="stroke-slate-400 stroke-1" />
        
        {/* Step 1 & beyond: Midlines and Aux lines */}
        <AnimatePresence>
          {step >= 1 && (
            <>
              {renderLine(B, M, "stroke-slate-300 stroke-1", "bm", true, true)}
              {renderLine(C, N, "stroke-slate-300 stroke-1", "cn", true, true)}
              {renderLine(D, E, "stroke-red-500 stroke-2", "de", true)}
              {renderLine(D, F, "stroke-red-500 stroke-2", "df", true)}
            </>
          )}
        </AnimatePresence>

        {/* Step 2: Highlight similar triangles */}
        <AnimatePresence>
          {step === 2 && (
            <>
              {renderPolygon([A, B, M], "fill-blue-500/10 stroke-blue-500 stroke-2", "abm")}
              {renderPolygon([A, C, N], "fill-emerald-500/10 stroke-emerald-500 stroke-2", "acn")}
            </>
          )}
        </AnimatePresence>

        {/* Step 3 & 4: Highlight DEF */}
        <AnimatePresence>
          {(step === 3 || step === 4) && (
            <>
              {renderPolygon([D, E, F], "fill-amber-500/20 stroke-amber-500 stroke-2", "def")}
            </>
          )}
        </AnimatePresence>

        {/* Step 4 (Index 4): Altitude FH and extended DH */}
        <AnimatePresence>
          {step >= 4 && (
            <>
              {renderLine(D, H, "stroke-red-400 stroke-1", "dh", true, true)}
              {renderLine(F, H, "stroke-red-400 stroke-1", "fh", true, true)}
              {/* Right angle symbol at H */}
              <motion.path
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                d={`M ${H.x + (F.x-H.x)/Math.hypot(F.x-H.x, F.y-H.y)*8} ${H.y + (F.y-H.y)/Math.hypot(F.x-H.x, F.y-H.y)*8} L ${H.x + (F.x-H.x)/Math.hypot(F.x-H.x, F.y-H.y)*8 + (D.x-H.x)/Math.hypot(D.x-H.x, D.y-H.y)*8} ${H.y + (F.y-H.y)/Math.hypot(F.x-H.x, F.y-H.y)*8 + (D.y-H.y)/Math.hypot(D.x-H.x, D.y-H.y)*8} L ${H.x + (D.x-H.x)/Math.hypot(D.x-H.x, D.y-H.y)*8} ${H.y + (D.y-H.y)/Math.hypot(D.x-H.x, D.y-H.y)*8}`}
                className="stroke-red-400 stroke-1 fill-transparent"
              />
            </>
          )}
        </AnimatePresence>

        {/* EF Line (Always visible, but highlighted later) */}
        <line 
          x1={E.x} y1={E.y} x2={F.x} y2={F.y} 
          className={step >= 3 ? "stroke-amber-600 stroke-[3px]" : "stroke-slate-800 stroke-2"} 
        />

        {/* Points */}
        {[
          { p: A, label: 'A', pos: 'top' },
          { p: B, label: 'B', pos: 'bottom-left' },
          { p: C, label: 'C', pos: 'bottom-right' },
          { p: M, label: 'M', pos: 'left' },
          { p: N, label: 'N', pos: 'right' },
          { p: D, label: 'D', pos: 'right' },
          { p: E, label: 'E', pos: 'bottom' },
          { p: F, label: 'F', pos: 'top-left' },
          ...(step >= 4 ? [{ p: H, label: 'H', pos: 'bottom-right' }] : [])
        ].map((pt, i) => (
          <g key={i}>
            <circle cx={pt.p.x} cy={pt.p.y} r="3" className="fill-slate-800" />
            <text 
              x={pt.p.x + (pt.pos.includes('right') ? 8 : pt.pos.includes('left') ? -18 : 0)} 
              y={pt.p.y + (pt.pos.includes('bottom') ? 18 : pt.pos.includes('top') ? -8 : 4)}
              className="font-serif italic text-sm fill-slate-700 select-none"
              textAnchor={pt.pos === 'top' || pt.pos === 'bottom' ? 'middle' : 'start'}
            >
              {pt.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
};
