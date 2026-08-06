import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { WorkflowRevealPage } from '../../pages/WorkflowReveal';

describe('WorkflowRevealPage Component', () => {
  it('renders workflow nodes and inspector', () => {
    render(
      <MemoryRouter>
        <WorkflowRevealPage />
      </MemoryRouter>
    );

    expect(screen.getByText(/Workflow Revealed: PAL created this automatically/i)).toBeInTheDocument();
    expect(screen.getByText(/Website Research Agent/i)).toBeInTheDocument();
    expect(screen.getByText(/Node Inspector/i)).toBeInTheDocument();
  });
});
