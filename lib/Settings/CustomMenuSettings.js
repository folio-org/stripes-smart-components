import { useCallback, useMemo } from 'react';
import { useHistory, useLocation } from 'react-router-dom';
import { FormattedMessage } from 'react-intl';
import { omit, uniqueId } from 'lodash';
import { useQuery, useQueryClient } from 'react-query';
import { Field } from 'react-final-form';
import { FieldArray } from 'react-final-form-arrays';

import { DndContext, KeyboardSensor, PointerSensor, closestCenter, useSensor, useSensors } from '@dnd-kit/core';
import { SortableContext, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

import stripesFinalForm from '@folio/stripes-final-form';

import { tenantCustomMenuSectionConfig, useTenantPreferences, useCustomMenus } from '@folio/stripes-core';
import {
  Accordion,
  Button,
  Checkbox,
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

import useCustomMenuShape from './useCustomMenuShape';

const { SCOPE, KEY } = tenantCustomMenuSectionConfig;

// stored value is shaped like { data: [{ module, id, text, link, show }] }.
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

const OMITTED_KEYS = ['createdDate', 'updatedDate', 'metadata', 'customFields'];

// Renders the keys of an object as nested lists, one level of indent per level of depth.
// Arrays are unwound through their first element.
const ObjectKeys = ({ value }) => {
  const obj = Array.isArray(value) ? value[0] : value;
  if (!obj || typeof obj !== 'object') return null;

  const keys = Object.keys(obj).filter(k => !OMITTED_KEYS.includes(k)).sort((a, b) => a.localeCompare(b));
  if (!keys.length) return null;

  return (
    <ul>
      {keys.map(k => (
        <li key={k}>
          {k}
          <ObjectKeys value={obj[k]} />
        </li>
      ))}
    </ul>
  );
};

const required = value => (value?.trim()
  ? undefined
  : <FormattedMessage id="stripes-smart-components.customMenus.required" defaultMessage="Required" />);

// A table row that can be reordered by pointer, or by keyboard via its handle:
// Space lifts the row, arrow keys move it, Space drops it, Escape cancels.
const SortableRow = ({ id, children }) => {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({ id });

  return (
    <tr
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition, position: 'relative', zIndex: isDragging ? 1 : undefined, background: isDragging ? 'var(--bg)' : undefined }}
    >
      <td>
        <button
          type="button"
          ref={setActivatorNodeRef}
          aria-label="Drag to reorder"
          style={{ cursor: 'grab', background: 'none', border: 0, padding: 0, touchAction: 'none' }}
          {...attributes}
          {...listeners}
        >
          <Icon icon="drag-drop" size="small" />
        </button>
      </td>
      {children}
    </tr>
  );
};

// Edits the rows of one menu. All changes (add, edit, reorder, delete) are held in form
// state; nothing is sent to the API until "save" is clicked. stripesFinalForm supplies
// the unsaved-changes prompt when navigating away from a dirty form.
const CustomMenuFormView = ({ menu, onClose, handleSubmit, form, pristine, submitting }) => {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const shapes = useCustomMenuShape(menu.shape);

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
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={({ active, over }) => {
                if (over && active.id !== over.id) {
                  const ids = fields.value.map(r => r.rowId);
                  fields.move(ids.indexOf(active.id), ids.indexOf(over.id));
                }
              }}
            >
              <table id={`custom-menu-list-${menu.id}`} style={{ width: '100%' }}>
                <thead>
                  <tr>
                    <th aria-label="reorder" />
                    <th><FormattedMessage id="stripes-smart-components.customMenus.text" defaultMessage="Text" /></th>
                    <th><FormattedMessage id="stripes-smart-components.customMenus.link" defaultMessage="Link" /></th>
                    <th><FormattedMessage id="stripes-smart-components.customMenus.show" defaultMessage="Show" /></th>
                    <th><FormattedMessage id="stripes-smart-components.actions" defaultMessage="Actions" /></th>
                  </tr>
                </thead>
                <SortableContext items={fields.value.map(r => r.rowId)} strategy={verticalListSortingStrategy}>
                  <tbody>
                    {fields.map((name, index) => (
                      <SortableRow key={fields.value[index].rowId} id={fields.value[index].rowId}>
                        <td>
                          <Field aria-label="text" component={TextField} marginBottom0 name={`${name}.text`} validate={required} />
                        </td>
                        <td>
                          <Field aria-label="link" component={TextField} marginBottom0 name={`${name}.link`} validate={required} />
                        </td>
                        <td>
                          <Field aria-label="show" component={Checkbox} type="checkbox" name={`${name}.show`} />
                        </td>
                        <td>
                          <Button buttonStyle="link" marginBottom0 onClick={() => fields.remove(index)}>
                            <Icon icon="trash"><FormattedMessage id="stripes-core.button.delete" /></Icon>
                          </Button>
                        </td>
                      </SortableRow>
                    ))}
                  </tbody>
                </SortableContext>
              </table>
            </DndContext>
            <Button
              disabled={fields.length >= MAX_ROWS}
              onClick={() => fields.push({ module: menu.module, id: menu.id, text: '', link: '', show: true, rowId: uniqueId('custom-menu-') })}
            >
              <FormattedMessage id="stripes-core.button.new" />
            </Button>

            <div><FormattedMessage id="stripes-smart-components.customLinks.substitutionHelp" /></div>

            {shapes.map(({ prop, record }) => (
              <Accordion
                closedByDefault
                id={`${prop}-accordion`}
                key={prop}
                label={<h3>{prop}</h3>}
              >
                <ObjectKeys value={record} />
              </Accordion>
            ))}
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
