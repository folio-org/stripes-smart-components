import { useMemo } from 'react';
import { useHistory, useLocation } from 'react-router-dom';
import { FormattedMessage } from 'react-intl';

import stripesFinalForm from '@folio/stripes-final-form';

import {
  Loading,
  NavList,
  NavListItem,
  NavListSection,
  Pane,
  Paneset,
} from '@folio/stripes-components';

import CustomLinksFormView from './CustomLinksFormView';
import useCustomLinksSettings from './useCustomLinksSettings';

const CustomMenuFormInner = stripesFinalForm({ navigationCheck: true })(CustomLinksFormView);

// initialValues must be referentially stable, or the form re-initializes and discards edits on every render.
const CustomMenuForm = ({ menu, rows, onSave, onClose }) => {
  const initialValues = useMemo(() => ({ rows }), [rows]);
  return (
    <CustomMenuFormInner
      initialValues={initialValues}
      menu={menu}
      onClose={onClose}
      onSubmit={values => onSave(values.rows)}
    />
  );
};

const CustomLinksSettings = () => {
  const history = useHistory();
  const location = useLocation();
  const { isFetching, menus, data, saveData } = useCustomLinksSettings();

  // the selected menu is kept in the query string, e.g. ?menu=@folio/users:details
  const selected = new URLSearchParams(location.search).get('menu');
  const menuKey = m => `${m.module}:${m.id}`;
  const selectedMenu = menus.find(m => menuKey(m) === selected);

  const rows = useMemo(
    () => (selectedMenu ? (data ?? []).filter(d => d.module === selectedMenu.module && d.id === selectedMenu.id) : []),
    [data, selectedMenu],
  );

  if (isFetching) {
    return <Loading />;
  }

  const inSelected = d => d.module === selectedMenu.module && d.id === selectedMenu.id;

  // replace the selected menu's rows with the edited ones, leaving other menus' rows where they are.
  const onSave = rows => saveData(current => [...current.filter(d => !inSelected(d)), ...rows]);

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
      {selectedMenu &&
        <CustomMenuForm
          key={menuKey(selectedMenu)}
          menu={selectedMenu}
          rows={rows}
          onSave={onSave}
          onClose={() => history.push(location.pathname)}
        />
      }
    </Paneset>
  );
};

export default CustomLinksSettings;
