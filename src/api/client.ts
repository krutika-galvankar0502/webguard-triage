import data from '../mock/data.json';
import type { Asset, Issue, IssueStatus } from '../types';

const ONE_DAY_MS = 24 * 60 * 60 * 1000;

// What fetchData() returns.
export interface ScanData {
  assets: Asset[];
  issues: Issue[];
}

// Pretend to be a slow network.
function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Random delay between 300 and 800 ms.
function randomDelay(): number {
  return 300 + Math.random() * 500;
}

// Add ?fail=1 (loading fails) or ?fail=save (saving fails) to the URL to see error states.
function getFailMode(): string | null {
  return new URLSearchParams(window.location.search).get('fail');
}

export async function fetchData(): Promise<ScanData> {
  await wait(randomDelay());

  if (getFailMode() === '1') {
    throw new Error('Could not load scan results. Please try again.');
  }

  // The mock data stores "daysAgo" instead of a fixed date,
  // so issues don't all become overdue as time passes.
  const issues = data.issues.map((issue) => ({
    ...issue,
    discoveredAt: new Date(
      Date.now() - issue.daysAgo * ONE_DAY_MS,
    ).toISOString(),
  }));

  // JSON files only know "string", not our exact unions like Severity,
  // so we tell TypeScript the data matches our types.
  return { assets: data.assets as Asset[], issues: issues as Issue[] };
}

export async function updateIssueStatus(
  issueId: string,
  newStatus: IssueStatus,
): Promise<{ id: string; status: IssueStatus }> {
  await wait(randomDelay());

  if (getFailMode() === 'save') {
    throw new Error('Could not save the status change.');
  }

  return { id: issueId, status: newStatus };
}
