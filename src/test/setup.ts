// Runs before every test file.
// Adds readable checks like expect(element).toBeInTheDocument().
import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';

// Remove whatever the previous test rendered, so tests don't affect each other.
afterEach(() => cleanup());
