export type EvidenceClassification =
  | 'VERIFIED_CURRENT'
  | 'VERIFIED_OFFICIAL_REFERENCE'
  | 'VERIFIED_LOCAL'
  | 'VERIFIED_USER_SCREENSHOT'
  | 'INFERRED'
  | 'UNKNOWN';

export type EvidenceConfidence = 'High' | 'Medium' | 'Low';

export interface UIEvidence {
  id: string;
  source: string;
  productArea: string;
  patternObserved: string;
  classification: EvidenceClassification;
  confidence: EvidenceConfidence;
  allowedUse: string;
  prohibitedUse: string;
}

export interface ScreenshotRequest {
  id: string;
  priority: 'Required' | 'Useful' | 'Optional';
  screenName: string;
  navigationSteps: string;
  stateToCapture: string;
  viewport: string;
  navigationState: string;
  panelsOrDialogs: string;
  hidePrivateData: string;
  patternsExtracted: string[];
  dependentPages: string[];
  uncertainWithoutIt: string;
}
