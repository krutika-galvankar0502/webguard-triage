import { useEffect, useState } from 'react';
import { fetchData } from '../api/client.js';

// Loads assets and issues, and keeps track of loading and errors.
// Components don't call the API themselves; they get everything from here.
export function useIssues() {
  const [assets, setAssets] = useState([]);
  const [issues, setIssues] = useState([]);
  const [status, setStatus] = useState('loading'); // 'loading' | 'error' | 'ready'
  const [error, setError] = useState(null);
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
        setError(err.message);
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
