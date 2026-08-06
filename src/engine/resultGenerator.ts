import { GeneratedResult } from '../types/result';
import { buildSampleResult } from '../data/generatedResults';

export function extractDomainName(rawUrl: string): string {
  try {
    let formatted = rawUrl.trim();
    if (!formatted.startsWith('http://') && !formatted.startsWith('https://')) {
      formatted = 'https://' + formatted;
    }
    const parsed = new URL(formatted);
    return parsed.hostname.replace(/^www\./, '');
  } catch {
    return rawUrl || 'example.com';
  }
}

export function extractCompanyName(rawUrl: string): string {
  const domain = extractDomainName(rawUrl);
  const name = domain.split('.')[0];
  return name.charAt(0).toUpperCase() + name.slice(1);
}

export function generateCompetitiveResult(companyUrl: string): GeneratedResult {
  const domain = extractDomainName(companyUrl);
  const companyName = extractCompanyName(companyUrl);
  return buildSampleResult(companyName, domain);
}
