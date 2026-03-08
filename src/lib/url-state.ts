/**
 * URL state encoding/decoding for shareable calculator links.
 * Only Tier 1 inputs are encoded in the URL.
 */

import type { SalaryInput } from './calculator';

type URLParams = Partial<Pick<SalaryInput, 'annualCTC' | 'inputType' | 'bonus' | 'bonusType' | 'regime' | 'pfOption'> & {
  state: string;
  cityType: 'metro' | 'non-metro';
  mode: 'forward' | 'reverse' | 'compare';
  ctc2: number;
}>;

const DEFAULTS: URLParams = {
  bonus: 0,
  bonusType: 'included',
  regime: 'new',
  pfOption: 'full',
  state: 'maharashtra',
  cityType: 'metro',
};

/**
 * Encode Tier 1 salary inputs into URL query string.
 * Omits params that match defaults.
 */
export function encodeToURL(input: Partial<SalaryInput>, options?: { mode?: 'forward' | 'reverse' | 'compare'; ctc2?: number }): string {
  const params = new URLSearchParams();

  // Mode parameter
  const mode = options?.mode;
  if (mode && mode !== 'forward') {
    params.set('mode', mode === 'reverse' ? 'r' : 'c');
  }

  if (input.annualCTC && input.annualCTC > 0) {
    params.set('ctc', String(input.annualCTC));
  }

  // Second CTC for compare mode
  if (options?.ctc2 && options.ctc2 > 0) {
    params.set('ctc2', String(options.ctc2));
  }

  if (input.inputType && input.inputType !== 'ctc') {
    params.set('inputType', input.inputType);
  }

  if (input.bonus && input.bonus > 0 && input.bonus !== DEFAULTS.bonus) {
    params.set('bonus', String(input.bonus));
  }

  if (input.bonusType && input.bonusType !== DEFAULTS.bonusType) {
    params.set('bonusType', input.bonusType);
  }

  if (input.regime && input.regime !== DEFAULTS.regime) {
    params.set('regime', input.regime);
  }

  if (input.pfOption && input.pfOption !== DEFAULTS.pfOption) {
    params.set('pf', input.pfOption);
  }

  if (input.state && input.state !== DEFAULTS.state) {
    params.set('state', input.state);
  }

  if (input.cityType && input.cityType !== DEFAULTS.cityType) {
    params.set('city', input.cityType === 'non-metro' ? 'nonmetro' : 'metro');
  }

  const qs = params.toString();
  return qs ? `?${qs}` : '';
}

/**
 * Decode URL search params back to partial SalaryInput.
 * Invalid/out-of-range values are silently ignored (defaults used).
 */
export function decodeModeFromURL(searchParams: URLSearchParams): { mode: 'forward' | 'reverse' | 'compare'; ctc2?: number } {
  const modeParam = searchParams.get('mode');
  let mode: 'forward' | 'reverse' | 'compare' = 'forward';
  if (modeParam === 'r') mode = 'reverse';
  else if (modeParam === 'c') mode = 'compare';

  let ctc2: number | undefined;
  const ctc2Param = searchParams.get('ctc2');
  if (ctc2Param) {
    const num = parseInt(ctc2Param, 10);
    if (!isNaN(num) && num > 0 && num <= 1000000000) {
      ctc2 = num;
    }
  }

  return { mode, ctc2 };
}

export function decodeFromURL(searchParams: URLSearchParams): Partial<SalaryInput> {
  const result: Partial<SalaryInput> = {};

  const ctc = searchParams.get('ctc');
  if (ctc) {
    const num = parseInt(ctc, 10);
    if (!isNaN(num) && num > 0 && num <= 1000000000) {
      result.annualCTC = num;
    }
  }

  const inputType = searchParams.get('inputType');
  if (inputType === 'ctc' || inputType === 'gross') {
    result.inputType = inputType;
  }

  const bonus = searchParams.get('bonus');
  if (bonus) {
    const num = parseInt(bonus, 10);
    if (!isNaN(num) && num >= 0) {
      result.bonus = num;
    }
  }

  const bonusType = searchParams.get('bonusType');
  if (bonusType === 'included' || bonusType === 'above') {
    result.bonusType = bonusType;
  }

  const regime = searchParams.get('regime');
  if (regime === 'new' || regime === 'old') {
    result.regime = regime;
  }

  const pf = searchParams.get('pf');
  if (pf === 'full' || pf === 'capped' || pf === 'none') {
    result.pfOption = pf;
  }

  const state = searchParams.get('state');
  if (state) {
    result.state = state.toLowerCase();
  }

  const city = searchParams.get('city');
  if (city === 'metro') {
    result.cityType = 'metro';
  } else if (city === 'nonmetro') {
    result.cityType = 'non-metro';
  }

  return result;
}
