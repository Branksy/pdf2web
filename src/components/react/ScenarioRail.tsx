import { useEffect, useState } from 'react';
import type { Step } from '../../content/steps';
import { investorTypes, type InvestorTypeId } from '../../content/investors';
import { readInvestorType, subscribeInvestorType } from '../../lib/investorStore';

interface Props {
  step: Pick<Step, 'n' | 'title' | 'scenarioIntro' | 'scenarioRows'>;
}

export default function ScenarioRail({ step }: Props) {
  const [selected, setSelected] = useState<InvestorTypeId | null>(null);

  useEffect(() => {
    setSelected(readInvestorType());
    return subscribeInvestorType(setSelected);
  }, []);

  const active = selected ?? 'asset-owner';
  const highlighted = step.scenarioRows.filter((r) => r.typeId === active);
  const others = step.scenarioRows.filter((r) => r.typeId !== active);
  const typeLabel = investorTypes.find((t) => t.id === active)?.label;

  return (
    <aside className="scenario-rail" aria-labelledby="scenario-heading">
      <p className="scenario-rail__step">LogiCore scenario · Step {step.n}</p>
      <h2 id="scenario-heading">Apply the step to the case</h2>
      <p className="scenario-rail__intro">{step.scenarioIntro}</p>
      {highlighted.length > 0 && (
        <div className="scenario-rail__highlight">
          <h3>Your lens: {typeLabel}</h3>
          {highlighted.map((r) => (
            <p key={r.actor}>
              <strong>{r.actor}:</strong> {r.finding}
            </p>
          ))}
        </div>
      )}
      <details>
        <summary>Full consortium this step</summary>
        <ul>
          {[...highlighted, ...others].map((r) => (
            <li key={r.actor}>
              <strong>{r.actor}:</strong> {r.finding}
            </li>
          ))}
        </ul>
      </details>
    </aside>
  );
}
