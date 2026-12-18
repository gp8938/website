import React from 'react';
import { render, screen } from '@testing-library/react';
import Experience from '../components/Experience';

describe('Experience', () => {
  const jobs = [
    {
      role: 'Senior Engineer',
      company: 'Acme Corp',
      period: 'Jan 2023 – Present',
      description: 'Led the team.',
    },
    {
      role: 'Junior Engineer',
      company: 'Beta Inc',
      period: 'Jun 2021 – Dec 2022',
      description: 'Built features.',
    },
  ];

  test('renders each job with role, company, period, and description', () => {
    render(<Experience jobs={jobs} />);

    expect(screen.getByText('Senior Engineer')).toBeInTheDocument();
    expect(screen.getByText('Acme Corp')).toBeInTheDocument();
    expect(screen.getByText('Jan 2023 – Present')).toBeInTheDocument();
    expect(screen.getByText('Led the team.')).toBeInTheDocument();

    expect(screen.getByText('Junior Engineer')).toBeInTheDocument();
    expect(screen.getByText('Beta Inc')).toBeInTheDocument();
    expect(screen.getByText('Jun 2021 – Dec 2022')).toBeInTheDocument();
    expect(screen.getByText('Built features.')).toBeInTheDocument();
  });

  test('renders jobs as article elements', () => {
    render(<Experience jobs={jobs} />);
    const articles = screen.getAllByRole('article');
    expect(articles).toHaveLength(2);
  });

  test('renders nothing for empty jobs array', () => {
    render(<Experience jobs={[]} />);
    expect(screen.queryByRole('article')).not.toBeInTheDocument();
  });
});