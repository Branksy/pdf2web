import { useEffect, useState } from 'react';
import { investorTypes, type InvestorTypeId } from '../../content/investors';
import { readInvestorType, writeInvestorType, subscribeInvestorType } from '../../lib/investorStore';

interface Props {
  variant?: 'full' | 'compact';
}

export default function RolePicker({ variant = 'full' }: Props) {
  const [selected, setSelected] = useState<InvestorTypeId | null>(null);

  useEffect(() => {
    const stored = readInvestorType();
    setSelected(stored);
    return subscribeInvestorType(setSelected);
  }, []);

  const current = investorTypes.find((t) => t.id === selected) ?? investorTypes[0];

  function onSelect(id: InvestorTypeId) {
    setSelected(id);
    writeInvestorType(id);
  }

  if (variant === 'compact') {
    if (selected === null) {
      return (
        <div className="role-picker role-picker--compact">
          <span className="role-picker__label">Reading as</span>
          <span className="role-picker__loading">…</span>
        </div>
      );
    }

    return (
      <div className="role-picker role-picker--compact">
        <label htmlFor="investor-type-compact" className="role-picker__label">
          Reading as
        </label>
        <select
          id="investor-type-compact"
          value={selected}
          onChange={(e) => onSelect(e.target.value as InvestorTypeId)}
          aria-label="Reading as investor type"
          title="Reading as"
        >
          {investorTypes.map((t) => (
            <option key={t.id} value={t.id}>
              {t.label}
            </option>
          ))}
        </select>
      </div>
    );
  }

  return (
    <section className="role-picker" aria-labelledby="role-picker-heading">
      <div className="role-picker__intro">
        <h2 id="role-picker-heading">Who are you reading as?</h2>
        <p>
          Responsibility under the UNGPs does not depend on leverage—but the form of an adequate
          response does. Pick a lens; step pages will highlight what your type does first.
        </p>
      </div>
      <div className="role-picker__grid" role="list">
        {investorTypes.map((t) => (
          <button
            key={t.id}
            type="button"
            role="listitem"
            className={`role-picker__option${selected === t.id ? ' is-selected' : ''}`}
            onClick={() => onSelect(t.id)}
            aria-pressed={selected === t.id}
          >
            <span className="role-picker__option-label">{t.label}</span>
            <span className="role-picker__option-meta">{t.operativeMoment}</span>
          </button>
        ))}
      </div>
      {selected && (
        <aside className="role-picker__card" aria-live="polite">
          <p className="phase-label">Your lens</p>
          <h3>{current.label}</h3>
          <p>
            <strong>Primary leverage:</strong> {current.primaryLeverage}
          </p>
          <p>
            <strong>Operative moment:</strong> {current.operativeMoment}
          </p>
          <p>
            <strong>In the LogiCore scenario:</strong> {current.scenarioActor}
          </p>
        </aside>
      )}
    </section>
  );
}
