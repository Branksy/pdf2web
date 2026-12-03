import { useMemo, useState } from 'react';

type Answer = 'yes' | 'no' | null;

export default function ContributionTest() {
  const [q1, setQ1] = useState<Answer>(null);
  const [q2, setQ2] = useState<Answer>(null);
  const [q3, setQ3] = useState<Answer>(null);

  const result = useMemo(() => {
    if (q1 === null || q2 === null || q3 === null) return null;
    // q1: would harm proceed WITHOUT capital? no → enabling → contribution lean
    // q2: accelerate/scale? yes → contribution
    // q3: what changes if withheld? material change → contribution
    const contributionSignals =
      (q1 === 'no' ? 1 : 0) + (q2 === 'yes' ? 1 : 0) + (q3 === 'yes' ? 1 : 0);
    if (contributionSignals >= 2) {
      return {
        label: 'Leans toward contribution',
        text: 'Your answers suggest capital may enable or accelerate the pathway. Document the rationale, avoid defaulting to “linked,” and calibrate response intensity accordingly. This tool is not legal advice.',
      };
    }
    if (contributionSignals === 0) {
      return {
        label: 'Leans toward direct linkage',
        text: 'Your answers suggest the activity may proceed similarly without this capital. Direct linkage still requires using leverage to prevent or mitigate harm. Re-test when you add capital or evidence changes.',
      };
    }
    return {
      label: 'Ambiguous — investigate further',
      text: 'Signals are mixed. Treat “maybe” as a prompt for deeper analysis before classification. Contribution risk is frequently underestimated.',
    };
  }, [q1, q2, q3]);

  function Question({
    id,
    label,
    value,
    onChange,
  }: {
    id: string;
    label: string;
    value: Answer;
    onChange: (v: Answer) => void;
  }) {
    return (
      <fieldset className="contrib__q">
        <legend>{label}</legend>
        <label>
          <input
            type="radio"
            name={id}
            checked={value === 'yes'}
            onChange={() => onChange('yes')}
          />{' '}
          Yes
        </label>
        <label>
          <input
            type="radio"
            name={id}
            checked={value === 'no'}
            onChange={() => onChange('no')}
          />{' '}
          No
        </label>
      </fieldset>
    );
  }

  return (
    <section className="contrib" aria-labelledby="contrib-heading">
      <h3 id="contrib-heading">Contribution test</h3>
      <p className="contrib__note">
        Apply this practical yes/no test before settling on “directly linked.” Educational only — not
        a determination of legal responsibility.
      </p>
      <Question
        id="c1"
        label="Would the harmful activity likely proceed without this investor’s capital?"
        value={q1}
        onChange={setQ1}
      />
      <Question
        id="c2"
        label="Does the investment accelerate, enable or scale the harmful activity?"
        value={q2}
        onChange={setQ2}
      />
      <Question
        id="c3"
        label="Would withholding or withdrawing capital materially change the harm pathway?"
        value={q3}
        onChange={setQ3}
      />
      {result && (
        <div className="contrib__result" aria-live="polite">
          <p className="contrib__result-label">{result.label}</p>
          <p>{result.text}</p>
        </div>
      )}
    </section>
  );
}
