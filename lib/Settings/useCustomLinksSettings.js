import { useCallback } from 'react';
import { omit, uniqueId } from 'lodash';
import { useQuery, useQueryClient } from 'react-query';

import { tenantCustomLinksSectionConfig, useTenantPreferences, useCustomLinks } from '@folio/stripes-core';

const { SCOPE, KEY } = tenantCustomLinksSectionConfig;

// stored value is shaped like { data: [{ module, id, text, link, show }] }.
// rows get a transient `rowId` so EditableList can tell otherwise-similar entries apart;
// it is stripped again before saving.
const withRowIds = (data = []) => data.map(d => ({ ...d, rowId: uniqueId('custom-menu-') }));

export const useCustomLinksSettings = () => {
  const { getTenantPreference, setTenantPreference } = useTenantPreferences();

  const menus = useCustomLinks();

  const queryClient = useQueryClient();

  const { isFetching, data } = useQuery(
    ['@stripes/core', SCOPE, KEY],
    () => getTenantPreference({ scope: SCOPE, key: KEY }).then(value => withRowIds(value?.data)),
  );

  // `update` receives the current list and returns the list to save; the result is
  // written to the query cache so later changes, and re-renders, build on it.
  const saveData = useCallback(async (update) => {
    const queryKey = ['@stripes/core', SCOPE, KEY];
    const newData = update(queryClient.getQueryData(queryKey) ?? data);
    queryClient.setQueryData(queryKey, newData);
    await setTenantPreference({
      scope: SCOPE,
      key: KEY,
      value: { data: newData.map(d => omit(d, 'rowId')) },
    });
  }, [data, queryClient, setTenantPreference]);

  return {
    data,
    isFetching,
    menus,
    saveData,
  };
};

export default useCustomLinksSettings;
