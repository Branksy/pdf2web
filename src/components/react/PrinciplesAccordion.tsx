import { useState } from 'react';
import { principles } from '../../content/principles';

export default function PrinciplesAccordion() {
  const [openId, setOpenId] = useState<string | null>(principles[0]?.id ?? null);

  return (
    <div className="principles">
      {principles.map((p) => {
        const open = openId === p.id;
        return (
          <div key={p.id} className="principles__item" id={`principle-${p.id}`}>
            <button
              type="button"
              className="principles__trigger"
              aria-expanded={open}
              onClick={() => setOpenId(open ? null : p.id)}
            >
              <span>{p.title}</span>
              <span aria-hidden="true">{open ? '−' : '+'}</span>
            </button>
            <p className="principles__summary">{p.summary}</p>
            {open && <p className="principles__detail">{p.detail}</p>}
          </div>
        );
      })}
    </div>
  );
}
