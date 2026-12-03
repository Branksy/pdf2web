import { useState } from 'react';

const options = [
  {
    id: 'continue',
    title: 'Conditional continuation',
    when: 'Mitigation is credible and effective',
    action: 'Maintain exposure under defined monitoring conditions, review dates and reassessment triggers.',
  },
  {
    id: 'escalate',
    title: 'Escalate & intensify',
    when: 'Mitigation is unclear or delayed',
    action:
      'Condition exposure: stricter timelines, suspend expansion capital, require third-party verification. Engagement counts only with a written brief, milestones, review date and pre-set escalation trigger.',
  },
  {
    id: 'restructure',
    title: 'Restructure or suspend',
    when: 'Oversight failed or conditionality was insufficient',
    action:
      'Revise financing terms, suspend disbursements, restructure governance or security arrangements while remediation is pursued.',
  },
  {
    id: 'exit',
    title: 'Responsible exit',
    when: 'Mitigation ineffective or impact irremediable',
    action:
      'Conduct a brief exit-impact analysis. Where cause or contribution occurred, address remediation before or alongside departure. Document why continued investment is not defensible.',
  },
];

export default function DecisionKit() {
  const [active, setActive] = useState(options[0].id);
  const current = options.find((o) => o.id === active) ?? options[0];

  return (
    <section className="decision-kit" aria-labelledby="decision-kit-heading">
      <h3 id="decision-kit-heading">Decision kit</h3>
      <p>Four capital-allocation outcomes from Step 6. Select one to see when it applies.</p>
      <div className="decision-kit__options">
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            className={`decision-kit__option${active === o.id ? ' is-active' : ''}`}
            onClick={() => setActive(o.id)}
            aria-pressed={active === o.id}
          >
            {o.title}
          </button>
        ))}
      </div>
      <div className="decision-kit__panel">
        <p className="phase-label">When</p>
        <p>{current.when}</p>
        <p className="phase-label">What to do</p>
        <p>{current.action}</p>
      </div>
    </section>
  );
}
