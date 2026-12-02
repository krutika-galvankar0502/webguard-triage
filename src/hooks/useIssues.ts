import { useEffect, useState } from 'react';
import { fetchData, updateIssueStatus } from '../api/client';
import type { Asset, Issue, IssueStatus } from '../types';
import { STATUS_LABELS } from '../types';

export type LoadStatus = 'loading' | 'error' | 'ready';

// A short message about the last status change, shown as a toast.
export interface Notice {
  type: 'success' | 'error';
  text: string;
}

// Everything the hook gives to the rest of the app.
export interface IssuesState {
  assets: Asset[];
  issues: Issue[];
  status: LoadStatus;
  error: string | null;
  reload: () => void;
  changeStatus: (issueId: string, newStatus: IssueStatus) => Promise<void>;
  savingIds: string[];
  notice: Notice | null;
  dismissNotice: () => void;
}

const NOTICE_HIDE_MS = 5000;

// Loads assets and issues, keeps track of loading and errors,
// and saves status changes. Components don't call the API themselves.
export function useIssues(): IssuesState {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [issues, setIssues] = useState<Issue[]>([]);
  const [status, setStatus] = useState<LoadStatus>('loading');
  const [error, setError] = useState<string | null>(null);
  // Changing this number makes the load effect run again. That is how "Try again" works.
  const [reloadCount, setReloadCount] = useState(0);
  // IDs of issues whose status is being saved right now.
  const [savingIds, setSavingIds] = useState<string[]>([]);
  const [notice, setNotice] = useState<Notice | null>(null);

  useEffect(() => {
    // If the component unmounts before the data arrives, ignore the late response.
    let ignore = false;

    async function load() {
      try {
        const data = await fetchData();
        if (ignore) return;
        setAssets(data.assets);
        setIssues(data.issues);
        setStatus('ready');
      } catch (err) {
        if (ignore) return;
        // A thrown value isn't always an Error, so check before reading .message.
        setError(err instanceof Error ? err.message : 'Something went wrong.');
        setStatus('error');
      }
    }

    load();

    return () => {
      ignore = true;
    };
  }, [reloadCount]);

  // Hide the toast a few seconds after it appears.
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(null), NOTICE_HIDE_MS);
    return () => clearTimeout(timer);
  }, [notice]);

  function reload() {
    setStatus('loading');
    setError(null);
    setReloadCount(reloadCount + 1);
  }

  // Sets one issue's status in state, leaving every other issue as it is.
  function setIssueStatus(issueId: string, newStatus: IssueStatus) {
    setIssues((current) =>
      current.map((issue) =>
        issue.id === issueId ? { ...issue, status: newStatus } : issue,
      ),
    );
  }

  // Optimistic update: show the new status right away, then save it.
  // If saving fails, put the old status back and explain what happened.
  async function changeStatus(issueId: string, newStatus: IssueStatus) {
    const issue = issues.find((item) => item.id === issueId);
    if (!issue || issue.status === newStatus) return;
    // One save per issue at a time keeps the rollback simple and correct.
    if (savingIds.includes(issueId)) return;

    const oldStatus = issue.status;
    setIssueStatus(issueId, newStatus);
    setSavingIds((current) => [...current, issueId]);

    try {
      await updateIssueStatus(issueId, newStatus);
      setNotice({
        type: 'success',
        text: `"${issue.title}" marked as ${STATUS_LABELS[newStatus].toLowerCase()}.`,
      });
    } catch {
      setIssueStatus(issueId, oldStatus); // roll back
      setNotice({
        type: 'error',
        text: `Couldn't save "${issue.title}". It's back to ${STATUS_LABELS[oldStatus].toLowerCase()}.`,
      });
    } finally {
      setSavingIds((current) => current.filter((id) => id !== issueId));
    }
  }

  function dismissNotice() {
    setNotice(null);
  }

  return {
    assets,
    issues,
    status,
    error,
    reload,
    changeStatus,
    savingIds,
    notice,
    dismissNotice,
  };
}
