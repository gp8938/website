import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';
import profile from '../data/profile';

describe('App', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
    // Reset matchMedia mock
    window.matchMedia = jest.fn().mockImplementation((query) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: jest.fn(),
      removeListener: jest.fn(),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn(),
    }));
  });

  test('renders the profile name and key sections', () => {
    render(<App />);

    expect(screen.getByRole('heading', { level: 1, name: `Hello, I'm ${profile.name}!` })).toBeInTheDocument();
    expect(screen.getByText(profile.about)).toBeInTheDocument();

    // Section headings
    expect(screen.getByRole('heading', { level: 2, name: 'Skills' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Experience' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Education' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Certifications' })).toBeInTheDocument();
  });

  test('renders content sourced from profile data', () => {
    render(<App />);

    // A skill from profile
    expect(screen.getByText(profile.skills[0])).toBeInTheDocument();

    // Current role/company
    expect(screen.getByText(profile.experience[0].role)).toBeInTheDocument();
    expect(screen.getAllByText(profile.experience[0].company).length).toBeGreaterThan(0);

    // Education
    expect(screen.getByText(profile.education[0].degree)).toBeInTheDocument();

    // Certification
    expect(screen.getByText(profile.certifications[0].name)).toBeInTheDocument();

    // Contact link
    const linkedin = screen.getByRole('link', { name: /linkedin/i });
    expect(linkedin).toHaveAttribute('href', profile.links.linkedin);
  });

  test('toggles theme when the theme button is clicked', async () => {
    const user = userEvent.setup();
    render(<App />);

    const button = screen.getByRole('button', { name: /toggle theme/i });
    // initial theme defaults to dark
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    await user.click(button);
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
  });

  test('persists theme preference to localStorage', async () => {
    const user = userEvent.setup();
    render(<App />);

    const button = screen.getByRole('button', { name: /toggle theme/i });
    await user.click(button);
    expect(localStorage.getItem('theme')).toBe('light');

    // Re-render and verify theme is restored
    const { unmount } = render(<App />);
    unmount();
    render(<App />);
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
  });

  test('completes typing effect instantly when prefers-reduced-motion is set', () => {
    // Mock matchMedia to return matches: true
    window.matchMedia = jest.fn().mockImplementation((query) => ({
      matches: query === '(prefers-reduced-motion: reduce)',
      media: query,
      onchange: null,
      addListener: jest.fn(),
      removeListener: jest.fn(),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn(),
    }));

    render(<App />);

    // The full tagline should be displayed immediately (no typing animation)
    expect(screen.getByText(profile.tagline)).toBeInTheDocument();
  });

  test('applies fade-in visible class immediately when prefers-reduced-motion is set', () => {
    window.matchMedia = jest.fn().mockImplementation((query) => ({
      matches: query === '(prefers-reduced-motion: reduce)',
      media: query,
      onchange: null,
      addListener: jest.fn(),
      removeListener: jest.fn(),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn(),
    }));

    render(<App />);

    // All fade-in wrappers should be immediately visible (no animation)
    const fadeInElements = document.querySelectorAll('.fade-in');
    expect(fadeInElements.length).toBeGreaterThan(0);
    fadeInElements.forEach((el) => expect(el).toHaveClass('visible'));
    expect(screen.getByRole('heading', { level: 2, name: 'Skills' })).toBeInTheDocument();
  });
});
