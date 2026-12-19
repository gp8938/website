import React from 'react';
import { render, screen } from '@testing-library/react';
import Certifications from '../components/Certifications';

describe('Certifications', () => {
  const certifications = [
    { name: 'AWS Certified Solutions Architect', issuer: 'Amazon Web Services', year: '2025' },
    { name: 'Azure Security Engineer', issuer: 'Microsoft', year: '2022' },
  ];

  test('renders each certification with name, issuer, and year', () => {
    render(<Certifications certifications={certifications} />);

    expect(screen.getByText('AWS Certified Solutions Architect')).toBeInTheDocument();
    expect(screen.getByText('Amazon Web Services · 2025')).toBeInTheDocument();
    expect(screen.getByText('Azure Security Engineer')).toBeInTheDocument();
    expect(screen.getByText('Microsoft · 2022')).toBeInTheDocument();
  });

  test('renders certifications as list items', () => {
    render(<Certifications certifications={certifications} />);
    const items = screen.getAllByRole('listitem');
    expect(items).toHaveLength(2);
  });

  test('renders nothing for empty certifications array', () => {
    render(<Certifications certifications={[]} />);
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });
});