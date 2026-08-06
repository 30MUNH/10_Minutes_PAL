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

    expect(screen.getByText(/Workflow revealed: Mindie built this from your expertise source/i)).toBeInTheDocument();
    expect(screen.getByText(/Knowledge Agent/i)).toBeInTheDocument();
    expect(screen.getByText(/Node inspector/i)).toBeInTheDocument();
  });
});
