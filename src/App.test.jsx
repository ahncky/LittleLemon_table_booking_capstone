import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from './App.jsx';

async function completeForm() {
  const user = userEvent.setup();
  const timeSelect = screen.getByLabelText(/reservation time/i);
  const firstAvailableTime = [...timeSelect.querySelectorAll('option')]
    .map((option) => option.value)
    .find(Boolean);

  await user.type(screen.getByLabelText(/full name/i), 'Chris Ahn');
  await user.type(screen.getByLabelText(/email/i), 'chris@example.com');
  await user.selectOptions(timeSelect, firstAvailableTime);
  await user.clear(screen.getByLabelText(/number of guests/i));
  await user.type(screen.getByLabelText(/number of guests/i), '4');

  return user;
}

describe('Little Lemon table booking', () => {
  it('renders the reservation page with accessible form controls', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: /reserve a table/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/reservation date/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /reserve table/i })).toBeInTheDocument();
  });

  it('shows validation errors when required information is missing', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /reserve table/i }));

    expect(screen.getByText(/enter the name/i)).toBeInTheDocument();
    expect(screen.getByText(/enter a valid email/i)).toBeInTheDocument();
    expect(screen.getByText(/choose an available reservation time/i)).toBeInTheDocument();
  });

  it('confirms a valid reservation', async () => {
    render(<App />);
    const user = await completeForm();

    await user.click(screen.getByRole('button', { name: /reserve table/i }));

    expect(await screen.findByRole('heading', { name: /your table is reserved/i })).toBeInTheDocument();
    expect(screen.getByText(/chris@example.com/i)).toBeInTheDocument();
  });
});
