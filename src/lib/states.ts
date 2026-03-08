/**
 * Indian states and union territories with Professional Tax info.
 */

export interface StateInfo {
  slug: string;
  name: string;
  professionalTax: number;
}

// States with Professional Tax listed first, then zero-PT states, then others
export const STATES: StateInfo[] = [
  // PT states (₹2,400/year)
  { slug: 'maharashtra', name: 'Maharashtra', professionalTax: 2400 },
  { slug: 'karnataka', name: 'Karnataka', professionalTax: 2400 },
  { slug: 'west-bengal', name: 'West Bengal', professionalTax: 2400 },
  { slug: 'tamil-nadu', name: 'Tamil Nadu', professionalTax: 2400 },
  { slug: 'andhra-pradesh', name: 'Andhra Pradesh', professionalTax: 2400 },
  { slug: 'telangana', name: 'Telangana', professionalTax: 2400 },
  { slug: 'gujarat', name: 'Gujarat', professionalTax: 2400 },
  // Zero PT states
  { slug: 'delhi', name: 'Delhi', professionalTax: 0 },
  { slug: 'rajasthan', name: 'Rajasthan', professionalTax: 0 },
  { slug: 'uttar-pradesh', name: 'Uttar Pradesh', professionalTax: 0 },
  // All other states/UTs (alphabetical)
  { slug: 'arunachal-pradesh', name: 'Arunachal Pradesh', professionalTax: 0 },
  { slug: 'assam', name: 'Assam', professionalTax: 0 },
  { slug: 'bihar', name: 'Bihar', professionalTax: 0 },
  { slug: 'chandigarh', name: 'Chandigarh', professionalTax: 0 },
  { slug: 'chhattisgarh', name: 'Chhattisgarh', professionalTax: 0 },
  { slug: 'goa', name: 'Goa', professionalTax: 0 },
  { slug: 'haryana', name: 'Haryana', professionalTax: 0 },
  { slug: 'himachal-pradesh', name: 'Himachal Pradesh', professionalTax: 0 },
  { slug: 'jammu-kashmir', name: 'Jammu & Kashmir', professionalTax: 0 },
  { slug: 'jharkhand', name: 'Jharkhand', professionalTax: 0 },
  { slug: 'kerala', name: 'Kerala', professionalTax: 0 },
  { slug: 'ladakh', name: 'Ladakh', professionalTax: 0 },
  { slug: 'madhya-pradesh', name: 'Madhya Pradesh', professionalTax: 0 },
  { slug: 'manipur', name: 'Manipur', professionalTax: 0 },
  { slug: 'meghalaya', name: 'Meghalaya', professionalTax: 0 },
  { slug: 'mizoram', name: 'Mizoram', professionalTax: 0 },
  { slug: 'nagaland', name: 'Nagaland', professionalTax: 0 },
  { slug: 'odisha', name: 'Odisha', professionalTax: 0 },
  { slug: 'puducherry', name: 'Puducherry', professionalTax: 0 },
  { slug: 'punjab', name: 'Punjab', professionalTax: 0 },
  { slug: 'sikkim', name: 'Sikkim', professionalTax: 0 },
  { slug: 'tripura', name: 'Tripura', professionalTax: 0 },
  { slug: 'uttarakhand', name: 'Uttarakhand', professionalTax: 0 },
];

export function getStateBySlug(slug: string): StateInfo | undefined {
  return STATES.find(s => s.slug === slug);
}

export function getStatePTLabel(state: StateInfo): string {
  if (state.professionalTax > 0) {
    return `${state.name} (PT ₹${state.professionalTax.toLocaleString('en-IN')})`;
  }
  return `${state.name} (No PT)`;
}
