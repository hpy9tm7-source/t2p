import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from '../Button';

describe('Button Component', () => {
  it('should render button with label', () => {
    render(<Button onClick={() => {}} label="Click me" />);
    const button = screen.getByRole('button', { name: /click me/i });
    expect(button).toBeInTheDocument();
  });

  it('should call onClick handler when clicked', async () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick} label="Click me" />);
    const button = screen.getByTestId('button');
    await userEvent.click(button);
    expect(handleClick).toHaveBeenCalledOnce();
  });

  it('should be disabled when disabled prop is true', () => {
    render(<Button onClick={() => {}} label="Click me" disabled={true} />);
    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
  });

  it('should not be disabled by default', () => {
    render(<Button onClick={() => {}} label="Click me" />);
    const button = screen.getByRole('button');
    expect(button).not.toBeDisabled();
  });
});
