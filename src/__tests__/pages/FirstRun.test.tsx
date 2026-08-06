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

    expect(screen.getByText(/What would you like PAL to complete for you today\?/i)).toBeInTheDocument();
    expect(screen.getByText(/Research my market or competitors/i)).toBeInTheDocument();
    expect(screen.getAllByText(/RECOMMENDED GOLDEN PATH/i)[0]).toBeInTheDocument();
  });
});
