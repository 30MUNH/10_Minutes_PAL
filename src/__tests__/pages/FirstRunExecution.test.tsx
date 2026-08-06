import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { FirstRunExecutionPage } from '../../pages/FirstRunExecution';

describe('FirstRunExecutionPage Component', () => {
  it('renders execution steps and cancel button', () => {
    render(
      <MemoryRouter>
        <FirstRunExecutionPage />
      </MemoryRouter>
    );

    expect(screen.getByText(/PAL Multi-Agent Workflow Execution/i)).toBeInTheDocument();
    expect(screen.getByText(/Cancel Run/i)).toBeInTheDocument();
    expect(screen.getByText(/Website Signal Extractor/i)).toBeInTheDocument();
  });
});
