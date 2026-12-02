import { useEffect, useState } from 'react';
import { fetchData } from '../api/client';
import type { Asset, Issue } from '../types';

export type LoadStatus = 'loading' | 'error' | 'ready';

// Everything the hook gives to the rest of the app.
export interface IssuesState {
  assets: Asset[];
  issues: Issue[];
  status: LoadStatus;
  error: string | null;
  reload: () => void;
}

// Loads assets and issues, and keeps track of loading and errors.
// Components don't call the API themselves; they get everything from here.
export function useIssues(): IssuesState {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [issues, setIssues] = useState<Issue[]>([]);
  const [status, setStatus] = useState<LoadStatus>('loading');
  const [error, setError] = useState<string | null>(null);
  // Changing this number makes the effect below run again. That is how "Try again" works.
  const [reloadCount, setReloadCount] = useState(0);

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

  function reload() {
    setStatus('loading');
    setError(null);
    setReloadCount(reloadCount + 1);
  }

  return { assets, issues, status, error, reload };
}
