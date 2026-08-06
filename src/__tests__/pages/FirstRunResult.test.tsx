import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { FirstRunResultPage } from '../../pages/FirstRunResult';

describe('FirstRunResultPage Component', () => {
  it('renders fallback when no result is present', () => {
    render(
      <MemoryRouter>
        <FirstRunResultPage />
      </MemoryRouter>
    );

    expect(screen.getByText(/No result generated yet/i)).toBeInTheDocument();
  });
});
