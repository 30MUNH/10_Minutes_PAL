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

    expect(screen.getByText(/Give Mindie one source of expertise/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText('https://your-site.com/framework')).toBeInTheDocument();
    expect(screen.getByText(/Fill Video Brand Academy/i)).toBeInTheDocument();
  });

  it('validates empty URL submission', () => {
    render(
      <MemoryRouter>
        <FirstRunInputPage />
      </MemoryRouter>
    );

    const submitBtn = screen.getByText(/Build with Mindie/i);
    fireEvent.click(submitBtn);

    expect(screen.getByText(/Please enter a framework, SOP, or offer URL/i)).toBeInTheDocument();
  });

  it('fills sample data when sample button clicked', () => {
    render(
      <MemoryRouter>
        <FirstRunInputPage />
      </MemoryRouter>
    );

    const sampleBtn = screen.getByText(/Fill Video Brand Academy/i);
    fireEvent.click(sampleBtn);

    const input = screen.getByPlaceholderText('https://your-site.com/framework') as HTMLInputElement;
    expect(input.value).toBe('https://videobrandacademy.com');
  });
});
