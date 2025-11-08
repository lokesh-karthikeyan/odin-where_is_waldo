import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, useNavigate } from 'react-router-dom';
import Home from '../../../components/Home/Home.jsx';

const mockNavigate = vi.fn()
vi.mock('react-router-dom', async (importActual) => {
  const actual = await importActual()
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  }
})

console.log(Home)

describe('Home Component', () => {
  const user = userEvent.setup();

  beforeEach(() => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    )
    mockNavigate.mockReset();
  })

  it('renders the title and buttons', () => {
    expect(screen.getByText("Where's Waldo?")).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Summer' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Winter' })).toBeInTheDocument();
  })

  it('Shows "Play now!" button after selecting a mode', async () => {
    await user.click(screen.getByRole('button', { name: 'Summer' }));
    expect(screen.getByRole('button', { name: 'Play now!' })).toBeInTheDocument();
  })

  it('navigates to /sunny when "Summer" is selected & "Play now!" is clicked', async () => {
    await user.click(screen.getByRole('button', { name: 'Summer' }));
    await user.click(screen.getByRole('button', { name: 'Play now!' }));
    expect(mockNavigate).toHaveBeenCalledWith('/sunny')
  })

  it('navigates to /winter when "Winter" is selected & "Play now!" is clicked', async () => {
    await user.click(screen.getByRole('button', { name: 'Winter' }));
    await user.click(screen.getByRole('button', { name: 'Play now!' }));
    expect(mockNavigate).toHaveBeenCalledWith('/winter')
  })
})
