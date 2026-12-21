import { QueryClient, QueryClientProvider } from 'react-query';

import { renderHook, waitFor } from '@folio/jest-config-stripes/testing-library/react';
import { useOkapiKy } from '@folio/stripes-core';

import useCustomLinksShape from './useCustomLinksShape';

const wrapper = ({ children }) => (
  <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
    {children}
  </QueryClientProvider>
);

describe('useCustomLinksShape', () => {
  const responses = {
    'users?limit=1': { users: [{ id: 'u1' }, { id: 'u2' }] },
    'groups?limit=1': { usergroups: [{ id: 'g1' }] },
  };
  const ky = jest.fn(path => ({ json: () => Promise.resolve(responses[path]) }));

  beforeEach(() => {
    ky.mockClear();
    useOkapiKy.mockReturnValue(ky);
  });

  it('returns an empty array for an empty shape', () => {
    const { result } = renderHook(() => useCustomLinksShape(), { wrapper });

    expect(result.current).toEqual([]);
    expect(ky).not.toHaveBeenCalled();
  });

  it('fetches each path without its leading slash and returns the first list item', async () => {
    const shape = [{ path: '/users?limit=1', list: 'users', prop: 'user' }];

    const { result } = renderHook(() => useCustomLinksShape(shape), { wrapper });

    await waitFor(() => expect(result.current).toHaveLength(1));
    expect(ky).toHaveBeenCalledWith('users?limit=1');
    expect(result.current).toEqual([{ prop: 'user', record: { id: 'u1' } }]);
  });

  it('sorts results by prop', async () => {
    const shape = [
      { path: '/users?limit=1', list: 'users', prop: 'user' },
      { path: '/groups?limit=1', list: 'usergroups', prop: 'group' },
    ];

    const { result } = renderHook(() => useCustomLinksShape(shape), { wrapper });

    await waitFor(() => expect(result.current).toHaveLength(2));
    expect(result.current.map(r => r.prop)).toEqual(['group', 'user']);
  });

  it('omits entries whose list is missing from the response', async () => {
    const shape = [
      { path: '/users?limit=1', list: 'nope', prop: 'bad' },
      { path: '/groups?limit=1', list: 'usergroups', prop: 'group' },
    ];

    const { result } = renderHook(() => useCustomLinksShape(shape), { wrapper });

    await waitFor(() => expect(result.current).toHaveLength(1));
    expect(result.current[0].prop).toBe('group');
  });

  it('does not fetch entries without a path or list', () => {
    const shape = [{ list: 'users', prop: 'a' }, { path: '/users?limit=1', prop: 'b' }];

    const { result } = renderHook(() => useCustomLinksShape(shape), { wrapper });

    expect(ky).not.toHaveBeenCalled();
    expect(result.current).toEqual([]);
  });
});
