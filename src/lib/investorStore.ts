import {
  INVESTOR_STORAGE_KEY,
  type InvestorTypeId,
  investorTypes,
} from '../content/investors';

type Listener = (id: InvestorTypeId) => void;

const listeners = new Set<Listener>();

function isInvestorId(value: string | null): value is InvestorTypeId {
  return investorTypes.some((t) => t.id === value);
}

export function readInvestorType(): InvestorTypeId {
  if (typeof window === 'undefined') return 'asset-owner';
  const raw = window.localStorage.getItem(INVESTOR_STORAGE_KEY);
  return isInvestorId(raw) ? raw : 'asset-owner';
}

export function writeInvestorType(id: InvestorTypeId) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(INVESTOR_STORAGE_KEY, id);
  listeners.forEach((l) => l(id));
  window.dispatchEvent(new CustomEvent('hhrdd-investor-change', { detail: id }));
}

export function subscribeInvestorType(listener: Listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
