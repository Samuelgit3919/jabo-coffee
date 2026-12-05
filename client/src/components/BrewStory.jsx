import { useEffect, useState } from 'react';
import { Bean, Cup, Jebena, Leaf, Steam } from './Art.jsx';
import { useSite } from './Layout.jsx';

const Flames = ({ y }) => (
  <g transform={`translate(200 ${y})`}>
    <path d="M-76 22h152l-14 24H-62Z" fill="#3a170b" />
    {[-46, -16, 14, 44].map((x, i) => (
      <path key={x} className="flame" style={{ animationDelay: `${i * 0.13}s` }} d={`M${x} 24q-22-22 2-50q0 18 12 24q12 14-1 26Z`} fill={i % 2 ? '#f2b441' : '#d8501f'} />
    ))}
  </g>
);

const SCENES = [
  // pick
  <g key="pick">
    <g className="sway">
      <path d="M40 112C130 92 230 140 356 104" fill="none" stroke="#6b4a24" strokeWidth="8" strokeLinecap="round" />
      <Leaf x={92} y={106} r={-128} /><Leaf x={130} y={111} r={70} s={0.9} /><Leaf x={222} y={118} r={-62} /><Leaf x={300} y={113} r={52} /><Leaf x={348} y={105} r={-28} s={0.8} />
      {[[112, 128], [168, 140], [188, 126], [262, 138], [280, 128]].map(([x, y]) => (
        <g key={x}><circle cx={x} cy={y} r="13" fill="#b42d1c" /><circle cx={x - 4} cy={y - 4} r="3.5" fill="#f08a6e" /></g>
      ))}
    </g>
    {[[150, 0], [214, 0.8], [250, 1.6]].map(([x, d]) => <circle key={x} className="drop" style={{ animationDelay: `${d}s` }} cx={x} cy="150" r="12" fill="#b42d1c" />)}
    <path d="M116 272h168l-24 68H140Z" fill="#c99a4e" />
    <path d="M122 290h156M130 308h140M136 326h128" stroke="#8a5f24" strokeWidth="4" strokeDasharray="14 7" />
    {[140, 166, 192, 218, 244, 262].map((x, i) => <circle key={x} cx={x} cy={268 - (i % 2) * 8} r="13" fill="#b42d1c" />)}
  </g>,
  // roast
  <g key="roast">
    <Flames y={292} />
    <g className="shake">
      <path d="M262 232l96-22" stroke="#512314" strokeWidth="12" strokeLinecap="round" />
      <path d="M86 226h188q-18 40-94 40t-94-40Z" fill="#4a423d" />
      <ellipse cx="180" cy="226" rx="94" ry="17" fill="#6a605a" />
      {[[122, 222, 70], [146, 229, -30], [166, 216, 20], [190, 228, 100], [212, 218, -60], [236, 226, 45], [180, 214, -80]].map(([x, y, r], i) => (
        <g key={i} className="hop" style={{ animationDelay: `${(i % 4) * 0.17}s` }}><Bean x={x} y={y} r={r} className="roasting" /></g>
      ))}
    </g>
    <Steam x={180} y={178} />
  </g>,
  // grind
  <g key="grind">
    <path d="M122 200h156q-4 62-46 80l10 46h-84l10-46q-42-18-46-80Z" fill="#8b5a2b" />
    <ellipse cx="200" cy="200" rx="78" ry="14" fill="#4a230f" stroke="#5c3517" strokeWidth="9" />
    <g className="pound">
      <rect x="190" y="62" width="20" height="170" rx="10" fill="#8f9095" />
      <rect x="187" y="206" width="26" height="30" rx="10" fill="#6f7076" />
    </g>
    <path d="M143 242q57 20 114 0M160 304h80" fill="none" stroke="#e8c98f" strokeWidth="5" strokeDasharray="9 7" />
    {[[158, 188], [172, 180], [228, 182], [244, 190], [186, 176], [214, 174]].map(([x, y], i) => <circle key={i} className="spark" style={{ animationDelay: `${i * 0.12}s` }} cx={x} cy={y} r="4.5" fill="#6b2f19" />)}
    {[[86, 322, 40], [110, 334, -20], [300, 328, 70], [322, 316, -50]].map(([x, y, r]) => <Bean key={x} x={x} y={y} r={r} className="dark-bean" />)}
  </g>,
  // brew
  <g key="brew">
    <Flames y={304} />
    <g transform="translate(205 232)"><g className="simmer"><Jebena /></g></g>
    <Steam x={136} y={152} />
  </g>,
  // pour
  <g key="pour">
    <g transform="translate(246 150)"><g className="tilt"><Jebena /></g></g>
    <path className="stream" d="M154 148Q142 190 148 270" fill="none" stroke="#512314" strokeWidth="7" strokeLinecap="round" />
    <g transform="translate(148 292) scale(1.15)"><Cup /></g>
    <Steam x={90} y={262} />
    <g transform="translate(270 310) scale(.8)"><Cup /></g>
  </g>,
];

const DURATION = 3200;

export default function BrewStory() {
  const { t } = useSite();
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    if (!playing) return undefined;
    const id = setTimeout(() => setStep((s) => (s + 1) % SCENES.length), DURATION);
    return () => clearTimeout(id);
  }, [step, playing]);

  return (
    <figure className={playing ? 'story' : 'story paused'} aria-label={t('story')}>
      <div className="stage">
        <svg viewBox="0 0 400 400" role="img" aria-label={t(`d${step + 1}`)}>
          <g key={step} className="scene">{SCENES[step]}</g>
        </svg>
        <button type="button" className="play" onClick={() => setPlaying(!playing)} aria-label={t(playing ? 'pause' : 'play')}>
          {playing ? '❚❚' : '▶'}
        </button>
      </div>
      <ol className="steps">
        {SCENES.map((_, i) => (
          <li key={i}>
            <button type="button" className={i === step ? 'on' : i < step ? 'done' : ''} aria-current={i === step ? 'step' : undefined}
              onClick={() => { setStep(i); setPlaying(false); }}>
              <i><b key={step} /></i>{t(`s${i + 1}`)}
            </button>
          </li>
        ))}
      </ol>
      <figcaption>{t(`d${step + 1}`)}</figcaption>
    </figure>
  );
}
