import { useState } from 'react';
import { withBase } from '../../lib/paths';

const triggers = [
  {
    id: 'conflict',
    label: 'Conflict escalation',
    loop: 'Return to Step 3 deep dive if severity increases; Step 6 if mitigation has failed.',
  },
  {
    id: 'sanctions',
    label: 'New sanctions or emergency regulations',
    loop: 'Rapid note → Step 2 triage to validate, then escalate pathways as needed.',
  },
  {
    id: 'allegations',
    label: 'Credible allegations or new incidents',
    loop: 'Credible allegation → Step 3 reassessment of impacts and involvement.',
  },
  {
    id: 'ownership',
    label: 'Ownership, refinancing or counterparty change',
    loop: 'Re-open leverage and involvement analysis (Steps 5–6); update monitoring ownership.',
  },
];

export default function TriggerBoard() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  function toggle(id: string) {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  const active = triggers.filter((t) => checked[t.id]);

  return (
    <section className="trigger-board" aria-labelledby="trigger-heading">
      <h3 id="trigger-heading">Trigger board</h3>
      <p>Check signals that fire for an elevated exposure. Monitoring without action is not HHRDD.</p>
      <ul className="trigger-board__list">
        {triggers.map((t) => (
          <li key={t.id}>
            <label>
              <input
                type="checkbox"
                checked={!!checked[t.id]}
                onChange={() => toggle(t.id)}
              />
              <span>{t.label}</span>
            </label>
          </li>
        ))}
      </ul>
      {active.length > 0 && (
        <div className="trigger-board__actions" aria-live="polite">
          <p className="phase-label">Suggested loops</p>
          <ul>
            {active.map((t) => (
              <li key={t.id}>
                <strong>{t.label}:</strong> {t.loop}{' '}
                <a href={withBase('/process/step/2')}>Triage</a> ·{' '}
                <a href={withBase('/process/step/3')}>Deep dive</a> ·{' '}
                <a href={withBase('/process/step/6')}>Act</a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
