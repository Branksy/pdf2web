import { phases, steps } from '../../content/steps';
import { withBase } from '../../lib/paths';

interface Props {
  current?: number;
}

export default function Stepper({ current }: Props) {
  return (
    <nav className="stepper" aria-label="Nine-step HHRDD process">
      <div className="stepper__summary">
        <span className="stepper__summary-label">Nine-step HHRDD process</span>
        <strong>Step {current ?? 'overview'}{current ? ' of 9' : ''}</strong>
      </div>
      <div className="stepper__mobile">
        <label htmlFor="step-jump">
          Go to a step
        </label>
        <select
          id="step-jump"
          value={current ?? ''}
          onChange={(e) => {
            const n = e.target.value;
            if (n) window.location.href = withBase(`/process/step/${n}`);
            else window.location.href = withBase('/process');
          }}
        >
          <option value="">Process overview</option>
          {steps.map((s) => (
            <option key={s.n} value={s.n}>
              Step {s.n}: {s.shortTitle}
            </option>
          ))}
        </select>
      </div>
      <div className="stepper__desktop">
        {phases.map((phase) => (
          <div key={phase.id} className="stepper__phase">
            <p className="stepper__phase-label">{phase.label}</p>
            <ol className="stepper__list">
              {phase.steps.map((n) => {
                const step = steps.find((s) => s.n === n)!;
                const active = current === n;
                return (
                  <li key={n}>
                    <a
                      href={withBase(`/process/step/${n}`)}
                      className={`stepper__link${active ? ' is-active' : ''}`}
                      aria-current={active ? 'step' : undefined}
                    >
                      <span className="stepper__num">{n}</span>
                      <span className="stepper__title">{step.shortTitle}</span>
                    </a>
                  </li>
                );
              })}
            </ol>
          </div>
        ))}
      </div>
    </nav>
  );
}
