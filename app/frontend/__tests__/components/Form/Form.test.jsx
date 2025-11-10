import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import Form from '../../../components/Form/Form';

vi.mock('../../../components/Form/GenerateZoomedImage.jsx', () => ({
  default: vi.fn(() => Promise.resolve('mocked-image-url')),
}));

global.fetch = vi.fn();

describe('Form component with userEvent', () => {
  const mockData = { x: 100, y: 200, tag: 'person' };
  const mockCharacters = {
    Alice: { status: 'unfound' },
    Bob: { status: 'found' },
  };

  const mockOnClose = vi.fn();
  const mockHandleStatusChange = vi.fn((cb) =>
    cb({
      Alice: { status: 'unfound' },
      Bob: { status: 'found' },
    })
  );
  const mockFlash = vi.fn();
  const mockHandleGameOver = vi.fn();

  beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.clearAllMocks();
  });

  it('renders the form and shows the zoomed image', async () => {
    render(
      <Form
        data={mockData}
        onClose={mockOnClose}
        characters={mockCharacters}
        handleStatusChange={mockHandleStatusChange}
        handleFlashMessage={mockFlash}
      />
    );

    expect(await screen.findByAltText('Zoomed view')).toBeInTheDocument();
    expect(screen.getByText('Which character did you find?')).toBeInTheDocument();
  });

  it('submits a correct selection', async () => {
    try {
      const user = userEvent.setup();

      fetch.mockResolvedValueOnce({
        ok: true,
        status: 200,
        json: () => Promise.resolve({ correct: true }),
      });

      render(
        <Form
          data={mockData}
          onClose={mockOnClose}
          characters={mockCharacters}
          handleStatusChange={mockHandleStatusChange}
          handleFlashMessage={mockFlash}
          handleGameOver={mockHandleGameOver}
        />
      );

      await screen.findByAltText('Zoomed view');
      await user.click(screen.getByLabelText('Alice'));
      await user.click(screen.getByText('Submit'));

      await waitFor(() => {
        expect(fetch).toHaveBeenCalledWith('/api/v1/characters/validate', expect.any(Object));
        expect(mockHandleStatusChange).toHaveBeenCalled();
        expect(mockFlash).toHaveBeenCalledWith('Correct! You found Alice', 'green');
        expect(mockOnClose).toHaveBeenCalled();
      });
    } catch (error) {
      console.error('Caught error:', error);
      handleFlashMessage('Server error. Please try again.', 'red');
    }
  });

  it('handles incorrect answer and temporary message', async () => {
    const user = userEvent.setup();
    fetch.mockResolvedValueOnce({
      json: async () => ({ correct: false }),
    });

    render(
      <Form
        data={mockData}
        onClose={mockOnClose}
        characters={mockCharacters}
        handleStatusChange={mockHandleStatusChange}
        handleFlashMessage={mockFlash}
      />
    );

    await screen.findByAltText('Zoomed view');
    await user.click(screen.getByLabelText('Alice'));
    await user.click(screen.getByText('Submit'));

    await waitFor(() => {
      expect(mockFlash).toHaveBeenCalledWith('Incorrect location for Alice', 'red');
    });
  });

  it('handles server error gracefully', async () => {
    const user = userEvent.setup();
    fetch.mockRejectedValueOnce(new Error('Network error'));

    render(
      <Form
        data={mockData}
        onClose={mockOnClose}
        characters={mockCharacters}
        handleStatusChange={mockHandleStatusChange}
        handleFlashMessage={mockFlash}
      />
    );

    await screen.findByAltText('Zoomed view');
    await user.click(screen.getByLabelText('Alice'));
    await user.click(screen.getByText('Submit'));

    await waitFor(() => {
      expect(mockFlash).toHaveBeenCalledWith('Server error. Please try again.', 'red');
    });
  });

  it('triggers close on cancel button click', async () => {
    const user = userEvent.setup();
    render(
      <Form
        data={mockData}
        onClose={mockOnClose}
        characters={mockCharacters}
        handleStatusChange={mockHandleStatusChange}
        handleFlashMessage={mockFlash}
      />
    );

    await screen.findByAltText('Zoomed view');
    await user.click(screen.getByText('Cancel'));

    expect(mockOnClose).toHaveBeenCalled();
  });
});
