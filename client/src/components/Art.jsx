export function Jebena() {
  return (
    <g>
      <path d="M26-38C70-52 76 8 38 14" fill="none" stroke="#512314" strokeWidth="11" strokeLinecap="round" />
      <path d="M-34-14L-74-58l14-9 40 34Z" fill="#6b2f19" />
      <path d="M-12-102h24l-3 66h-18Z" fill="#6b2f19" />
      <path d="M-17-102q17-8 34 0l-6-12q-2-10-11-10t-11 10Z" fill="#512314" />
      <circle r="46" cy="8" fill="#6b2f19" />
      <path d="M-46 8C-46 70 46 70 46 8Z" fill="#f4e4bd" stroke="#512314" strokeWidth="2.5" />
      <rect x="-46" y="2" width="92" height="17" fill="#fbf1d6" stroke="#512314" strokeWidth="2.5" />
      {[-34, -17, 0, 17, 34].map((x) => <path key={x} d={`M${x} 15l-6-7q1-5 6-1q5-4 6 1Z`} fill="#5f6e2c" />)}
      <ellipse cy="55" rx="26" ry="5" fill="#512314" />
      <path d="M-30-20q8-14 22-16" fill="none" stroke="#d9a98a" strokeWidth="6" strokeLinecap="round" />
    </g>
  );
}

export function Cup() {
  return (
    <g>
      <ellipse cy="34" rx="46" ry="8" fill="#5f6e2c" />
      <path d="M-30-22h60q-3 52-30 54q-27-2-30-54Z" fill="#fffdf6" stroke="#512314" strokeWidth="3" />
      <path d="M-27-4h54" stroke="#8a9455" strokeWidth="6" strokeDasharray="7 4" />
      <ellipse cy="-22" rx="30" ry="6" fill="#3a170b" stroke="#512314" strokeWidth="3" />
    </g>
  );
}

export const Bean = ({ x = 0, y = 0, r = 0, s = 1, className }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g className={className}>
      <ellipse rx="9" ry="12" />
      <path d="M0-10q-6 6 0 10t0 10" fill="none" stroke="#f1d9ae" strokeWidth="1.8" />
    </g>
  </g>
);

export const Leaf = ({ x, y, r, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M0 0Q28-30 76 0Q28 30 0 0Z" fill="#8a9455" />
    <path d="M4 0h58" stroke="#e9e6c6" strokeWidth="2" />
  </g>
);

export const Steam = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`} fill="none" stroke="#a89484" strokeWidth="5" strokeLinecap="round">
    {[-22, 0, 22].map((dx, i) => <path key={dx} className="steam" style={{ animationDelay: `${i * 0.45}s` }} d={`M${dx} 0q-12-16 0-30t0-30`} />)}
  </g>
);
