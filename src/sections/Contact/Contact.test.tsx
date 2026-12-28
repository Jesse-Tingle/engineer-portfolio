import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';

import Contact from './Contact';

function setup() {
  const user = userEvent.setup();

  const writeText = vi.spyOn(navigator.clipboard, 'writeText');

  render(<Contact />);

  const copyButton = screen.getByRole('button', {
    name: 'Copy email address',
  });

  const status = screen.getByRole('status');

  return { user, writeText, copyButton, status };
}

describe('Contact', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('renders the contact heading', () => {
    render(<Contact />);

    const heading = screen.getByRole('heading', {
      name: /let's talk/i,
      level: 2,
    });

    expect(heading).toBeInTheDocument();
  });

  it('renders the correct email address and mailto link', () => {
    render(<Contact />);

    const emailLink = screen.getByRole('link', {
      name: 'jtingle0@gmail.com',
    });

    expect(emailLink).toHaveAttribute('href', 'mailto:jtingle0@gmail.com');
  });

  it('renders the correct professional profile links', () => {
    render(<Contact />);

    const githubLink = screen.getByRole('link', {
      name: /github/i,
    });

    const linkedinLink = screen.getByRole('link', {
      name: /linkedin/i,
    });

    expect(githubLink).toHaveAttribute('href', 'https://github.com/Jesse-Tingle');
    expect(linkedinLink).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/jesse-tingle/',
    );

    expect(githubLink).toHaveAttribute('target', '_blank');
    expect(linkedinLink).toHaveAttribute('target', '_blank');

    expect(githubLink).toHaveAttribute('rel', 'noopener noreferrer');
    expect(linkedinLink).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('renders an accessible copy button with no initial feedback', () => {
    const { copyButton, status } = setup();

    expect(copyButton).toBeInTheDocument();
    expect(copyButton).toBeEnabled();
    expect(status).toBeEmptyDOMElement();
  });

  it('copies the correct email address to the clipboard', async () => {
    const { user, writeText, copyButton } = setup();

    writeText.mockResolvedValue(undefined);

    await user.click(copyButton);

    expect(writeText).toHaveBeenCalledTimes(1);
    expect(writeText).toHaveBeenCalledWith('jtingle0@gmail.com');
  });

  it('displays a success message after copying the email address', async () => {
    const { user, writeText, copyButton, status } = setup();

    writeText.mockResolvedValue(undefined);

    await user.click(copyButton);

    expect(status).toHaveTextContent('Email copied!');
  });

  it('displays an error message when clipboard access fails', async () => {
    const { user, writeText, copyButton, status } = setup();

    writeText.mockRejectedValue(new Error('Clipboard access denied'));

    await user.click(copyButton);

    expect(status).toHaveTextContent(
      'Unable to copy. Please select the email address manually.',
    );
  });

  it('clears the success message after three seconds', async () => {
    vi.useFakeTimers();

    const { writeText, copyButton, status } = setup();

    writeText.mockResolvedValue(undefined);

    await act(async () => {
      fireEvent.click(copyButton);
    });

    expect(status).toHaveTextContent('Email copied!');

    act(() => {
      vi.advanceTimersByTime(2999);
    });

    expect(status).toHaveTextContent('Email copied!');

    act(() => {
      vi.advanceTimersByTime(1);
    });

    expect(status).toBeEmptyDOMElement();
  });

  it('clears the error message after three seconds', async () => {
    vi.useFakeTimers();

    const { writeText, copyButton, status } = setup();

    writeText.mockRejectedValue(new Error('Clipboard access denied'));

    await act(async () => {
      fireEvent.click(copyButton);
    });

    expect(status).toHaveTextContent(
      'Unable to copy. Please select the email address manually.',
    );

    act(() => {
      vi.advanceTimersByTime(2999);
    });

    expect(status).toHaveTextContent(
      'Unable to copy. Please select the email address manually.',
    );

    act(() => {
      vi.advanceTimersByTime(1);
    });

    expect(status).toBeEmptyDOMElement();
  });

  it('allows users to retry copying after a clipboard failure', async () => {
    const { user, writeText, copyButton, status } = setup();

    writeText
      .mockRejectedValueOnce(new Error('Clipboard access denied'))
      .mockResolvedValueOnce(undefined);

    await user.click(copyButton);

    expect(status).toHaveTextContent(
      'Unable to copy. Please select the email address manually.',
    );

    await user.click(copyButton);

    expect(writeText).toHaveBeenCalledTimes(2);
    expect(status).toHaveTextContent('Email copied!');
  });
});