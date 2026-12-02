import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { fetchData } from '../api/client';
import { renderApp } from '../test/renderApp';
import { testAssets, testIssues } from '../test/testData';

// Replace the fake API with test doubles we control.
// Everything else (hook, Context, pages, components) is the real code.
vi.mock('../api/client', () => ({
  fetchData: vi.fn(),
  updateIssueStatus: vi.fn(),
}));

describe('Dashboard', () => {
  beforeEach(() => {
    vi.mocked(fetchData).mockReset();
  });

  it('shows a loading message, then the assets table', async () => {
    vi.mocked(fetchData).mockResolvedValue({
      assets: testAssets,
      issues: testIssues,
    });

    renderApp('/');

    // 1. Right away: the loading message.
    expect(screen.getByText('Loading scan results…')).toBeInTheDocument();

    // 2. After the data arrives: the table, riskiest asset first.
    const table = await screen.findByRole('table');
    const rows = within(table).getAllByRole('row');
    expect(rows[1]).toHaveTextContent('Checkout'); // rows[0] is the header row
    expect(rows[2]).toHaveTextContent('Blog');
  });

  it('shows an error, and "Try again" loads the data', async () => {
    vi.mocked(fetchData)
      .mockRejectedValueOnce(new Error('Could not load scan results.')) // 1st call fails
      .mockResolvedValueOnce({ assets: testAssets, issues: testIssues }); // 2nd call works

    renderApp('/');

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Could not load scan results.',
    );

    await userEvent.click(screen.getByRole('button', { name: 'Try again' }));

    expect(await screen.findByRole('table')).toBeInTheDocument();
    expect(fetchData).toHaveBeenCalledTimes(2);
  });

  it('shows a message when no asset matches the filters', async () => {
    vi.mocked(fetchData).mockResolvedValue({
      assets: testAssets,
      issues: testIssues,
    });

    renderApp('/');
    await screen.findByRole('table');

    // Only Checkout has a critical issue.
    await userEvent.selectOptions(
      screen.getByLabelText('Severity'),
      'critical',
    );
    expect(screen.getByText('Showing 1 of 2 assets')).toBeInTheDocument();

    // Nothing has a "medium" issue.
    await userEvent.selectOptions(screen.getByLabelText('Severity'), 'medium');
    expect(
      screen.getByText('No assets match your filters'),
    ).toBeInTheDocument();
  });
});
