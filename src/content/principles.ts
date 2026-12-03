export interface Principle {
  id: string;
  title: string;
  summary: string;
  detail: string;
}

export const principles: Principle[] = [
  {
    id: 'act',
    title: 'If in doubt, act',
    summary: 'The real risk is not acting. Escalate on credible reason to believe—not certainty.',
    detail:
      'Harm is often irreversible, so bias toward action rather than further deliberation. Most harmful investment outcomes linked to conflict-affected exposure were visible in advance: the failure was institutional, not analytical.',
  },
  {
    id: 'simplify',
    title: 'Don’t overcomplicate it',
    summary: 'Run HHRDD inside existing workflows. Add explicit attention to severity, involvement and leverage.',
    detail:
      'Failure occurs when HHRDD is treated as ESG disclosure—a reporting and ratings exercise—rather than a decision framework.',
  },
  {
    id: 'contribution',
    title: 'Test contribution before “linked”',
    summary: 'Defaulting to direct linkage understates what you owe—the most common analytical error.',
    detail:
      'Ask: Would the harm proceed without your capital? Do you accelerate or scale it? What changes if you withhold or withdraw? Re-test when you add capital or new evidence arrives. Being “directly linked” still entails responsibility.',
  },
  {
    id: 'window',
    title: 'Find your window',
    summary: 'Maximum leverage often sits at issuance, financial close, mandate acceptance or the vote.',
    detail:
      'What you do not secure at entry is harder to impose later. Do not treat an entry-stage classification as durable while the situation moves—reassess as context deteriorates.',
  },
  {
    id: 'pull',
    title: 'Assess leverage by what you can pull',
    summary: 'Leverage is the capacity to change an outcome, not the act of engaging.',
    detail:
      'Counting meetings and letters as mitigation confuses activity with influence. Open-ended dialogue with no milestones is engagement without escalation. If usable levers are short, build leverage or reduce exposure.',
  },
  {
    id: 'people',
    title: 'Focus on harm to people',
    summary: 'Concentrate scarce capacity where harm is most severe—not where headlines are loudest.',
    detail:
      'Optimizing for reputational risk instead of severity of harm inverts triage logic and points you at the wrong positions.',
  },
  {
    id: 'silence',
    title: 'Treat silence as a signal',
    summary: 'In high-risk contexts, clean disclosures raise scrutiny rather than lowering it.',
    detail:
      'Company information is where analysis starts; independent sources are where it is decided. Do not outsource judgement to ratings that lag by months and do not test IHL or conflict-economy exposure.',
  },
  {
    id: 'involvement',
    title: 'Involvement, not control',
    summary: 'Minority ownership does not eliminate responsibility where you are involved in severe harm.',
    detail:
      'Responsibility is engaged by involvement regardless of position size.',
  },
  {
    id: 'exit',
    title: 'Plan the exit before you need it',
    summary: 'There is no neutral way out. Leaving ends leverage and can transfer harm to a less engaged owner.',
    detail:
      'If you caused or contributed, remediation must come before or alongside departure. Disengagement does not necessarily end responsibilities—including remediation.',
  },
];

export const threeQuestions = [
  'Are we exposed to adverse human rights and conflict impacts?',
  'What leverage do we have to prevent, mitigate or remediate those impacts?',
  'Given that leverage, is continued investment defensible?',
];

export const pathways = [
  {
    id: 'security',
    title: 'Security-related abuses',
    summary:
      'State or private security with impunity elevates risks of excessive force, detention, torture and intimidation.',
    href: '/process/step/3',
  },
  {
    id: 'displacement',
    title: 'Forced displacement & coercive land acquisition',
    summary:
      'Infrastructure, extractives and agribusiness in weak-tenure settings often displace communities—including Indigenous Peoples.',
    href: '/process/step/3',
  },
  {
    id: 'occupied',
    title: 'Contested or occupied territories',
    summary:
      'Activity can entrench unlawful control, benefit occupying powers, and deprive local populations of resources under IHL.',
    href: '/process/step/3',
  },
  {
    id: 'surveillance',
    title: 'Technology, surveillance & repression',
    summary:
      'Dual-use tech, biometrics and interception tools can enable targeting, population control and suppression of dissent.',
    href: '/process/step/3',
  },
  {
    id: 'conflict-economy',
    title: 'Financing abusive entities & conflict economies',
    summary:
      'Bonds, lending, JVs and revenue-sharing can strengthen abusive states, armed groups or conflict economies.',
    href: '/process/step/3',
  },
];
