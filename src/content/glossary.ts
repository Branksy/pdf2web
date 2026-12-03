export interface GlossaryTerm {
  id: string;
  term: string;
  short: string;
  definition: string;
}

export const glossary: GlossaryTerm[] = [
  {
    id: 'ungps',
    term: 'UNGPs',
    short: 'UN Guiding Principles on Business and Human Rights',
    definition:
      'The global standard establishing that States must protect against human rights abuses by business, that businesses (including investors) should respect human rights, and that rightsholders must have access to effective remedy.',
  },
  {
    id: 'hhrdd',
    term: 'HHRDD',
    short: 'Heightened Human Rights Due Diligence',
    definition:
      'A structured process for conflict-affected contexts: understand the context, how business activity interacts with it, impacts on people, and act to prevent or mitigate harm. For investors it is a governance and escalation framework for capital decisions—not a reporting exercise.',
  },
  {
    id: 'ihl',
    term: 'IHL',
    short: 'International Humanitarian Law',
    definition:
      'The body of law governing armed conflict. In conflict-affected investing, deep-dive assessment should evaluate exposure to IHL violations and international crime risks, not only general ESG controversies.',
  },
  {
    id: 'leverage',
    term: 'Leverage',
    short: 'Ability to change an investee’s conduct',
    definition:
      'Under the UNGPs, leverage is the capacity to effect change in the behaviour of an investee or other relevant actors. It is not the same as involvement: involvement sets the category of responsibility; leverage sets what an adequate response looks like.',
  },
  {
    id: 'cause',
    term: 'Cause',
    short: 'Investor or company causes the harm',
    definition:
      'Rare for most investors. Typically requires a high degree of operational control—for example a controlling PE investor directing a portfolio company toward harmful action. Expectation: cease the activity and provide or cooperate in remedy.',
  },
  {
    id: 'contribute',
    term: 'Contribute',
    short: 'Capital or decisions enable or accelerate harm',
    definition:
      'More common than cause. Arises where capital or governance materially enables or scales harmful activity (primary capital raises, essential project finance, driving expansion without safeguards). Test with capital dependence, timing/structure, and counterfactual questions before defaulting to “linked.”',
  },
  {
    id: 'linked',
    term: 'Directly linked',
    short: 'Connected to harm through a business relationship',
    definition:
      'The most frequent category for diversified portfolio investors. Harm arises through the investee’s operations or relationships without the investor causing or materially contributing. Still creates a responsibility to use leverage to prevent or mitigate harm.',
  },
  {
    id: 'severity',
    term: 'Severity',
    short: 'Scale, scope and irremediability of harm to people',
    definition:
      'Triage and prioritization under HHRDD are driven by severity of harm to affected people—not financial materiality or headline risk. Optimizing for reputation instead of severity inverts the logic.',
  },
  {
    id: 'fiduciary',
    term: 'Fiduciary duty',
    short: 'Duty aligned with identifying severe human rights risk',
    definition:
      'Severe human rights and conflict-related impacts are leading indicators of value destruction. Neglecting to identify and escalate them is not a competing obligation with fiduciary duty—it is a failure of it.',
  },
];

export function getTerm(id: string) {
  return glossary.find((t) => t.id === id);
}

export const searchIndex = [
  ...glossary.map((g) => ({
    type: 'glossary' as const,
    title: g.term,
    href: `/glossary#${g.id}`,
    blurb: g.short,
  })),
  {
    type: 'page' as const,
    title: 'If you read only one thing',
    href: '/read-first',
    blurb: 'Why HHRDD, what it is not, where it applies, nine steps, who you are, principles.',
  },
  {
    type: 'page' as const,
    title: 'Introduction',
    href: '/introduction',
    blurb: 'Why this companion guide, audiences, key concepts, leverage, senior decision-makers.',
  },
  {
    type: 'page' as const,
    title: 'The HHRDD process framework',
    href: '/process',
    blurb: 'Triage, deep dive and decision; investor-type impacts; LogiCore scenario.',
  },
  {
    type: 'page' as const,
    title: 'Access to remedy',
    href: '/remedy',
    blurb: 'Grievance mechanisms as risk governance and five red flags for investors.',
  },
];
