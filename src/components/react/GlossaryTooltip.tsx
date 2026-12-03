import { useId, useState, type ReactNode } from 'react';
import { getTerm } from '../../content/glossary';
import { withBase } from '../../lib/paths';

interface Props {
  termId: string;
  children: ReactNode;
}

export default function GlossaryTooltip({ termId, children }: Props) {
  const term = getTerm(termId);
  const [open, setOpen] = useState(false);
  const panelId = useId();

  if (!term) return <>{children}</>;

  return (
    <span className="glossary-tip">
      <button
        type="button"
        className="glossary-tip__btn"
        aria-describedby={open ? panelId : undefined}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        onBlur={() => setOpen(false)}
      >
        {children}
      </button>
      {open && (
        <span className="glossary-tip__panel" id={panelId} role="tooltip">
          <strong>{term.term}</strong> — {term.short}.{' '}
          <a href={withBase(`/glossary#${term.id}`)}>Full definition</a>
        </span>
      )}
    </span>
  );
}
