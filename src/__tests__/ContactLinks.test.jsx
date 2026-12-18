import React from 'react';
import { render, screen } from '@testing-library/react';
import ContactLinks from '../components/ContactLinks';

describe('ContactLinks', () => {
  test('renders linkedin, github, and email buttons when provided', () => {
    const links = {
      linkedin: 'https://linkedin.com/in/test',
      github: 'https://github.com/test',
      email: 'mailto:test@example.com',
    };
    render(<ContactLinks links={links} />);

    expect(screen.getByRole('link', { name: /linkedin/i })).toHaveAttribute('href', links.linkedin);
    expect(screen.getByRole('link', { name: /github/i })).toHaveAttribute('href', links.github);
    expect(screen.getByRole('link', { name: /email/i })).toHaveAttribute('href', links.email);
  });

  test('renders only provided links', () => {
    const links = { linkedin: 'https://linkedin.com/in/test' };
    render(<ContactLinks links={links} />);

    expect(screen.getByRole('link', { name: /linkedin/i })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /github/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /email/i })).not.toBeInTheDocument();
  });

  test('renders nothing for empty links object', () => {
    render(<ContactLinks links={{}} />);
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });

  test('renders nothing for null links', () => {
    render(<ContactLinks links={null} />);
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });

  test('linkedin button has primary style', () => {
    const links = { linkedin: 'https://linkedin.com/in/test' };
    render(<ContactLinks links={links} />);
    const linkedinBtn = screen.getByRole('link', { name: /linkedin/i });
    expect(linkedinBtn).toHaveClass('contact-btn-primary');
  });

  test('links open in new tab with noopener noreferrer', () => {
    const links = { linkedin: 'https://linkedin.com/in/test' };
    render(<ContactLinks links={links} />);
    const linkedinBtn = screen.getByRole('link', { name: /linkedin/i });
    expect(linkedinBtn).toHaveAttribute('target', '_blank');
    expect(linkedinBtn).toHaveAttribute('rel', 'noopener noreferrer');
  });
});