import { useMemo, useState } from 'react';
import { searchIndex } from '../../content/glossary';
import { steps } from '../../content/steps';
import { principles } from '../../content/principles';
import { withBase } from '../../lib/paths';

const items = [
  ...searchIndex.map((item) => ({ ...item, href: withBase(item.href) })),
  ...steps.map((s) => ({
    type: 'step' as const,
    title: `Step ${s.n}: ${s.title}`,
    href: withBase(`/process/step/${s.n}`),
    blurb: s.why.slice(0, 120) + '…',
  })),
  ...principles.map((p) => ({
    type: 'principle' as const,
    title: p.title,
    href: withBase(`/read-first#principle-${p.id}`),
    blurb: p.summary,
  })),
];

export default function SiteSearch() {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    return items
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) || item.blurb.toLowerCase().includes(q),
      )
      .slice(0, 8);
  }, [query]);

  return (
    <div className="site-search">
      <label htmlFor="site-search-input" className="sr-only">
        Search the guide
      </label>
      <input
        id="site-search-input"
        type="search"
        placeholder="Search…"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => {
          window.setTimeout(() => setOpen(false), 150);
        }}
        autoComplete="off"
      />
      {open && results.length > 0 && (
        <ul className="site-search__results" role="listbox">
          {results.map((r) => (
            <li key={r.href + r.title}>
              <a href={r.href} role="option">
                <span className="site-search__type">{r.type}</span>
                <span className="site-search__title">{r.title}</span>
                <span className="site-search__blurb">{r.blurb}</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
