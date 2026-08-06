import { describe, it, expect } from 'vitest';
import { generateCompetitiveResult, extractDomainName, extractCompanyName } from '../../engine/resultGenerator';
import { applyResultRefinement } from '../../engine/refinementEngine';

describe('resultGenerator & refinementEngine', () => {
  it('extracts domain and company name correctly', () => {
    expect(extractDomainName('https://www.acmecloud.io/pricing')).toBe('acmecloud.io');
    expect(extractCompanyName('https://www.acmecloud.io/pricing')).toBe('Acmecloud');
  });

  it('generates personalized result with 6 sections', () => {
    const res = generateCompetitiveResult('https://testcorp.com');
    expect(res.companyName).toBe('Testcorp');
    expect(res.companyDomain).toBe('testcorp.com');
    expect(res.versions[0].sections.length).toBe(6);
    expect(res.versions[0].sections[0].content).toContain('Testcorp');
  });

  it('applies refinement and increments version', () => {
    const initialRes = generateCompetitiveResult('https://testcorp.com');
    const refinedRes = applyResultRefinement(initialRes, 'more_executive');

    expect(refinedRes.versions.length).toBe(2);
    expect(refinedRes.currentVersionIndex).toBe(1);
    expect(refinedRes.versions[1].refinementLabel).toBe('More like my brand');
  });
});
