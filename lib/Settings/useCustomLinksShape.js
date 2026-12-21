import { useQueries } from 'react-query';

import { useOkapiKy } from '@folio/stripes-core';

// `shape` is an array of { path, list, prop }. Each path is fetched and the first item of
// the list at `list` is returned, e.g. { path: '/users?limit=1', list: 'users', prop: 'user' }
// => { prop: 'user', record: <the first user record> }. Results are sorted by `prop`.
const useCustomLinksShape = (shape = []) => {
  const ky = useOkapiKy();

  const results = useQueries(shape.map(s => ({
    queryKey: ['@stripes/smart-components', 'customMenuShape', s.path, s.list],
    queryFn: () => ky(s.path.replace(/^\//, '')).json().then(json => json?.[s.list]?.[0]),
    enabled: Boolean(s.path && s.list),
  })));

  return shape
    .map((s, i) => ({ prop: s.prop, record: results[i]?.data }))
    .filter(r => r.record)
    .sort((a, b) => (a.prop ?? '').localeCompare(b.prop ?? ''));
};

export default useCustomLinksShape;
