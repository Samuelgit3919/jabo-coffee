import { Bean } from './Art.jsx';

const BEANS = [[6, 22, 30, 0], [15, 68, -45, 1.4], [27, 12, 80, 2.6], [73, 14, -20, 0.8], [85, 70, 55, 2], [94, 28, -70, 3.2]];

export default function FloatingBeans() {
  return BEANS.map(([left, top, turn, delay]) => (
    <svg key={left} className="float-bean" style={{ left: `${left}%`, top: `${top}%`, animationDelay: `-${delay}s` }} viewBox="-14 -14 28 28" aria-hidden="true">
      <Bean r={turn} />
    </svg>
  ));
}
