import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { FirstRunPage } from '../../pages/FirstRun';

describe('FirstRunPage Component', () => {
  it('renders outcome cards and recommended marker', () => {
    render(
      <MemoryRouter>
        <FirstRunPage />
      </MemoryRouter>
    );

    expect(screen.getByText(/What should Mindie build from your expertise today\?/i)).toBeInTheDocument();
    expect(screen.getByText(/Turn my expertise into a client-facing AI workflow/i)).toBeInTheDocument();
    expect(screen.getAllByText(/RECOMMENDED PAL PATH/i)[0]).toBeInTheDocument();
  });
});
