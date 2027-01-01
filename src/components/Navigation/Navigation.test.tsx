import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';

import Navigation from './Navigation';

function setup() {
  const user = userEvent.setup();

  const mediaQuery = Object.assign(new EventTarget(), {
    matches: true,
    media: '(max-width: 48rem)',
  });

  vi.stubGlobal('matchMedia', () => mediaQuery);

  render(
    <>
      <Navigation />
      <main>
        <h1>Page content</h1>
      </main>
    </>,
  );

  const menuButton = screen.getByRole('button', {
    name: 'Open menu',
  });

  return { user, menuButton, mediaQuery };
}

async function openMenu() {
  const { user, menuButton, mediaQuery } = setup();

  await user.click(menuButton);

  expect(menuButton).toHaveAttribute('aria-expanded', 'true');

  return { user, menuButton, mediaQuery };
}

describe('Navigation', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('renders the main navigation with the correct links', () => {
    setup();

    const navigation = screen.getByRole('navigation', {
      name: 'Main navigation',
    });

    const links = within(navigation);

    expect(links.getByRole('link', { name: 'Work' })).toHaveAttribute('href', '#work');
    expect(links.getByRole('link', { name: 'Skills' })).toHaveAttribute('href', '#skills');
    expect(links.getByRole('link', { name: 'About' })).toHaveAttribute('href', '#about');
    expect(links.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '#contact');
  });

  it('opens and closes the mobile menu when the menu button is clicked', async () => {
    const { user, menuButton } = setup();

    expect(menuButton).toHaveAttribute('aria-expanded', 'false');

    await user.click(menuButton);

    expect(menuButton).toHaveAttribute('aria-expanded', 'true');
    expect(menuButton).toHaveAccessibleName('Close menu');

    await user.click(menuButton);

    expect(menuButton).toHaveAttribute('aria-expanded', 'false');
    expect(menuButton).toHaveAccessibleName('Open menu');
  });

  it('closes the mobile menu when a navigation link is selected', async () => {
    const { user, menuButton } = await openMenu();

    await user.click(screen.getByRole('link', { name: 'Work' }));

    expect(menuButton).toHaveAttribute('aria-expanded', 'false');
    expect(menuButton).toHaveAccessibleName('Open menu');
  });

  it('closes the mobile menu and restores focus when Escape is pressed', async () => {
    const { user, menuButton } = await openMenu();

    await user.tab();

    expect(screen.getByRole('link', { name: 'Work' })).toHaveFocus();

    await user.keyboard('{Escape}');

    expect(menuButton).toHaveAttribute('aria-expanded', 'false');
    expect(menuButton).toHaveAccessibleName('Open menu');
    expect(menuButton).toHaveFocus();
  });

  it('closes the mobile menu when clicking outside the navigation', async () => {
    const { user, menuButton } = await openMenu();

    await user.click(screen.getByRole('heading', { name: 'Page content' }));

    expect(menuButton).toHaveAttribute('aria-expanded', 'false');
    expect(menuButton).toHaveAccessibleName('Open menu');
  });

  it('resets the mobile menu when switching between desktop and mobile viewports', async () => {
    const { user, menuButton, mediaQuery } = await openMenu();

    // Switch to desktop
    act(() => {
      mediaQuery.matches = false;

      mediaQuery.dispatchEvent(
        Object.assign(new Event('change'), {
          matches: false,
        }),
      );
    });

    expect(menuButton).toHaveAttribute('aria-expanded', 'false');
    expect(menuButton).toHaveAccessibleName('Open menu');

    // Switch back to mobile
    act(() => {
      mediaQuery.matches = true;

      mediaQuery.dispatchEvent(
        Object.assign(new Event('change'), {
          matches: true,
        }),
      );
    });

    expect(menuButton).toHaveAttribute('aria-expanded', 'false');
    expect(menuButton).toHaveAccessibleName('Open menu');

    // Confirm the menu remains interactive
    await user.click(menuButton);

    expect(menuButton).toHaveAttribute('aria-expanded', 'true');
    expect(menuButton).toHaveAccessibleName('Close menu');
  });
});
