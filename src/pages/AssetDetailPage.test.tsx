import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { fetchData, updateIssueStatus } from '../api/client';
import { renderApp } from '../test/renderApp';
import { testAssets, testIssues } from '../test/testData';

vi.mock('../api/client', () => ({
  fetchData: vi.fn(),
  updateIssueStatus: vi.fn(),
}));

// Reads the risk score number shown on the asset page.
function riskScoreOnPage() {
  return screen.getByText('Risk score').nextElementSibling?.textContent;
}

describe('Asset detail: changing an issue status', () => {
  beforeEach(() => {
    vi.mocked(fetchData).mockResolvedValue({
      assets: testAssets,
      issues: testIssues,
    });
    vi.mocked(updateIssueStatus).mockReset();
  });

  it('updates the risk score immediately when an issue is resolved', async () => {
    // A save that never finishes proves the screen changed BEFORE the server answered.
    vi.mocked(updateIssueStatus).mockReturnValue(new Promise(() => {}));

    renderApp('/assets/a1');
    await screen.findByRole('heading', { level: 1, name: 'Checkout' });
    expect(riskScoreOnPage()).toBe('15'); // critical 10 + high 5

    const dropdown = screen.getByRole('combobox', {
      name: 'Status',
      description: 'Public /.env file',
    });
    await userEvent.selectOptions(dropdown, 'resolved');

    expect(dropdown).toHaveValue('resolved');
    expect(riskScoreOnPage()).toBe('5'); // only the high issue is left
    expect(updateIssueStatus).toHaveBeenCalledWith('i1', 'resolved');
  });

  it('puts the old status back and explains why when saving fails', async () => {
    vi.mocked(updateIssueStatus).mockRejectedValue(new Error('Server error'));

    renderApp('/assets/a1');
    await screen.findByRole('heading', { level: 1, name: 'Checkout' });

    const dropdown = screen.getByRole('combobox', {
      name: 'Status',
      description: 'Public /.env file',
    });
    await userEvent.selectOptions(dropdown, 'resolved');

    // The message appears, and everything is back to how it was.
    expect(
      await screen.findByText(/Couldn't save "Public \/.env file"/),
    ).toBeInTheDocument();
    expect(dropdown).toHaveValue('open');
    expect(riskScoreOnPage()).toBe('15');
  });
});
