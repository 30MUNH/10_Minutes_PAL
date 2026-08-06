import React, { useReducer, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { competitiveWorkflowDefinition } from '../data/workflowSteps';
import { onboardingReducer, initialOnboardingState } from '../engine/onboardingReducer';
import { loadStateFromStorage, saveStateToStorage } from '../storage/persistence';
import { WorkflowNode } from '../types/workflow';

export const WorkflowRevealPage: React.FC = () => {
  const [state, dispatch] = useReducer(onboardingReducer, initialOnboardingState, (init) => {
    const loaded = loadStateFromStorage();
    return loaded ? { ...init, ...loaded } : init;
  });

  const [selectedNode, setSelectedNode] = useState<WorkflowNode | null>(competitiveWorkflowDefinition.nodes[3]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const navigate = useNavigate();

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleToggleQualityReviewer = () => {
    dispatch({ type: 'TOGGLE_QUALITY_REVIEWER' });
    const nextState = onboardingReducer(state, { type: 'TOGGLE_QUALITY_REVIEWER' });
    saveStateToStorage(nextState);
    showToast(`Quality Check is now ${!state.hasQualityReviewer ? 'ON' : 'OFF'}.`);
  };

  const handleSaveWorkflow = () => {
    dispatch({ type: 'SAVE_RESULT' });
    showToast('Saved workflow to workspace library.');
  };

  const visibleNodes = competitiveWorkflowDefinition.nodes.filter(n => {
    if (n.id === 'node_evaluator' && !state.hasQualityReviewer) return false;
    return true;
  });

  return (
    <AppShell>
      <div style={{ maxWidth: '1040px', margin: '0 auto' }}>
        {toastMessage && (
          <div style={{ position: 'fixed', bottom: '24px', right: '24px', background: 'var(--color-text-primary)', color: '#fff', padding: '12px 20px', borderRadius: 'var(--radius-sm)', fontSize: '14px', zIndex: 1000, boxShadow: 'var(--shadow-lg)' }}>
            {toastMessage}
          </div>
        )}

        <div style={{ background: 'var(--color-accent-soft)', border: '1px solid rgba(90, 81, 230, 0.18)', padding: '16px 20px', borderRadius: 'var(--radius-md)', marginBottom: '20px' }}>
          <h3 style={{ margin: '0 0 4px 0', color: 'var(--color-accent)', fontSize: '16px', fontWeight: 700 }}>
            Workflow revealed: Mindie built this from your expertise source
          </h3>
          <p style={{ margin: 0, fontSize: '14px', color: 'var(--color-text-secondary)' }}>
            Now that you have seen the client-facing result, you can inspect the agents, tune the quality check, save the workflow, or publish it as a link or embed.
          </p>
        </div>

        <div className="pal-card" style={{ marginBottom: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <h2 style={{ margin: 0, fontSize: '20px', fontWeight: 700 }}>{competitiveWorkflowDefinition.name}</h2>
              <p style={{ margin: '4px 0 0', color: 'var(--color-text-secondary)', fontSize: '13px' }}>
                Knowledge, orchestration, and delivery layers are ready to customize.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button
                onClick={handleToggleQualityReviewer}
                className="btn-pal-secondary"
                style={{
                  background: state.hasQualityReviewer ? 'var(--color-success-bg)' : '#fff',
                  color: state.hasQualityReviewer ? 'var(--color-success)' : 'var(--color-text-primary)',
                  fontWeight: 600,
                }}
              >
                {state.hasQualityReviewer ? 'Quality Check: ON' : 'Quality Check: OFF'}
              </button>
              <button onClick={handleSaveWorkflow} className="btn-pal-secondary">Save workflow</button>
              <button onClick={() => showToast('Publish settings opened.')} className="btn-pal-secondary">Publish link</button>
              <button onClick={() => navigate('/first-run/input')} className="btn-pal-primary">Run again</button>
            </div>
          </div>
        </div>

        <div className="pal-canvas-wrapper">
          <div className="pal-canvas-viewport">
            <div style={{ fontSize: '12px', color: 'var(--color-text-muted)', marginBottom: '16px', fontWeight: 500 }}>
              Workflow canvas. Click any node to inspect.
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {visibleNodes.map((node) => (
                <div
                  key={node.id}
                  onClick={() => setSelectedNode(node)}
                  className={`pal-canvas-node ${selectedNode?.id === node.id ? 'selected' : ''}`}
                  style={{ position: 'relative', width: '100%', maxWidth: '540px' }}
                >
                  <div className="pal-node-header">
                    <span className="pal-node-badge">AI</span>
                    <span style={{ color: 'var(--color-text-primary)' }}>{node.name}</span>
                    <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', fontWeight: 400, marginLeft: 'auto' }}>[{node.type}]</span>
                  </div>
                  <div className="pal-node-body">
                    {node.agentRole && <div style={{ color: 'var(--color-accent)', fontWeight: 600, marginBottom: '2px' }}>Role: {node.agentRole}</div>}
                    <div>Config: {node.configSummary}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {selectedNode && (
            <div className="pal-inspector-panel">
              <div className="pal-inspector-header">
                <span className="pal-inspector-title">Node inspector</span>
                <span style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>{selectedNode.type}</span>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: '4px' }}>
                  Node name
                </label>
                <input readOnly value={selectedNode.name} className="pal-input" style={{ fontSize: '13px' }} />
              </div>

              {selectedNode.agentRole && (
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: '4px' }}>
                    Agent persona / system prompt
                  </label>
                  <textarea readOnly value={`You are a ${selectedNode.agentRole} for this expert's branded client experience. Use the knowledge layer, ask only necessary questions, and produce practical client-ready output.`} className="pal-input" style={{ height: '96px', fontSize: '12px' }} />
                </div>
              )}

              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: '4px' }}>
                  Language model
                </label>
                <select disabled className="pal-input" style={{ fontSize: '13px' }}>
                  <option>Claude 3.5 Sonnet (Default)</option>
                  <option>GPT-4o</option>
                </select>
              </div>

              <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)', background: 'var(--color-surface-subtle)', padding: '10px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-surface-card-border)', marginTop: 'auto' }}>
                Progressive disclosure: prompts, models, tools, and publishing settings appear after the first useful result.
              </div>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
};
