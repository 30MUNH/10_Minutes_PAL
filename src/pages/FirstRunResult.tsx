import React, { useReducer, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { refinementOptions } from '../data/refinementVariants';
import { evaluatePFV10 } from '../analytics/activation';
import { onboardingReducer, initialOnboardingState } from '../engine/onboardingReducer';
import { applyResultRefinement } from '../engine/refinementEngine';
import { loadStateFromStorage, saveStateToStorage } from '../storage/persistence';
import { RefinementType } from '../types/result';

export const FirstRunResultPage: React.FC = () => {
  const [state, dispatch] = useReducer(onboardingReducer, initialOnboardingState, (init) => {
    const loaded = loadStateFromStorage();
    return loaded ? { ...init, ...loaded } : init;
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showShareModal, setShowShareModal] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    dispatch({ type: 'VIEW_RESULT' });
  }, []);

  const result = state.result;
  const currentVersion = result?.versions[result.currentVersionIndex || 0];

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleCopy = () => {
    if (!result || !currentVersion) return;
    const text = currentVersion.sections.map(s => `${s.title}\n${s.content}`).join('\n\n');
    navigator.clipboard.writeText(text);
    dispatch({ type: 'SAVE_RESULT' }); // triggers value action
    showToast('Copied full brief to clipboard!');
  };

  const handleSave = () => {
    dispatch({ type: 'SAVE_RESULT' });
    saveStateToStorage(state);
    showToast('Saved positioning brief to workspace items!');
  };

  const handleExport = () => {
    if (!result || !currentVersion) return;
    const text = `# ${result.title}\n\n${currentVersion.sections.map(s => `## ${s.title}\n${s.content}`).join('\n\n')}`;
    const blob = new Blob([text], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${result.companyName}_Competitive_Brief.md`;
    a.click();
    dispatch({ type: 'SAVE_RESULT' });
    showToast('Exported Markdown deliverable!');
  };

  const handleShare = () => {
    dispatch({ type: 'SHARE_RESULT' });
    setShowShareModal(true);
  };

  const handleRefine = (refinementType: RefinementType) => {
    if (!result) return;
    dispatch({ type: 'START_REFINEMENT' });
    const updated = applyResultRefinement(result, refinementType);
    dispatch({ type: 'COMPLETE_REFINEMENT', updatedResult: updated });
    const nextState = onboardingReducer(state, { type: 'COMPLETE_REFINEMENT', updatedResult: updated });
    saveStateToStorage(nextState);
    showToast(`Applied "${refinementType}" refinement!`);
  };

  const handleVersionSwitch = (idx: number) => {
    dispatch({ type: 'SWITCH_VERSION', versionIndex: idx });
  };

  const handleRunAgain = () => {
    navigate('/first-run/input');
  };

  const handleRevealWorkflow = () => {
    dispatch({ type: 'REVEAL_WORKFLOW' });
    navigate('/first-run/workflow');
  };

  const pfv10Eval = evaluatePFV10(state);

  if (!result || !currentVersion) {
    return (
      <AppShell>
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <h2>No result generated yet.</h2>
          <button onClick={() => navigate('/first-run/input')} className="btn-pal-primary" style={{ marginTop: '16px' }}>
            Go to Input Form
          </button>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        {toastMessage && (
          <div style={{ position: 'fixed', bottom: '24px', right: '24px', background: 'var(--color-text-primary)', color: '#fff', padding: '12px 20px', borderRadius: 'var(--radius-sm)', fontSize: '14px', zIndex: 1000, boxShadow: 'var(--shadow-lg)' }}>
            {toastMessage}
          </div>
        )}

        {showShareModal && (
          <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 999 }}>
            <div className="pal-card" style={{ maxWidth: '420px', width: '100%' }}>
              <h3 style={{ margin: '0 0 8px 0', fontSize: '18px' }}>Share Competitive Brief</h3>
              <p style={{ fontSize: '13px', color: 'var(--color-text-secondary)', marginBottom: '16px' }}>Anyone with this link can view this brief:</p>
              <input readOnly value={`https://app.mindpal.space/share/brief_${result.id}`} className="pal-input" style={{ marginBottom: '16px' }} />
              <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                <button onClick={() => { navigator.clipboard.writeText(`https://app.mindpal.space/share/brief_${result.id}`); showToast('Share link copied!'); setShowShareModal(false); }} className="btn-pal-primary">Copy Link</button>
                <button onClick={() => setShowShareModal(false)} className="btn-pal-secondary">Close</button>
              </div>
            </div>
          </div>
        )}

        {/* Value Banner */}
        <div style={{ background: 'var(--color-success-bg)', border: '1px solid #bbf7d0', padding: '16px 20px', borderRadius: 'var(--radius-md)', marginBottom: '20px' }}>
          <div style={{ fontSize: '12px', color: 'var(--color-success)', fontWeight: 700, letterSpacing: '0.05em' }}>WOW MOMENT DELIVERED</div>
          <div style={{ fontSize: '16px', fontWeight: 700, color: '#14532d', margin: '4px 0' }}>{result.valueStatement}</div>
          <div style={{ fontSize: '12px', color: '#15803d' }}>
            PFV10 Activation Status: {pfv10Eval.isActivated ? '✅ ACTIVATED' : '⏳ In Progress (Complete a value action to activate)'}
          </div>
        </div>

        {/* Action Header */}
        <div className="pal-card" style={{ marginBottom: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <h1 style={{ margin: 0, fontSize: '20px', fontWeight: 700 }}>{result.title}</h1>
              <span style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>Version {currentVersion.versionNumber} of {result.versions.length}</span>
            </div>
            <div className="pal-action-bar" style={{ marginTop: 0, paddingTop: 0, border: 'none' }}>
              <button onClick={handleCopy} className="btn-pal-secondary">📋 Copy</button>
              <button onClick={handleSave} className="btn-pal-secondary">💾 Save</button>
              <button onClick={handleExport} className="btn-pal-secondary">📥 Export MD</button>
              <button onClick={handleShare} className="btn-pal-secondary">🔗 Share</button>
              <button onClick={handleRunAgain} className="btn-pal-secondary">🔄 Run Again</button>
              <button onClick={handleRevealWorkflow} className="btn-pal-primary">⚡ Reveal Workflow</button>
            </div>
          </div>
        </div>

        {/* Refinement Panel */}
        <div className="pal-card" style={{ marginBottom: '24px' }}>
          <h4 style={{ margin: '0 0 10px 0', fontSize: '14px', fontWeight: 600 }}>How should PAL improve this deliverable? (Second Wow Moment)</h4>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {refinementOptions.map(opt => (
              <button
                key={opt.type}
                onClick={() => handleRefine(opt.type)}
                className="btn-pal-secondary"
                style={{ borderRadius: 'var(--radius-full)', padding: '6px 14px', fontSize: '12px' }}
              >
                ✨ {opt.label}
              </button>
            ))}
          </div>

          {result.versions.length > 1 && (
            <div style={{ marginTop: '16px', display: 'flex', gap: '8px', alignItems: 'center', fontSize: '13px', paddingTop: '12px', borderTop: '1px solid var(--color-surface-card-border)' }}>
              <span style={{ fontWeight: 600, color: 'var(--color-text-secondary)' }}>Version History:</span>
              {result.versions.map((v, idx) => (
                <button
                  key={v.versionNumber}
                  onClick={() => handleVersionSwitch(idx)}
                  style={{
                    padding: '3px 10px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--color-surface-card-border)',
                    background: idx === result.currentVersionIndex ? 'var(--color-accent)' : '#fff',
                    color: idx === result.currentVersionIndex ? '#fff' : 'var(--color-text-primary)',
                    fontSize: '12px',
                    fontWeight: 500,
                    cursor: 'pointer',
                  }}
                >
                  V{v.versionNumber} {v.refinementLabel ? `(${v.refinementLabel})` : '(Original)'}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Deliverable Output Content */}
        <div className="pal-result-surface">
          {currentVersion.sections.map(sec => (
            <div key={sec.id} className="pal-result-section">
              <h3 className="pal-section-title">{sec.title}</h3>
              <div className="pal-section-content" style={{ whiteSpace: 'pre-wrap' }}>
                {sec.content}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
};
