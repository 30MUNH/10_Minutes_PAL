import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { FirstRunInputPage } from '../../pages/FirstRunInput';

describe('FirstRunInputPage Component', () => {
  it('renders form and sample buttons', () => {
    render(
      <MemoryRouter>
        <FirstRunInputPage />
      </MemoryRouter>
    );

    expect(screen.getByText(/Research My Market or Competitors/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText('https://example.com')).toBeInTheDocument();
    expect(screen.getByText(/Fill AcmeCloud/i)).toBeInTheDocument();
  });

  it('validates empty URL submission', () => {
    render(
      <MemoryRouter>
        <FirstRunInputPage />
      </MemoryRouter>
    );

    const submitBtn = screen.getByText(/Start Multi-Agent Research Run/i);
    fireEvent.click(submitBtn);

    expect(screen.getByText(/Please enter a valid company URL/i)).toBeInTheDocument();
  });

  it('fills sample data when sample button clicked', () => {
    render(
      <MemoryRouter>
        <FirstRunInputPage />
      </MemoryRouter>
    );

    const sampleBtn = screen.getByText(/Fill AcmeCloud/i);
    fireEvent.click(sampleBtn);

    const input = screen.getByPlaceholderText('https://example.com') as HTMLInputElement;
    expect(input.value).toBe('https://acmecloud.io');
  });
});
