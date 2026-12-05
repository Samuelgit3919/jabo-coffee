import { Cup, Steam } from './Art.jsx';
import FloatingBeans from './FloatingBeans.jsx';

export default function PageHeader({ title, children }) {
  return (
    <section className="page-head">
      <FloatingBeans />
      <div className="wrap">
        <svg className="head-cup" viewBox="-60 -92 120 136" aria-hidden="true">
          <Steam x={0} y={-30} />
          <Cup />
        </svg>
        <h1>{title}</h1>
        {children}
      </div>
    </section>
  );
}
