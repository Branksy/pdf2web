import type { InvestorTypeId } from './investors';

export type PhaseId = 'policy-triage' | 'decision' | 'oversight';

export interface StepByType {
  typeId: InvestorTypeId;
  action: string;
  scenario?: string;
}

export interface Step {
  n: number;
  slug: string;
  title: string;
  shortTitle: string;
  phase: PhaseId;
  phaseLabel: string;
  why: string;
  whatToDo: string[];
  whatToAvoid: string[];
  insight?: string;
  decisionImplication: string;
  byType: StepByType[];
  scenarioIntro: string;
  scenarioRows: { actor: string; typeId: InvestorTypeId; finding: string }[];
}

export const phases: { id: PhaseId; label: string; steps: number[] }[] = [
  { id: 'policy-triage', label: 'Phase 1 · Set, screen, build & test', steps: [1, 2, 3, 4] },
  { id: 'decision', label: 'Phase 2 · Assess & act', steps: [5, 6] },
  { id: 'oversight', label: 'Phase 3 · Verify, disclose & monitor', steps: [7, 8, 9] },
];

export const steps: Step[] = [
  {
    n: 1,
    slug: 'set-the-rules',
    title: 'Set the Rules',
    shortTitle: 'Set the rules',
    phase: 'policy-triage',
    phaseLabel: 'Phase 1',
    why: 'Step 1 translates the investor’s human rights policy commitment into operational decision rules. Under the UNGPs, businesses—including investors—are expected to adopt a policy commitment and embed it in governance. Without clarity on scope, severity thresholds and who can act, later steps become inconsistent or disconnected from investment choices.',
    whatToDo: [
      'Confirm which parts of the portfolio or pipeline are covered—and where segmentation concentrates analytical effort—while recognizing the UNGPs apply across the entire portfolio.',
      'Define which decisions the process will influence: investment approvals, covenant triggers, engagement mandates or exit thresholds.',
      'Set how often assessment is revisited, and who has authority to escalate.',
      'Focus scope on conflict-affected, high-risk and fragile contexts, and sectors that intersect with security forces or contested resources.',
    ],
    whatToAvoid: [
      'Do not treat Step 1 as a formality. Scope that is too broad to be actionable, or too narrow to capture risks, undermines the entire process.',
      'Sector or geographic scope should be driven by severity signals, not institutional convenience.',
    ],
    decisionImplication:
      'Without Step 1, every subsequent step lacks a decision anchor. The output—a short scope and policy note—determines which investments get scrutinized, at what depth, and who decides.',
    byType: [
      {
        typeId: 'asset-owner',
        action:
          'Issue HHRDD policy to external managers; embed escalation obligations and conflict-affected geography thresholds in LP agreements and manager mandates; set portfolio-level IC review triggers.',
        scenario:
          'NPF issues HHRDD policy to EM Capital and Meridian; embeds escalation in the Meridian LP agreement; instructs InfraIndex on stewardship thresholds.',
      },
      {
        typeId: 'active-manager',
        action:
          'Define internal escalation triggers in investment guidelines; clarify which decisions (new positions, add-ons, engagement) the process informs; align with stewardship policy.',
        scenario:
          'EM Capital defines triggers: conflict-affected geographies, extractive/infrastructure sectors and security-force linkages automatically require HHRDD.',
      },
      {
        typeId: 'passive-manager',
        action:
          'Define scope at mandate/index level with the asset owner; establish which events trigger stewardship action; document available collective engagement channels.',
        scenario:
          'InfraIndex confirms with NPF that LogiCore’s geography and sector will trigger stewardship review; documents that exit is unavailable without tracking error.',
      },
      {
        typeId: 'private-equity',
        action:
          'Set deal-level HHRDD policy covering pre-investment, holding and exit; define red-line risks triggering restructuring or withdrawal; specify IC approval requirements.',
        scenario:
          'Meridian sets red lines for Karantia: security-force deployments and land acquisition in conflict areas require IC approval and corrective conditions.',
      },
      {
        typeId: 'credit',
        action:
          'Establish which facilities require HHRDD by geography, sector or counterparty; define covenant-triggering events; clarify roles between credit, ESG and legal teams.',
        scenario:
          'RegBank defines HHRDD scope for the Karantia facility; conflict geography and security linkage trigger enhanced E&S covenant requirements.',
      },
      {
        typeId: 'dfi',
        action:
          'Embed HHRDD scope in E&S management frameworks; align with performance standards; specify co-investor HHRDD requirements through anchor investor terms.',
        scenario:
          'DevelopCo confirms Category A (active conflict, large infrastructure, displacement risk); sets co-investor HHRDD expectations through lead-arranger terms.',
      },
      {
        typeId: 'investment-bank',
        action:
          'Define which mandates require HHRDD by geography, sector or counterparty; apply underwriting conditionality and disclosure at mandate acceptance.',
      },
    ],
    scenarioIntro:
      'Before any exposure to LogiCore is assessed, each investor establishes its HHRDD governance framework.',
    scenarioRows: [
      {
        actor: 'NPF',
        typeId: 'asset-owner',
        finding: 'Policy issued to managers; LP escalation obligations; stewardship instructions to InfraIndex.',
      },
      {
        actor: 'EM Capital',
        typeId: 'active-manager',
        finding: 'Geography, sector and security-force triggers wired into EM equity guidelines.',
      },
      {
        actor: 'InfraIndex',
        typeId: 'passive-manager',
        finding: 'Coalition engagement set as primary leverage; exit unavailable without tracking error.',
      },
      {
        actor: 'Meridian',
        typeId: 'private-equity',
        finding: 'Security and land red lines require IC approval before deployment.',
      },
      {
        actor: 'RegBank',
        typeId: 'credit',
        finding: 'Enhanced E&S covenants for conflict geography and security linkage.',
      },
      {
        actor: 'DevelopCo',
        typeId: 'dfi',
        finding: 'Category A confirmed; co-investor HHRDD expectations set in lead-arranger terms.',
      },
    ],
  },
  {
    n: 2,
    slug: 'triage-the-portfolio',
    title: 'Triage the Portfolio',
    shortTitle: 'Triage',
    phase: 'policy-triage',
    phaseLabel: 'Phase 1',
    why: 'For most investors the central practical challenge is scale. Triage is a rapid severity filter—not a full assessment—that reduces the portfolio to a manageable subset of high-risk exposures requiring deeper analysis. It is based on severity to affected people, not financial materiality.',
    whatToDo: [
      'Break the investment into main business lines, projects or revenue segments (usually three to five).',
      'Tag each segment by geography, sector and state/security linkage.',
      'Escalate where credible allegations, armed conflict, occupation, systematic repression, security counterparties or red flags of future violence are present.',
      'Assign geographic, sector and counterparty risk ratings using conflict databases (RULAC/WarWatch, UCDP, ACLED), governance indicators, Freedom House, CIVICUS and sanctions lists as signals—not automatic red lines.',
    ],
    whatToAvoid: [
      'Do not rely exclusively on generic ESG scores. Severe impacts can arise in less visible settings.',
      'Over-escalation without prioritization makes the deep dive unmanageable.',
      'Triage is not one-off: update the exposure map as conflict dynamics, allegations and company activities evolve.',
    ],
    insight: 'The real risk at triage is overlooking a severe issue, not over-escalating one. When in doubt, escalate.',
    decisionImplication:
      'Triage determines where analytical resources go. A missed escalation forecloses deeper scrutiny. Output: a tagged watchlist with a short rationale feeding Step 3.',
    byType: [
      {
        typeId: 'asset-owner',
        action:
          'Run portfolio-level geographic and sector screens; flag managers with concentrated high-risk exposure; require managers to report flagged exposures.',
        scenario:
          'NPF flags LogiCore on Karantia country rating and infrastructure sector; requires EM Capital pathway note and Meridian HHRDD status.',
      },
      {
        typeId: 'active-manager',
        action:
          'Tag holdings and pipeline using geography, sector and counterparty; integrate into screening memos and portfolio reviews.',
        scenario:
          'EM Capital tags via ACLED, Freedom House “Not Free,” and NGO security alert; escalates to Step 3 watchlist.',
      },
      {
        typeId: 'passive-manager',
        action:
          'Use index constituent data and ESG controversy alerts to flag companies; refer to stewardship.',
        scenario:
          'InfraIndex flags LogiCore (0.4% constituent); exit unavailable; joins investor coalition monitoring.',
      },
      {
        typeId: 'private-equity',
        action:
          'Conduct triage at deal-sourcing using deal materials; revisit at ownership review points.',
        scenario:
          'Meridian finds military at port perimeter and 340 households with disputed tenure; escalates to IC immediately.',
      },
      {
        typeId: 'credit',
        action:
          'Screen borrowers using AML/KYC, sanctions, sector and country risk; flag syndicated facilities in high-risk contexts.',
        scenario:
          'RegBank AML/KYC flags government counterparty and sanctions advisory; refers to E&S team.',
      },
      {
        typeId: 'dfi',
        action:
          'Apply mandatory E&S categorization; triage feeds project category determination.',
        scenario:
          'DevelopCo Category A; security deployment and land acquisition as primary risk pathways; independent E&S consultant appointed.',
      },
      {
        typeId: 'investment-bank',
        action:
          'Treat known and legacy human rights exposure as in-scope of transaction diligence—gatekeeping failures (e.g. Holcim–Lafarge, Aker BP/Lundin) were foreseeable.',
      },
    ],
    scenarioIntro:
      'Each investor runs its standard screening. LogiCore triggers escalation across the board—for different reasons and through different channels.',
    scenarioRows: [
      {
        actor: 'NPF',
        typeId: 'asset-owner',
        finding: 'High conflict country + infrastructure sector → requires pathway notes from managers.',
      },
      {
        actor: 'EM Capital',
        typeId: 'active-manager',
        finding: 'ACLED events + security-force contract → HHRDD watchlist.',
      },
      {
        actor: 'InfraIndex',
        typeId: 'passive-manager',
        finding: 'Controversy alert; cannot exit; coalition stewardship.',
      },
      {
        actor: 'Meridian',
        typeId: 'private-equity',
        finding: 'Military perimeter + disputed land for 340 households → IC escalation.',
      },
      {
        actor: 'RegBank',
        typeId: 'credit',
        finding: 'Sanctions advisory + high-risk sector → enhanced E&S assessment.',
      },
      {
        actor: 'DevelopCo',
        typeId: 'dfi',
        finding: 'Category A confirmed; full E&S diligence mandatory.',
      },
    ],
  },
  {
    n: 3,
    slug: 'deep-dive',
    title: 'Deep-Dive Conflict and Human Rights Risk Assessment',
    shortTitle: 'Deep dive',
    phase: 'policy-triage',
    phaseLabel: 'Phase 1',
    why: 'Step 3 moves from triage to a structured, evidence-based assessment of adverse impact pathways. The investor is not yet determining its own responsibility or leverage. The objective is to understand how company activity interacts with conflict, which rightsholders may be affected, and what role the company plays.',
    whatToDo: [
      'Analyse the conflict and human rights context: history, actors, causes, trajectory.',
      'Understand how the company’s activities interact with power balances, conflict actors, conflict causes and current dynamics.',
      'Assess the company’s role with the cause / contribute / linked test (OECD-derived yes/no questions).',
      'Engage the company for targeted information and triangulate with independent and stakeholder sources. Commission external expertise where severity or political sensitivity exceeds internal capacity.',
    ],
    whatToAvoid: [
      'Do not become over-reliant on company narratives or produce generic context notes disconnected from specific pathways.',
      'Do not treat fieldwork as a precondition—where direct engagement is unsafe, use credible proxies (NGO, UN, civil society) by design.',
      'Do not ignore whether the company itself recognizes and manages the risks.',
    ],
    insight:
      'Context risk is often treated as background noise. In practice, it is the primary driver of severe outcomes in fragile settings.',
    decisionImplication:
      'Output: a pathway note with company role classification. It sets up Steps 4 and 5 and informs IC memos, credit documentation and stewardship priorities.',
    byType: [
      {
        typeId: 'asset-owner',
        action:
          'Commission or require managers to conduct deep dives; review pathway notes; commission independent assessments for large or high-severity positions.',
        scenario:
          'NPF reviews manager pathway notes; commissions brief independent conflict assessment; confirms disclosure gaps vs NGO/UN reporting.',
      },
      {
        typeId: 'active-manager',
        action:
          'Conduct conflict context analysis; map operational footprint; assess company role; evaluate company HHRDD systems.',
        scenario:
          'EM Capital: 11 ACLED incidents within 5 km in 18 months; company contributing to security abuses via contract; directly linked to displacement.',
      },
      {
        typeId: 'passive-manager',
        action:
          'Rely on public disclosures, third-party databases and collaborative research; flag contradictions for stewardship.',
        scenario:
          'InfraIndex flags contradiction between sustainability report and third-party documentation.',
      },
      {
        typeId: 'private-equity',
        action:
          'Integrate deep dive into commercial diligence; commission conflict-sensitivity assessments; assess security, land, labour and counterparties at site level.',
        scenario:
          'Meridian finds incidents documented internally but not escalated to board; FPIC standards not met; management aware but not acting.',
      },
      {
        typeId: 'credit',
        action:
          'Review ESIA and lender E&S assessments; commission independent assessment where documentation is inadequate.',
        scenario:
          'RegBank: pre-conflict ESIA materially incomplete; security deployment not disclosed in original facility docs.',
      },
      {
        typeId: 'dfi',
        action:
          'Conduct full E&S diligence with conflict sensitivity; commission independent social assessment for Category A.',
        scenario:
          'DevelopCo consultant finds fear of reprisal, no effective grievance mechanism; named commander in UN Panel of Experts report.',
      },
      {
        typeId: 'investment-bank',
        action:
          'Include conflict and human rights pathway analysis in transaction diligence before mandate acceptance.',
      },
    ],
    scenarioIntro:
      'The deep dive confirms two pathways: (1) security-related abuses under LogiCore’s security contract; (2) contested land acquisition affecting 340 households. LogiCore’s sustainability report acknowledges “community engagement challenges” but not the incidents or coercive relocation.',
    scenarioRows: [
      {
        actor: 'EM Capital',
        typeId: 'active-manager',
        finding: 'Contributing on security; directly linked on displacement; 34% EBITDA dependency.',
      },
      {
        actor: 'Meridian',
        typeId: 'private-equity',
        finding: 'Internal incident logs exist; board not informed; FPIC not met.',
      },
      {
        actor: 'DevelopCo',
        typeId: 'dfi',
        finding: 'Category A confirmed; contributing on security; linked on displacement.',
      },
      {
        actor: 'RegBank',
        typeId: 'credit',
        finding: 'ESIA baseline does not reflect current conflict context.',
      },
    ],
  },
  {
    n: 4,
    slug: 'test-the-evidence',
    title: 'Test the Evidence',
    shortTitle: 'Test evidence',
    phase: 'policy-triage',
    phaseLabel: 'Phase 1',
    why: 'Step 4 tests deep-dive findings. Validate whether identified risks are credible, whether the company recognizes them, and whether its systems and responses are proportionate. Triangulation produces the evidentiary basis for Steps 5 and 6.',
    whatToDo: [
      'Engage the investee for informational clarification: policies, salient risks, mitigation, grievance effectiveness (UNGP criteria), security/land/labour interfaces.',
      'Structure engagement around pathways, company involvement understanding, governance, operational diligence, grievance/remedy and incident response.',
      'Triangulate against UN/NGO reporting, investigative media, specialized databases and legal findings.',
      'Integrate stakeholder perspectives—usually indirectly—and manage retaliation risk where direct engagement is contemplated.',
    ],
    whatToAvoid: [
      'Do not rely uncritically on company disclosures.',
      'Do not treat stakeholder engagement as a formality.',
      'Do not misinterpret limited access or silence as absence of risk—in high-risk contexts, silence raises scrutiny.',
      'Do not ignore inconsistencies between company narratives and external evidence.',
    ],
    insight:
      'The most common mistake is to classify risks as indirect because they are complex or uncomfortable. If you can trace the relationship and identify leverage, it is direct linkage.',
    decisionImplication:
      'Inconsistencies between company accounts and external evidence are material findings. Output: a triangulated, evidence-tested risk assessment for Step 5.',
    byType: [
      {
        typeId: 'asset-owner',
        action:
          'Review whether managers triangulated; challenge exclusive reliance on company disclosures; require independent verification for large exposures.',
        scenario:
          'NPF notes company response inconsistent with UN Panel reference; requests board-level escalation.',
      },
      {
        typeId: 'active-manager',
        action:
          'Conduct structured engagement; cross-reference against NGO/UN/media; request audits, grievance data and incident reports.',
        scenario:
          'EM Capital gets policy documents but no incident or grievance statistics; systems credibility assessed as low.',
      },
      {
        typeId: 'passive-manager',
        action:
          'Use collaborative platforms for structured dialogue; escalate to stewardship voting where responses are inadequate.',
        scenario:
          'InfraIndex coalition letter yields generic response; escalate to coalition voting position.',
      },
      {
        typeId: 'private-equity',
        action:
          'Verify via site visits, independent assessments and expert interviews; review grievance usage and incident logs.',
        scenario:
          'Independent assessment: seven excessive-force incidents; grievance inaccessible; management concealed severity from board.',
      },
      {
        typeId: 'credit',
        action:
          'Review ESIA compliance; request updated monitoring; commission independent verification audits.',
        scenario:
          'Consultant finds ESIA conditions unmet; security deployment undisclosed; recommends formal notice.',
      },
      {
        typeId: 'dfi',
        action:
          'Conduct field missions and independent E&S reviews; engage affected communities through structured consultation.',
        scenario:
          'Community consultation confirms no functioning grievance mechanism and fear of retaliation; company representations assessed as materially false.',
      },
      {
        typeId: 'investment-bank',
        action:
          'Test issuer/target representations against independent sources before close; treat silence and contradiction as diligence findings.',
      },
    ],
    scenarioIntro:
      'EM Capital and DevelopCo engage LogiCore. The company acknowledges “isolated security incidents,” denies systematic abuse, and describes resettlement as compliant with national law. Those representations are tested against external evidence.',
    scenarioRows: [
      {
        actor: 'EM Capital',
        typeId: 'active-manager',
        finding: 'Policy-level answers only; key operational questions unanswered.',
      },
      {
        actor: 'Meridian',
        typeId: 'private-equity',
        finding: 'Seven documented force incidents; grievance inaccessible; board concealment.',
      },
      {
        actor: 'DevelopCo',
        typeId: 'dfi',
        finding: 'UN Panel reference confirmed; company claims on incident severity not credible.',
      },
      {
        actor: 'RegBank',
        typeId: 'credit',
        finding: 'Formal notice to borrower recommended.',
      },
    ],
  },
  {
    n: 5,
    slug: 'involvement-and-leverage',
    title: 'Assess Investor Involvement and Leverage',
    shortTitle: 'Involvement & leverage',
    phase: 'decision',
    phaseLabel: 'Phase 2',
    why: 'Step 5 shifts from the investee to the investor. Two questions structure the assessment: Is the investor causing, contributing to, or directly linked to the adverse impact? What practical leverage exists to prevent, mitigate or remediate it?',
    whatToDo: [
      'Start with the investee’s conduct (cause / contribute / linked), then assess the investor’s enabling or linking role.',
      'Apply the contribution test before defaulting to “linked”: Would the harm proceed without this capital? Does the investment accelerate or scale it? What changes if capital is withheld or withdrawn?',
      'Map governance, contractual and market-based leverage that can actually be used on the identified pathway.',
      'If leverage is thin, plan to build it (coalitions, conditions, escalation) or reduce exposure—finding little leverage does not end responsibility.',
    ],
    whatToAvoid: [
      'Do not treat this as a legal liability exercise.',
      'Do not assess the investor’s role in isolation from company conduct.',
      'Do not default to “direct linkage” without testing contribution—the single most common analytical error.',
      'Do not overestimate paper rights that cannot be exercised in practice.',
    ],
    decisionImplication:
      'Involvement classification determines the intensity of the required response. The contribution test is the critical step most investors underperform.',
    byType: [
      {
        typeId: 'asset-owner',
        action:
          'Assess whether mandate design or manager instructions enabled or failed to prevent harm; leverage is upstream via mandate redesign and LP activation.',
        scenario:
          'NPF: directly linked via EM Capital; contributing via Meridian LP relationship where HHRDD obligations were not embedded.',
      },
      {
        typeId: 'active-manager',
        action:
          'Apply contribution test for primary vs secondary participation; document classification; leverage via voting, engagement, divestment.',
        scenario:
          'EM Capital: contributing on security—participated in 2023 follow-on that funded port expansion.',
      },
      {
        typeId: 'passive-manager',
        action:
          'Typically directly linked; document leverage constraints; use coalition, index-provider dialogue and voting.',
        scenario:
          'InfraIndex: directly linked; no capital provided; coalition and voting only.',
      },
      {
        typeId: 'private-equity',
        action:
          'Apply contribution test rigorously; map what board action can change.',
        scenario:
          'Meridian: contributing on both pathways—38% stake, board approved security contract and resettlement.',
      },
      {
        typeId: 'credit',
        action:
          'Assess whether financing was essential; review covenant architecture and enforcement credibility.',
        scenario:
          'RegBank: contributing on security—financing essential; deployment foreseeable; covenant and drawdown leverage.',
      },
      {
        typeId: 'dfi',
        action:
          'Assess hybrid position and whether HHRDD standards for co-investors were adequate; broadest leverage spectrum.',
        scenario:
          'DevelopCo: contributing on both pathways; financing essential; standards inadequately addressed conflict-specific risks.',
      },
      {
        typeId: 'investment-bank',
        action:
          'Assess whether underwriting or advisory enabled the transaction; leverage exists almost only pre-close.',
      },
    ],
    scenarioIntro:
      'The same two pathways—security abuses and coercive displacement—produce different involvement classifications depending on how capital is deployed and what governance rights exist.',
    scenarioRows: [
      {
        actor: 'NPF',
        typeId: 'asset-owner',
        finding: 'Linked via EM Capital; contributing via Meridian LP gap.',
      },
      {
        actor: 'EM Capital',
        typeId: 'active-manager',
        finding: 'Contributing (follow-on issuance funded expansion).',
      },
      {
        actor: 'InfraIndex',
        typeId: 'passive-manager',
        finding: 'Directly linked; coalition/voting leverage only.',
      },
      {
        actor: 'Meridian',
        typeId: 'private-equity',
        finding: 'Contributing on both pathways via board control.',
      },
      {
        actor: 'RegBank',
        typeId: 'credit',
        finding: 'Contributing—financing essential to project.',
      },
      {
        actor: 'DevelopCo',
        typeId: 'dfi',
        finding: 'Contributing on both; anchor standards inadequate.',
      },
    ],
  },
  {
    n: 6,
    slug: 'act-on-findings',
    title: 'Act on Findings',
    shortTitle: 'Act',
    phase: 'decision',
    phaseLabel: 'Phase 2',
    why: 'Step 6 translates pathways, company involvement, investor involvement and leverage into a capital allocation decision. The key question: can available responses and leverage realistically alter outcomes within a defined timeframe?',
    whatToDo: [
      'Align action with responsibility: cause → cease and remedy; contribute → correct enabling factors and participate in remediation; linked → use leverage so the investee remediates.',
      'Structure engagement with a written brief: pathway, corrective actions, measurable milestones, review date, escalation trigger.',
      'Choose among conditional continuation, intensified engagement, restructuring/suspension, or responsible exit—after a brief exit-impact analysis where withdrawal is considered.',
      'A “crucial relationship” constrains exit; it does not create immunity. Use maximum available leverage and document constraints transparently.',
    ],
    whatToAvoid: [
      'Do not continue open-ended engagement without milestones or consequences.',
      'Do not rely on unverified company commitments.',
      'Do not underestimate contribution risk.',
      'Do not disengage prematurely on reputational grounds without considering impacts on affected people.',
      'Do not invoke limited leverage as justification for inaction.',
    ],
    insight: 'Most investors underestimate their leverage. Capital allocation, syndication and reputation are powerful tools even without control.',
    decisionImplication:
      'Four possible outcomes: proceed with monitoring conditions; condition exposure; restructure or suspend; exit. Remediation participation is required where cause or contribution occurred.',
    byType: [
      {
        typeId: 'asset-owner',
        action:
          'Issue formal instructions to managers; make explicit hold/condition/exit decisions for direct holdings at IC level.',
        scenario:
          'NPF conditions EM Capital mandate on 90-day verified progress; activates Meridian LP escalation; begins embedding HHRDD in LP terms.',
      },
      {
        typeId: 'active-manager',
        action:
          'Present findings to IC; set engagement brief with milestones and escalation triggers.',
        scenario:
          'EM Capital 120-day conditioned hold: security contractor review, resettlement audit, accessible grievance mechanism.',
      },
      {
        typeId: 'passive-manager',
        action:
          'Escalate to coalition or index-provider dialogue; vote against directors; issue public stewardship statements.',
        scenario:
          'InfraIndex joins coalition letter; votes against chair and LID; engages index provider; public stewardship statement.',
      },
      {
        typeId: 'private-equity',
        action:
          'Board resolutions and revised management mandates; define corrective milestones; build exit-impact assessment into hold/sell.',
        scenario:
          'Meridian extraordinary board: suspend security contract, independent resettlement review, grievance mechanism; six-month corrective window.',
      },
      {
        typeId: 'credit',
        action:
          'Issue formal notice under covenants; condition drawdowns; align syndicate enforcement.',
        scenario:
          'RegBank formal notice; suspends tranche 3; three of five lenders align.',
      },
      {
        typeId: 'dfi',
        action:
          'Enhanced oversight; consider disbursement suspension; engage host government; require corrective action plan.',
        scenario:
          'DevelopCo suspends disbursement; public status update; engages Ministry of Finance; 90-day reinstatement conditions.',
      },
      {
        typeId: 'investment-bank',
        action:
          'Refuse or condition mandates; require disclosure; walk away before close when severe unmitigated pathways are known.',
      },
    ],
    scenarioIntro:
      'Mitigation credibility is assessed as low across both pathways. Investors diverge in decisions because leverage architecture, mandate constraints and involvement classifications differ—not because facts differ.',
    scenarioRows: [
      {
        actor: 'NPF',
        typeId: 'asset-owner',
        finding: 'Conditions manager mandates; activates LP escalation.',
      },
      {
        actor: 'EM Capital',
        typeId: 'active-manager',
        finding: '120-day conditioned hold with written milestones.',
      },
      {
        actor: 'InfraIndex',
        typeId: 'passive-manager',
        finding: 'Cannot exit; escalates stewardship and voting.',
      },
      {
        actor: 'Meridian',
        typeId: 'private-equity',
        finding: 'Board restructuring; six-month corrective window.',
      },
      {
        actor: 'RegBank',
        typeId: 'credit',
        finding: 'Formal notice; tranche 3 suspended.',
      },
      {
        actor: 'DevelopCo',
        typeId: 'dfi',
        finding: 'Disbursement suspended; government engagement activated.',
      },
    ],
  },
  {
    n: 7,
    slug: 'track-effectiveness',
    title: 'Track Effectiveness',
    shortTitle: 'Track',
    phase: 'oversight',
    phaseLabel: 'Phase 3',
    why: 'HHRDD does not end with the decision. Tracking verifies whether interventions produce meaningful change—and whether the investor’s own use of leverage is influencing outcomes. Without this feedback loop, engagement becomes procedural.',
    whatToDo: [
      'Assign a responsible person and review points aligned to engagement milestones—not only calendars.',
      'Request implementation-focused updates: audits, operational data, grievance outcomes, board oversight evidence.',
      'Combine quantitative indicators with qualitative signals (community tension, perceived fairness, staff/stakeholder views).',
      'When milestones are missed or indicators deteriorate, reassess exposure—return to Step 6, or to Steps 2/3 if the risk picture changes.',
    ],
    whatToAvoid: [
      'Do not monitor passively via periodic updates without assessing real-world outcomes.',
      'Do not focus on policies rather than outcomes.',
      'Do not ignore qualitative signals in conflict-affected contexts.',
      'Do not fail to act on tracking results.',
    ],
    insight: 'An unwillingness to use leverage is not leverage—it is exposure.',
    decisionImplication:
      'Credible progress → continue with conditions. Missed milestones → return to Step 6. Material new information → loop to Step 2 or 3.',
    byType: [
      {
        typeId: 'asset-owner',
        action:
          'Require periodic HHRDD performance reporting from managers; include KPIs in manager reviews.',
        scenario:
          'NPF: partial progress on security, none on resettlement; extends review window; presses Meridian on board milestones.',
      },
      {
        typeId: 'active-manager',
        action:
          'Review progress against milestones; compare claims against external monitoring.',
        scenario:
          'EM Capital: security revision confirmed; resettlement and grievance still absent; extends to 150-day final review; prepares divestment plan.',
      },
      {
        typeId: 'passive-manager',
        action:
          'Track whether stewardship produces policy/practice change; review voting and coalition progress.',
        scenario:
          'InfraIndex: no substantive board response; coalition joint public statement; vote against remuneration.',
      },
      {
        typeId: 'private-equity',
        action:
          'Review operational data at board level; update IC memo at each ownership review.',
        scenario:
          'Meridian: management warning; bonus tranche tied to resettlement audit start; exit preparedness activated.',
      },
      {
        typeId: 'credit',
        action:
          'Review E&S monitoring reports; commission compliance audits where progress is unclear.',
        scenario:
          'RegBank syndicate (4/5) issues second formal notice; conditions tranche 4 on audit start and commander removal.',
      },
      {
        typeId: 'dfi',
        action:
          'Supervision missions; validate progress with communities; update project E&S risk rating.',
        scenario:
          'DevelopCo raises rating to High; public statement; senior government engagement; 60-day final review.',
      },
      {
        typeId: 'investment-bank',
        action:
          'For ongoing relationships, track whether conditioned disclosure and covenant-like undertakings are met; otherwise refuse follow-on mandates.',
      },
    ],
    scenarioIntro:
      'At 90 days: LogiCore revised security protocols and commissioned an independent security review—but the resettlement audit has not started, the grievance mechanism remains inaccessible, and the named commander remains deployed.',
    scenarioRows: [
      {
        actor: 'EM Capital',
        typeId: 'active-manager',
        finding: 'Partial on security; absent on resettlement → 150-day final window.',
      },
      {
        actor: 'Meridian',
        typeId: 'private-equity',
        finding: 'Management warning; exit preparedness on.',
      },
      {
        actor: 'InfraIndex',
        typeId: 'passive-manager',
        finding: 'Coalition public statement; remuneration vote.',
      },
      {
        actor: 'DevelopCo',
        typeId: 'dfi',
        finding: 'Risk rating High; 60-day final review.',
      },
    ],
  },
  {
    n: 8,
    slug: 'communicate-and-account',
    title: 'Communicate and Account',
    shortTitle: 'Communicate',
    phase: 'oversight',
    phaseLabel: 'Phase 3',
    why: 'Under the UNGPs, investors should “know and show” how they manage human rights risks. Communication enables affected stakeholders to understand responses—and allows investors to account to beneficiaries, regulators and the market. Used deliberately, transparency is itself a form of leverage.',
    whatToDo: [
      'Structure communication toward affected stakeholders (usually via investee channels) and public/institutional accountability.',
      'Explain how severe risks were identified, how leverage was exercised, and how continue/escalate/exit decisions were made—with outcomes, not only commitments.',
      'Apply conflict-sensitive disclosure: anonymize, aggregate or delay where publication could expose people to harm—without using “conflict sensitivity” as a blanket excuse for silence.',
    ],
    whatToAvoid: [
      'Do not treat silence as protection where it blocks effective diligence.',
      'Do not treat communication as a purely reputational exercise.',
      'Do not over-disclose sensitive information that enables retaliation.',
      'Do not fragment messaging across channels or disconnect disclosure from action.',
    ],
    decisionImplication:
      'Documented, consistent disclosure protects against accusations of complicity or negligence. Undisclosed material HHRDD failures create disproportionate exposure.',
    byType: [
      {
        typeId: 'asset-owner',
        action:
          'Include HHRDD coverage, findings and actions in stewardship or sustainability reports to beneficiaries.',
        scenario:
          'NPF annual report: LogiCore as high-risk engagement case study; no complainant identification.',
      },
      {
        typeId: 'active-manager',
        action:
          'Report engagement outcomes and escalations; disclose voting rationale where human rights drove decisions.',
        scenario:
          'EM Capital publishes conditional holding and outstanding milestones; AGM voting rationale published.',
      },
      {
        typeId: 'passive-manager',
        action:
          'Report collective engagement and voting records; document stewardship priorities and results.',
        scenario:
          'InfraIndex joint coalition statement; votes disclosed; index methodology engagement published.',
      },
      {
        typeId: 'private-equity',
        action:
          'Report to LPs on processes, flagged exposures and remediation participation.',
        scenario:
          'Meridian LP report: high-severity monitoring; exit preparedness noted; community detail withheld.',
      },
      {
        typeId: 'credit',
        action:
          'Report E&S covenant compliance and material risks where required.',
        scenario:
          'RegBank annual E&S disclosure: facility under enhanced monitoring; two formal notices; no syndicate detail.',
      },
      {
        typeId: 'dfi',
        action:
          'Publish project-level E&S information consistent with disclosure policies; report consultation outcomes.',
        scenario:
          'DevelopCo public status update: Category A, pathways, disbursement suspension; community info anonymized.',
      },
      {
        typeId: 'investment-bank',
        action:
          'Document diligence conclusions and mandate refusals/conditions for internal accountability and, where appropriate, client communication.',
      },
    ],
    scenarioIntro:
      'At 150 days, investors communicate carefully: resettlement audit has started, but the named commander remains and the grievance mechanism is not yet operational. Communities face retaliation risk if complainants are identified.',
    scenarioRows: [
      {
        actor: 'NPF',
        typeId: 'asset-owner',
        finding: 'High-risk engagement case study in stewardship report.',
      },
      {
        actor: 'EM Capital',
        typeId: 'active-manager',
        finding: 'Partial progress disclosed; holding still conditional.',
      },
      {
        actor: 'InfraIndex',
        typeId: 'passive-manager',
        finding: 'Coalition statement and voting record published.',
      },
      {
        actor: 'DevelopCo',
        typeId: 'dfi',
        finding: 'Public project update with anonymized community detail.',
      },
    ],
  },
  {
    n: 9,
    slug: 'monitor-exposures',
    title: 'Monitor Exposures and Triggers',
    shortTitle: 'Monitor',
    phase: 'oversight',
    phaseLabel: 'Phase 3',
    why: 'Tracking (Step 7) asks whether responses are working. Monitoring (Step 9) watches the external environment for changes that should trigger reassessment. It is event-driven, not a calendar compliance exercise.',
    whatToDo: [
      'Place elevated-risk exposures under monitoring with clear ownership.',
      'Define trigger events: conflict escalation, sanctions, political shifts, security incidents, allegations, expansion into higher-risk areas, refinancing or ownership change.',
      'On a trigger, produce a short decision note: preliminary signal → return to Step 2; credible allegation or severity increase → Step 3; confirmed deterioration → Step 6.',
      'Pre-establish governance and escalation roles before a crisis—do not invent process under media pressure.',
    ],
    whatToAvoid: [
      'Do not rely only on periodic reviews that miss fast-moving developments.',
      'Do not focus on policies over real-world indicators.',
      'Do not delay escalation without predefined thresholds.',
      'Do not overreact to weak unverified signals—or fail to connect monitoring to investment decisions.',
    ],
    insight:
      'Monitoring often becomes passive over time. Without clear triggers for action, it turns into risk acceptance by default.',
    decisionImplication:
      'Trigger → structured decision. Monitoring without documentation and without action is not HHRDD. Continued exposure to unmitigated severe harm is itself a decision.',
    byType: [
      {
        typeId: 'asset-owner',
        action:
          'Receive manager trigger reporting; review portfolio exposure to deteriorating contexts; require timely flags.',
        scenario:
          'NPF emergency review with both managers; asks whether continued exposure is defensible.',
      },
      {
        typeId: 'active-manager',
        action:
          'Maintain monitoring via controversy alerts, conflict databases, sanctions and media; define IC escalation protocols.',
        scenario:
          'EM Capital: post-protocol incidents → mitigation failed; IC initiates 30-day divestment execution.',
      },
      {
        typeId: 'passive-manager',
        action:
          'Monitor index changes and controversy alerts; identify triggers for coalition or voting action.',
        scenario:
          'InfraIndex coalition emergency call; letter requesting EGM.',
      },
      {
        typeId: 'private-equity',
        action:
          'Continuously monitor operating context; maintain event-driven board escalation.',
        scenario:
          'Meridian: mitigation failed; civic space restricts grievance operability; 90-day responsible exit process begins.',
      },
      {
        typeId: 'credit',
        action:
          'Monitor AML/KYC, sanctions, beneficial ownership and E&S deviations; event-driven covenant review.',
        scenario:
          'RegBank: material adverse change review; borrower has 30 days to respond.',
      },
      {
        typeId: 'dfi',
        action:
          'Between-mission monitoring via government, company and civil society; keep project risk ratings current.',
        scenario:
          'DevelopCo returns to Step 6; begins responsible exit assessment with pre-exit community impact assessment.',
      },
      {
        typeId: 'investment-bank',
        action:
          'Monitor pipeline and issuer developments that should reopen mandate HHRDD before any follow-on role.',
      },
    ],
    scenarioIntro:
      'At 180 days, three triggers fire together: ACLED spike near the port, NGO documentation of new security incidents after protocol revision, and emergency regulations restricting civic space and NGO operations. Resettlement audit ongoing; grievance only partially operational.',
    scenarioRows: [
      {
        actor: 'EM Capital',
        typeId: 'active-manager',
        finding: 'Returns to Step 6; initiates responsible divestment.',
      },
      {
        actor: 'Meridian',
        typeId: 'private-equity',
        finding: '90-day responsible exit with buyer diligence requirements.',
      },
      {
        actor: 'DevelopCo',
        typeId: 'dfi',
        finding: 'Exit assessment + pre-exit community impact analysis.',
      },
      {
        actor: 'RegBank',
        typeId: 'credit',
        finding: 'Material adverse change review initiated.',
      },
      {
        actor: 'InfraIndex',
        typeId: 'passive-manager',
        finding: 'Coalition letter requesting EGM.',
      },
      {
        actor: 'NPF',
        typeId: 'asset-owner',
        finding: 'Emergency review: is continued exposure defensible?',
      },
    ],
  },
];

export function getStep(n: number) {
  return steps.find((s) => s.n === n);
}

export function stepPath(n: number) {
  return `/process/step/${n}`;
}
