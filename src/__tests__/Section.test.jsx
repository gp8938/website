import React from 'react';
import { render, screen } from '@testing-library/react';
import Section from '../components/Section';

describe('Section', () => {
  test('renders title as h2 and children in section-body', () => {
    render(
      <Section title="About Me">
        <p>Test content</p>
      </Section>
    );

    expect(screen.getByRole('heading', { level: 2, name: 'About Me' })).toBeInTheDocument();
    expect(screen.getByText('Test content')).toBeInTheDocument();
    expect(screen.getByRole('region').className).toContain('section');
  });

  test('renders without children', () => {
    render(<Section title="Empty" />);
    expect(screen.getByRole('heading', { level: 2, name: 'Empty' })).toBeInTheDocument();
  });
});