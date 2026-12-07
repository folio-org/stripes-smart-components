import { useCallback, useMemo, useState } from 'react';
import { useHistory, useLocation } from 'react-router-dom';
import { FormattedMessage } from 'react-intl';
import { omit, uniqueId } from 'lodash';
import { useQuery, useQueryClient } from 'react-query';
import { Field } from 'react-final-form';
import { FieldArray } from 'react-final-form-arrays';

import stripesFinalForm from '@folio/stripes-final-form';

import { tenantCustomMenuSectionConfig, useTenantPreferences, useCustomMenus } from '@folio/stripes-core';
import {
  Button,
  Icon,
  Loading,
  NavList,
  NavListItem,
  NavListSection,
  Pane,
  PaneFooter,
  Paneset,
  TextField,
} from '@folio/stripes-components';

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

const MAX_ROWS = 10;

const required = value => (value?.trim()
  ? undefined
  : <FormattedMessage id="stripes-smart-components.customMenus.required" defaultMessage="Required" />);

// Edits the rows of one menu. All changes (add, edit, reorder, delete) are held in form
// state; nothing is sent to the API until "save" is clicked. stripesFinalForm supplies
// the unsaved-changes prompt when navigating away from a dirty form.
const CustomMenuFormView = ({ menu, onClose, handleSubmit, form, pristine, submitting }) => {
  const [dragIndex, setDragIndex] = useState(null);

  const footer = (
    <PaneFooter
      renderStart={
        <Button buttonStyle="default mega" disabled={pristine || submitting} onClick={() => form.reset()}>
          <FormattedMessage id="stripes-core.button.cancel" />
        </Button>
      }
      renderEnd={
        <Button buttonStyle="primary mega" disabled={pristine || submitting} onClick={handleSubmit}>
          <FormattedMessage id="stripes-core.button.save" />
        </Button>
      }
    />
  );

  return (
    <Pane
      defaultWidth="fill"
      id="custom-menu-settings-data"
      paneTitle={`${menu.module}:${menu.id}`}
      dismissible
      onClose={onClose}
      footer={footer}
    >
      <FieldArray name="rows">
        {({ fields }) => (
          <>
            <table id={`custom-menu-list-${menu.id}`} style={{ width: '100%' }}>
              <thead>
                <tr>
                  <th aria-label="reorder" />
                  <th><FormattedMessage id="stripes-smart-components.customMenus.text" defaultMessage="Text" /></th>
                  <th><FormattedMessage id="stripes-smart-components.customMenus.link" defaultMessage="Link" /></th>
                  <th><FormattedMessage id="stripes-smart-components.actions" defaultMessage="Actions" /></th>
                </tr>
              </thead>
              <tbody>
                {fields.map((name, index) => (
                  <tr
                    key={fields.value[index].rowId}
                    draggable={dragIndex !== null}
                    onDragOver={e => e.preventDefault()}
                    onDragEnter={() => {
                      if (dragIndex !== null && dragIndex !== index) {
                        fields.move(dragIndex, index);
                        setDragIndex(index);
                      }
                    }}
                    onDragEnd={() => setDragIndex(null)}
                    onDrop={() => setDragIndex(null)}
                  >
                    <td
                      style={{ cursor: 'grab' }}
                      onMouseDown={() => setDragIndex(index)}
                      onMouseUp={() => setDragIndex(null)}
                    >
                      <Icon icon="drag-drop" size="small" />
                    </td>
                    <td>
                      <Field aria-label="text" component={TextField} marginBottom0 name={`${name}.text`} validate={required} />
                    </td>
                    <td>
                      <Field aria-label="link" component={TextField} marginBottom0 name={`${name}.link`} validate={required} />
                    </td>
                    <td>
                      <Button buttonStyle="link" marginBottom0 onClick={() => fields.remove(index)}>
                        <Icon icon="trash"><FormattedMessage id="stripes-core.button.delete" /></Icon>
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <Button
              disabled={fields.length >= MAX_ROWS}
              onClick={() => fields.push({ module: menu.module, id: menu.id, text: '', link: '', rowId: uniqueId('custom-menu-') })}
            >
              <FormattedMessage id="stripes-core.button.new" />
            </Button>
          </>
        )}
      </FieldArray>
    </Pane>
  );
};

const CustomMenuFormInner = stripesFinalForm({ navigationCheck: true })(CustomMenuFormView);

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

const CustomMenuSettings = () => {
  const history = useHistory();
  const location = useLocation();
  const { isFetching, menus, data, saveData } = useCustomMenuSettings();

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

export default CustomMenuSettings;
