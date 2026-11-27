/**
 * Guard the Vercel integrations mounted by the app and the pinned
 * @vercel/speed-insights release.
 *
 * `injectSpeedInsights` remains the root-level entry point in the v2 API,
 * so App.js must keep calling it once when the app mounts. The dependency
 * assertions ensure the resolved lockfile stays on the patched release.
 */
import React from 'react';
import { render, waitFor } from '@testing-library/react';

jest.mock('@vercel/analytics', () => ({ inject: jest.fn() }));
jest.mock('@vercel/speed-insights', () => ({ injectSpeedInsights: jest.fn() }));
jest.mock('./container', () => ({
  About: () => null,
  Footer: () => null,
  Header: () => null,
  Skills: () => null,
  Gallery: () => null,
  Testimonial: () => null,
  Work: () => null,
}));
jest.mock('./components', () => ({ Navbar: () => null }));
jest.mock('./App.scss', () => ({}));

const { inject } = require('@vercel/analytics');
const { injectSpeedInsights } = require('@vercel/speed-insights');
const App = require('./App').default;

describe('App analytics integrations', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('injects analytics and speed insights once on mount', async () => {
    render(<App />);

    await waitFor(() => {
      expect(inject).toHaveBeenCalledTimes(1);
      expect(injectSpeedInsights).toHaveBeenCalledTimes(1);
    });
  });
});

describe('@vercel/speed-insights dependency pin', () => {
  it('resolves the patched 2.1.1 release', () => {
    const pkg = require('../package.json');
    const lock = require('../package-lock.json');

    expect(pkg.dependencies['@vercel/speed-insights']).toBe('^2.1.1');
    expect(lock.packages['node_modules/@vercel/speed-insights'].version).toBe('2.1.1');
  });
});
