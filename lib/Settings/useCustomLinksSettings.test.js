import { QueryClient, QueryClientProvider } from 'react-query';

import { act, renderHook, waitFor } from '@folio/jest-config-stripes/testing-library/react';
import { useCustomLinks, useTenantPreferences } from '@folio/stripes-core';

import useCustomLinksSettings from './useCustomLinksSettings';

jest.mock('@folio/stripes-core', () => ({
  tenantCustomLinksSectionConfig: { SCOPE: 'stripes-core.prefs.manage', KEY: 'tenantCustomLinksSection' },
  useCustomLinks: jest.fn(() => []),
  useTenantPreferences: jest.fn(),
}));

const SCOPE = 'stripes-core.prefs.manage';
const KEY = 'tenantCustomLinksSection';

const getTenantPreference = jest.fn();
const setTenantPreference = jest.fn();

const wrapper = ({ children }) => (
  <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
    {children}
  </QueryClientProvider>
);

const stored = [
  { module: '@folio/users', id: 'details', text: 'a', link: '/a', show: true },
  { module: '@folio/users', id: 'search', text: 'b', link: '/b', show: false },
];

describe('useCustomLinksSettings', () => {
  beforeEach(() => {
    getTenantPreference.mockReset().mockResolvedValue({ data: stored });
    setTenantPreference.mockReset().mockResolvedValue({});
    useTenantPreferences.mockReturnValue({ getTenantPreference, setTenantPreference });
  });

  it('reads the tenant preference and adds a transient rowId to each row', async () => {
    const { result } = renderHook(() => useCustomLinksSettings(), { wrapper });

    await waitFor(() => expect(result.current.isFetching).toBe(false));

    expect(getTenantPreference).toHaveBeenCalledWith({ scope: SCOPE, key: KEY });
    expect(result.current.data).toHaveLength(2);
    expect(result.current.data[0]).toMatchObject(stored[0]);
    expect(result.current.data[0].rowId).toBeDefined();
    expect(result.current.data[0].rowId).not.toEqual(result.current.data[1].rowId);
  });

  it('returns the current module\'s links as menus', async () => {
    const menus = [{ id: 'details' }];
    useCustomLinks.mockReturnValue(menus);

    const { result } = renderHook(() => useCustomLinksSettings(), { wrapper });

    await waitFor(() => expect(result.current.isFetching).toBe(false));
    expect(result.current.menus).toBe(menus);
  });

  it('saveData saves the updated list without rowId', async () => {
    const { result } = renderHook(() => useCustomLinksSettings(), { wrapper });
    await waitFor(() => expect(result.current.isFetching).toBe(false));

    await act(() => result.current.saveData(rows => rows.filter(r => r.id === 'search')));

    expect(setTenantPreference).toHaveBeenCalledWith({
      scope: SCOPE,
      key: KEY,
      value: { data: [stored[1]] },
    });
  });
});
