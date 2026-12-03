import { threeQuestions } from '../../content/principles';

export default function Compass() {
  return (
    <aside className="compass" aria-labelledby="compass-heading">
      <p className="phase-label" id="compass-heading">
        Three questions
      </p>
      <ol className="compass__list">
        {threeQuestions.map((q) => (
          <li key={q}>{q}</li>
        ))}
      </ol>
    </aside>
  );
}
