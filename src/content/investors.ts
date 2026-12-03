export type InvestorTypeId =
  | 'asset-owner'
  | 'active-manager'
  | 'passive-manager'
  | 'private-equity'
  | 'credit'
  | 'dfi'
  | 'investment-bank';

export interface InvestorType {
  id: InvestorTypeId;
  label: string;
  shortLabel: string;
  primaryLeverage: string;
  operativeMoment: string;
  constraint: string;
  mitigation: string;
  scenarioActor: string;
}

export const INVESTOR_STORAGE_KEY = 'hhrdd-investor-type';

export const investorTypes: InvestorType[] = [
  {
    id: 'asset-owner',
    label: 'Asset owner',
    shortLabel: 'Asset owner',
    primaryLeverage: 'Mandate design, manager selection, LP agreement terms',
    operativeMoment: 'Mandate design and GP selection',
    constraint:
      'Leverage is upstream and intermediated through managers; distant from operational detail.',
    mitigation:
      'Hard-wire HHRDD responsibilities, escalation triggers and verification into mandates before selection.',
    scenarioActor: 'Nightfall Pension Fund (NPF)',
  },
  {
    id: 'active-manager',
    label: 'Active manager',
    shortLabel: 'Active',
    primaryLeverage: 'Engagement, voting, coalition action, primary-market refusal, divestment',
    operativeMoment: 'Pre-investment (primary) and holding phase',
    constraint:
      'Position-size limits cap bilateral leverage; generic ESG scores miss pathway risks.',
    mitigation:
      'Wire named triggers into workflow; screen for the pathway, not the rating; escalate via voting and public explanation.',
    scenarioActor: 'EM Capital',
  },
  {
    id: 'passive-manager',
    label: 'Passive manager',
    shortLabel: 'Passive',
    primaryLeverage: 'Coalition stewardship, index-provider engagement, voting',
    operativeMoment: 'Pre-index inclusion and mandate design via the asset owner',
    constraint:
      'Exit unavailable without tracking error; almost entirely dependent on public and third-party data.',
    mitigation:
      'Shape the mandate upstream; treat coalitions and index providers as primary; publish the full voting record.',
    scenarioActor: 'InfraIndex',
  },
  {
    id: 'private-equity',
    label: 'Private equity',
    shortLabel: 'PE',
    primaryLeverage: 'Board control, governance rights, management appointment, exit sequencing',
    operativeMoment: 'Pre-investment and entry terms',
    constraint:
      'Management controls information flow; fund lifecycle pressure tightens towards exit.',
    mitigation:
      'Fix red lines and pre-investment HHRDD as gating conditions; secure independent information rights at entry.',
    scenarioActor: 'Meridian Partners',
  },
  {
    id: 'credit',
    label: 'Credit investor',
    shortLabel: 'Credit',
    primaryLeverage: 'Covenants, drawdown conditions, adverse-change clauses, refinancing refusal',
    operativeMoment: 'Financial close',
    constraint: 'Leverage is contractual and cannot be imposed after close.',
    mitigation:
      'Standardize HHRDD-linked covenants and conditions precedent in the term sheet before close.',
    scenarioActor: 'RegBank',
  },
  {
    id: 'dfi',
    label: 'Development finance institution',
    shortLabel: 'DFI',
    primaryLeverage:
      'Combined equity and debt, government engagement, technical assistance, exit signalling',
    operativeMoment: 'Pre-investment and financial close',
    constraint:
      'Development mission pressure towards continued engagement; exit carries signalling weight.',
    mitigation:
      'Close gaps in existing E&S frameworks for IHL and conflict-actor links; pre-agree harm thresholds that override the mission.',
    scenarioActor: 'DevelopCo',
  },
  {
    id: 'investment-bank',
    label: 'Investment bank',
    shortLabel: 'Bank',
    primaryLeverage: 'Mandate acceptance, underwriting conditionality, disclosure requirements',
    operativeMoment: 'Pre-issuance / pre-close only',
    constraint: 'Gatekeeper, not portfolio holder; leverage is gone once the deal closes.',
    mitigation:
      'Define which mandates require HHRDD; apply underwriting conditionality at mandate acceptance.',
    scenarioActor: 'Advisory / underwriting desk',
  },
];

export function getInvestor(id: InvestorTypeId | string | null | undefined) {
  return investorTypes.find((t) => t.id === id) ?? investorTypes[0];
}
