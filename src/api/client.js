import data from '../mock/data.json';

const ONE_DAY_MS = 24 * 60 * 60 * 1000;

// Pretend to be a slow network.
function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Random delay between 300 and 800 ms.
function randomDelay() {
  return 300 + Math.random() * 500;
}

// Add ?fail=1 (loading fails) or ?fail=save (saving fails) to the URL to see error states.
function getFailMode() {
  return new URLSearchParams(window.location.search).get('fail');
}

export async function fetchData() {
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

  return { assets: data.assets, issues };
}

export async function updateIssueStatus(issueId, newStatus) {
  await wait(randomDelay());

  if (getFailMode() === 'save') {
    throw new Error('Could not save the status change.');
  }

  return { id: issueId, status: newStatus };
}
