import { FormattedMessage } from 'react-intl';
import { uniqueId } from 'lodash';
import { Field } from 'react-final-form';
import { FieldArray } from 'react-final-form-arrays';

import { DndContext, KeyboardSensor, PointerSensor, closestCenter, useSensor, useSensors } from '@dnd-kit/core';
import { SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable';

import {
  Accordion,
  Button,
  Checkbox,
  Icon,
  Pane,
  PaneFooter,
  TextField,
} from '@folio/stripes-components';

import ObjectKeys from './ObjectKeys';
import SortableRow from './SortableRow';
import useCustomLinksShape from './useCustomLinksShape';

const MAX_ROWS = 10;

const OMITTED_KEYS = ['createdDate', 'updatedDate', 'metadata', 'customFields'];

const required = value => (value?.trim()
  ? undefined
  : <FormattedMessage id="stripes-smart-components.customMenus.required" defaultMessage="Required" />);

// Edits the rows of one menu. All changes (add, edit, reorder, delete) are held in form
// state; nothing is sent to the API until "save" is clicked. stripesFinalForm supplies
// the unsaved-changes prompt when navigating away from a dirty form.
const CustomLinksFormView = ({ menu, onClose, handleSubmit, form, pristine, submitting }) => {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const shapes = useCustomLinksShape(menu.shape);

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

export default CustomLinksFormView;
