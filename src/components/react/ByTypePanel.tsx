import { useEffect, useState } from 'react';
import { investorTypes, type InvestorTypeId } from '../../content/investors';
import type { StepByType } from '../../content/steps';
import { readInvestorType, subscribeInvestorType } from '../../lib/investorStore';

interface Props {
  byType: StepByType[];
}

export default function ByTypePanel({ byType }: Props) {
  const [selected, setSelected] = useState<InvestorTypeId | null>(null);

  useEffect(() => {
    setSelected(readInvestorType());
    return subscribeInvestorType(setSelected);
  }, []);

  const active = selected ?? 'asset-owner';
  const preferred = byType.find((b) => b.typeId === active);
  const rest = byType.filter((b) => b.typeId !== active);

  function labelFor(id: InvestorTypeId) {
    return investorTypes.find((t) => t.id === id)?.label ?? id;
  }

  return (
    <section className="by-type" aria-labelledby="by-type-heading">
      <h3 id="by-type-heading">What each investor type does</h3>
      {preferred && (
        <article className="by-type__featured">
          <p className="phase-label">Your lens · {labelFor(preferred.typeId)}</p>
          <p>{preferred.action}</p>
          {preferred.scenario && (
            <p className="by-type__scenario">
              <strong>LogiCore:</strong> {preferred.scenario}
            </p>
          )}
        </article>
      )}
      <details className="by-type__others">
        <summary>Show other investor types</summary>
        <ul>
          {rest.map((b) => (
            <li key={b.typeId}>
              <strong>{labelFor(b.typeId)}</strong>
              <p>{b.action}</p>
            </li>
          ))}
        </ul>
      </details>
    </section>
  );
}
