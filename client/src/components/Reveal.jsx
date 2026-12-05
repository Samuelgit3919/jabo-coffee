import { useEffect, useRef, useState } from 'react';

// Adds the "in" class the first time the element scrolls into view.
export default function Reveal({ as: Tag = 'div', className = '', fx = 'up', delay = 0, children }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(() => typeof IntersectionObserver === 'undefined');
  useEffect(() => {
    if (seen) return undefined;
    const watcher = new IntersectionObserver(([entry]) => entry.isIntersecting && setSeen(true), { rootMargin: '0px 0px -24px 0px' });
    watcher.observe(ref.current);
    return () => watcher.disconnect();
  }, [seen]);
  return (
    <Tag ref={ref} className={`reveal fx-${fx} ${seen ? 'in' : ''} ${className}`} style={{ '--delay': `${delay}ms` }}>
      {children}
    </Tag>
  );
}
