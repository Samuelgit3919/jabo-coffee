import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

// Category buttons with a highlight that slides to the selected one.
export default function CategoryBar({ options, value, onChange }) {
  const row = useRef(null);
  const [pill, setPill] = useState(null);
  const labels = options.map((o) => o.label).join('|');

  const measure = useCallback(() => {
    const el = row.current?.querySelector('[aria-pressed="true"]');
    if (el) setPill({ width: el.offsetWidth, height: el.offsetHeight, transform: `translate(${el.offsetLeft}px, ${el.offsetTop}px)` });
  }, []);

  useLayoutEffect(() => {
    measure();
    const el = row.current.querySelector('[aria-pressed="true"]');
    if (el) row.current.scrollTo({ left: el.offsetLeft - (row.current.clientWidth - el.offsetWidth) / 2, behavior: 'smooth' });
  }, [value, labels, measure]);

  // Button sizes change when fonts finish loading or the screen rotates.
  useEffect(() => {
    const watcher = new ResizeObserver(measure);
    row.current.querySelectorAll('button').forEach((b) => watcher.observe(b));
    watcher.observe(row.current);
    return () => watcher.disconnect();
  }, [labels, measure]);

  return (
    <div className="chips">
      <div className="wrap chips-row" ref={row}>
        {pill && <span className="chip-pill" style={pill} aria-hidden="true" />}
        {options.map((o) => (
          <button key={o.id} type="button" aria-pressed={value === o.id} onClick={() => onChange(o.id)}>{o.label}</button>
        ))}
      </div>
    </div>
  );
}
