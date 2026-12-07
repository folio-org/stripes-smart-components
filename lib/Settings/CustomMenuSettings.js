import { useCallback } from 'react';
import { useHistory, useLocation } from 'react-router-dom';
import { FormattedMessage } from 'react-intl';
import { omit, uniqueId } from 'lodash';
import { useQuery, useQueryClient } from 'react-query';

import { tenantCustomMenuSectionConfig, useTenantPreferences, useCustomMenus } from '@folio/stripes-core';
import {
  Loading,
  NavList,
  NavListItem,
  NavListSection,
  Pane,
  Paneset,
} from '@folio/stripes-components';

import EditableList from '../EditableList';

const { SCOPE, KEY } = tenantCustomMenuSectionConfig;

// stored value is shaped like { data: [{ module, id, text, link }] }.
// rows get a transient `rowId` so EditableList can tell otherwise-similar entries apart;
// it is stripped again before saving.
const withRowIds = (data = []) => data.map(d => ({ ...d, rowId: uniqueId('custom-menu-') }));

export const useCustomMenuSettings = () => {
  const { getTenantPreference, setTenantPreference } = useTenantPreferences();

  const menus = useCustomMenus();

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

const CustomMenuSettings = () => {
  const history = useHistory();
  const location = useLocation();
  const { isFetching, menus, data, saveData } = useCustomMenuSettings();

  // the selected menu is kept in the query string, e.g. ?menu=@folio/users:details
  const selected = new URLSearchParams(location.search).get('menu');
  const menuKey = m => `${m.module}:${m.id}`;
  const selectedMenu = menus.find(m => menuKey(m) === selected);

  if (isFetching) {
    return <Loading />;
  }

  const inSelected = d => d.module === selectedMenu.module && d.id === selectedMenu.id;

  // EditableList only hands back the edited item, so merge it into the full list by rowId.
  const onUpdate = item => saveData(current => current.map(d => (d.rowId === item.rowId ? item : d)));
  const onCreate = item => saveData(current => [
    ...current,
    { ...item, module: selectedMenu.module, id: selectedMenu.id, rowId: uniqueId('custom-menu-') },
  ]);
  const onDelete = item => saveData(current => current.filter(d => d.rowId !== item.rowId));

  // the selected menu's rows were reordered; put them in that order, leaving other menus' rows where they are.
  const onReorder = (ordered) => {
    saveData((current) => {
      const queue = [...ordered];
      return current.map(d => (inSelected(d) ? queue.shift() : d));
    });
  };


  console.log({ menus })
  return (
    <Paneset id="custom-menu-settings">
      <Pane
        defaultWidth="30%"
        id="custom-menu-settings-menus"
        paneTitle={<FormattedMessage id="stripes-smart-components.customMenus.menus" defaultMessage="Menus" />}
      >
        <NavList>
          <NavListSection>
            {menus.map(m => (
              <NavListItem
                key={menuKey(m)}
                to={{ pathname: location.pathname, search: `?menu=${encodeURIComponent(menuKey(m))}` }}
                isActive={selected === menuKey(m)}
              >
                {menuKey(m)}
              </NavListItem>
            ))}
          </NavListSection>
        </NavList>
      </Pane>
      <Pane
        defaultWidth="fill"
        id="custom-menu-settings-data"
        paneTitle={selectedMenu ? menuKey(selectedMenu) : ''}
        dismissible={!!selectedMenu}
        onClose={() => history.push(location.pathname)}
      >
        {selectedMenu &&
          <EditableList
            contentData={data.filter(inSelected)}
            nameKey="text"
            visibleFields={['text', 'link']}
            columnMapping={{
              text: <FormattedMessage id="stripes-smart-components.customMenus.text" defaultMessage="Text" />,
              link: <FormattedMessage id="stripes-smart-components.customMenus.link" defaultMessage="Link" />,
            }}
            createButtonLabel={<FormattedMessage id="stripes-core.button.new" />}
            label={menuKey(selectedMenu)}
            onCreate={onCreate}
            onUpdate={onUpdate}
            onDelete={onDelete}
            onReorder={onReorder}
            reorderable
            onSubmit={() => {}}
            id={`custom-menu-list-${selectedMenu.id}`}
          />
        }
      </Pane>
    </Paneset>
  );
};

export default CustomMenuSettings;
