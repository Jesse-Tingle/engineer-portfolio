import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Logo from './Logo';

describe('Logo', () => {
  it('renders an image with the correct accessible name', () => {
    render(<Logo />);

    const logo = screen.getByRole('img', {
      name: 'Jesse Tingle',
    });

    expect(logo).toBeInTheDocument();
  });
});
