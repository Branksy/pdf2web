import { useState } from 'react';
import { pathways } from '../../content/principles';
import { withBase } from '../../lib/paths';

export default function PathwayMap() {
  const [active, setActive] = useState(pathways[0]?.id ?? '');
  const current = pathways.find((p) => p.id === active) ?? pathways[0];

  return (
    <div className="pathway-map">
      <div className="pathway-map__tabs" role="tablist" aria-label="Pathways to harm">
        {pathways.map((p) => (
          <button
            key={p.id}
            type="button"
            role="tab"
            aria-selected={active === p.id}
            className={`pathway-map__tab${active === p.id ? ' is-active' : ''}`}
            onClick={() => setActive(p.id)}
          >
            {p.title}
          </button>
        ))}
      </div>
      {current && (
        <div className="pathway-map__panel" role="tabpanel">
          <h3>{current.title}</h3>
          <p>{current.summary}</p>
          <a className="btn btn--ghost" href={withBase(current.href)}>
            Explore in Step 3 deep dive
          </a>
        </div>
      )}
    </div>
  );
}
