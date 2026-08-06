import { GeneratedResult, RefinementType, ResultVersion } from '../types/result';
import { refinementOptions } from '../data/refinementVariants';

export function applyResultRefinement(
  currentResult: GeneratedResult,
  refinementType: RefinementType
): GeneratedResult {
  const option = refinementOptions.find(o => o.type === refinementType);
  const label = option ? option.label : refinementType;
  const currentVersion = currentResult.versions[currentResult.currentVersionIndex];

  const updatedSections = currentVersion.sections.map(sec => {
    if (option && option.modifiedSectionIds.includes(sec.id)) {
      return {
        ...sec,
        content: `${sec.content}\n\n*[Refinement applied: ${label}]* Enhanced with specialized focused analysis for ${currentResult.companyName}.`,
      };
    }
    return sec;
  });

  const newVersion: ResultVersion = {
    versionNumber: currentResult.versions.length + 1,
    refinementType,
    refinementLabel: label,
    createdAt: Date.now(),
    sections: updatedSections,
  };

  const newVersions = [...currentResult.versions, newVersion];

  return {
    ...currentResult,
    currentVersionIndex: newVersions.length - 1,
    versions: newVersions,
  };
}
