import { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { FormattedDate, FormattedMessage } from 'react-intl';
import { Link } from 'react-router-dom';
import { isEqual, uniqueId, pickBy, sortBy } from 'lodash';
import { Form, FormSpy } from 'react-final-form';

import {
  Button,
  Callout,
  Col,
  ConfirmationModal,
  Headline,
  IconButton,
  Loading,
  Modal,
  ModalFooter,
  MultiColumnList,
  NoValue,
  Pane,
  Paneset,
  Row,
  TextField,
} from '@folio/stripes-components';

import useControlledVocab from './useControlledVocab';
import css from './ControlledVocab.css';

const SYSTEM_USER_ID = '00000000-0000-0000-0000-000000000000';
const NEW_ROW_ID = '__new__';
const ACTIONS = {
  CREATE: 'termCreated',
  EDIT: 'termUpdated',
  DELETE: 'termDeleted',
};

/**
 * Host a legacy `fieldComponents` entry, which renders a react-final-form
 * <Field> and so needs a <Form> context. The form lives only for this cell;
 * changes are copied into ControlledVocab's draft.
 */
const FinalFormCell = ({ name, value, onChange, render }) => (
  <Form
    onSubmit={() => {}}
    initialValues={{ [name]: value }}
    render={() => (
      <>
        {render()}
        <FormSpy
          subscription={{ values: true }}
          onChange={({ values }) => {
            if (values[name] !== value) onChange(values[name]);
          }}
        />
      </>
    )}
  />
);

FinalFormCell.propTypes = {
  name: PropTypes.string.isRequired,
  value: PropTypes.any,
  onChange: PropTypes.func.isRequired,
  render: PropTypes.func.isRequired,
};

const ControlledVocab = ({
  actionProps,
  actionSuppressor = {
    edit: item => item.readOnly,
    delete: item => item.readOnly,
  },
  actuatorType = 'rest',
  baseUrl,
  canCreate = true,
  clientGeneratePk = true,
  columnMapping = {},
  columnWidths,
  dismissPane,
  editable = true,
  fieldComponents = {},
  formatter = { numberOfObjects: () => <NoValue /> },
  getCustomErrorMessages,
  getReadOnlyFieldsForItem = () => [],
  hiddenFields = [],
  hideCreateButton = false,
  id,
  itemTemplate = {},
  label,
  labelSingular,
  limitParam,
  listFormLabel,
  listSuppressor,
  listSuppressorText,
  nameKey = 'name',
  objectLabel,
  onStatusChange,
  parseRow,
  preCreateHook,
  preUpdateHook,
  readOnlyFields = [],
  records,
  rowFilter,
  rowFilterFunction,
  sortby,
  tenant,
  translations = {},
  validate = () => ({}),
  visibleFields = ['name', 'description'],
  ...rest
}) => {
  const [paneId] = useState(() => id || uniqueId('controlled-vocab-'));
  const callout = useRef(null);
  const paneTitleRef = useRef(null);
  const [editingId, setEditingId] = useState(null);
  const [draft, setDraft] = useState({});
  const [errors, setErrors] = useState({});
  const [toDelete, setToDelete] = useState(null);
  const [showInUse, setShowInUse] = useState(false);

  const {
    values,
    updaters,
    isLoading,
    isSaving,
    isDeleting,
    createItem,
    updateItem,
    deleteItem,
  } = useControlledVocab({
    baseUrl,
    records,
    sortby,
    limitParam,
    tenant,
    clientGeneratePk,
    actuatorType,
    preCreateHook,
    preUpdateHook,
  });

  const primaryField = visibleFields[0];

  const sendCallout = (item, action) => {
    const translation = translations[action];
    const term = item[primaryField];
    const message = translation ?
      <FormattedMessage id={translation} values={{ term }} /> :
      <FormattedMessage
        id={`stripes-smart-components.cv.${action}`}
        values={{ type: labelSingular, term }}
      />;

    callout.current?.sendCallout({ message });
  };

  const stopEditing = () => {
    setEditingId(null);
    setDraft({});
    setErrors({});
  };

  const startCreate = () => {
    setEditingId(NEW_ROW_ID);
    setDraft({ ...itemTemplate });
    setErrors({});
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setDraft({ ...item });
    setErrors({});
  };

  const rows = (() => {
    const filtered = rowFilterFunction ? values.filter(rowFilterFunction) : values;
    const parsed = parseRow ? filtered.map(parseRow) : filtered;
    const sorted = sortBy(parsed, [t => t[nameKey]?.toLowerCase()]);
    return editingId === NEW_ROW_ID ? [{ ...draft, id: NEW_ROW_ID }, ...sorted] : sorted;
  })();

  const save = async () => {
    // validate the draft in place of its row, so that validators can compare
    // it with the other rows
    const index = Math.max(0, rows.findIndex(r => r.id === editingId));
    const items = rows.map((r, i) => (i === index ? draft : r));
    // an empty value means the field is valid
    const foundErrors = pickBy(validate(draft, index, items), Boolean);
    if (!draft[primaryField]?.trim()) {
      foundErrors[primaryField] = <FormattedMessage id="stripes-core.label.missingRequiredField" />;
    }

    if (Object.keys(foundErrors).length) {
      setErrors(foundErrors);
      return;
    }

    const isNew = editingId === NEW_ROW_ID;
    try {
      await (isNew ? createItem(draft) : updateItem(draft));
      sendCallout(draft, isNew ? ACTIONS.CREATE : ACTIONS.EDIT);
      stopEditing();
    } catch (e) {
      console.warn({ ERROR: e });
      // show an error message, then leave the row open to allow a retry
      const text = await e.response?.text();
      let message = <div key="message">{text}</div>;
      let parsed;
      try {
        parsed = JSON.parse(text);
        message = <div key="message">{parsed?.errors[0]?.message}</div>;
      } catch { };

      // let the caller turn a 422 into field-level and general messages
      if (getCustomErrorMessages && e.response?.status === 422 && parsed?.errors) {
        const { fieldErrors = {}, commonErrors = [] } = getCustomErrorMessages(parsed.errors);
        setErrors(fieldErrors);
        message = <div key="message">{commonErrors}</div>;
      }

      callout.current?.sendCallout({
        type: 'error',
        timeout: 0,
        message: [
          <FormattedMessage
            key="error"
            id="stripes-smart-components.cv.saveFailed"
            values={{ type: labelSingular, term: draft[primaryField] }}
          />,
          message,
        ],
      });
    }
  };

  const confirmDelete = async () => {
    const item = toDelete;

    try {
      await deleteItem(item);
      sendCallout(item, ACTIONS.DELETE);
    } catch (e) {
      // the usual cause is a referential constraint violation from a value
      // that is still in use, but this is just a guess
      console.warn(e);
      setShowInUse(true);
    } finally {
      setToDelete(null);
    }
  };

  const renderLastUpdated = (metadata) => {
    const record = updaters.find(r => r.id === metadata.updatedByUserId);
    let user;

    if (record?.personal) {
      const { firstName, lastName = '' } = record.personal;
      const name = firstName ? `${lastName}, ${firstName}` : lastName;
      user = <Link to={`/users/view/${metadata.updatedByUserId}`}>{name}</Link>;
    } else if (metadata.updatedByUserId === SYSTEM_USER_ID || !metadata.updatedByUserId) {
      user = <FormattedMessage id="stripes-smart-components.system" />;
    } else {
      user = <FormattedMessage id="stripes-components.metaSection.unknownUser" />;
    }

    return (
      <div className={css.lastUpdated}>
        <FormattedMessage
          id="stripes-smart-components.cv.updatedAtAndBy"
          values={{ date: <FormattedDate value={metadata.updatedDate} />, user }}
        />
      </div>
    );
  };

  const columns = [
    ...visibleFields,
    'lastUpdated',
    'numberOfObjects',
  ].filter(field => !hiddenFields.includes(field));

  const readOnly = new Set([...readOnlyFields, 'lastUpdated', 'numberOfObjects']);

  const displayFormatters = {
    lastUpdated: item => (item.metadata ? renderLastUpdated(item.metadata) : <NoValue />),
    ...formatter,
  };

  const fieldFormatters = Object.fromEntries(columns.map(field => [field, (item) => {
    if (item.id === editingId && !readOnly.has(field) && !getReadOnlyFieldsForItem(item).includes(field)) {
      if (Object.hasOwnProperty.call(fieldComponents, field)) {
        const fieldProps = {
          'name': field,
          'aria-label': `${columnMapping[field] ?? field}`,
          ...(errors[field] && { error: errors[field] }),
        };
        return (
          <FinalFormCell
            name={field}
            value={draft[field]}
            onChange={v => setDraft(d => ({ ...d, [field]: v }))}
            render={() => fieldComponents[field]({ fieldProps, name: field })}
          />
        );
      }

      return (
        <TextField
          aria-label={`${columnMapping[field] ?? field}`}
          data-testid={`field-${field}`}
          marginBottom0
          fullWidth
          autoFocus={field === primaryField}
          placeholder={field}
          value={draft[field] ?? ''}
          error={errors[field]}
          onChange={e => setDraft(d => ({ ...d, [field]: e.target.value }))}
        />
      );
    }
    return displayFormatters[field] ? displayFormatters[field](item) : item[field];
  }]));

  const formatters = {
    ...displayFormatters,
    ...fieldFormatters,
    actions: (item) => {
      if (item.id === editingId) {
        return (
          <>
            <Button marginBottom0 disabled={isSaving} onClick={stopEditing}>
              <FormattedMessage id="stripes-core.button.cancel" />
            </Button>
            <Button marginBottom0 buttonStyle="primary" disabled={isSaving} onClick={save}>
              <FormattedMessage id="stripes-core.button.save" />
            </Button>
          </>
        );
      }

      if (!editable || editingId) return null;

      return (
        <>
          {!actionSuppressor.edit(item) &&
            <IconButton
              icon="edit"
              data-testid={`edit-${item.id}`}
              onClick={() => startEdit(item)}
              {...actionProps?.edit?.({ item })}
            />}
          {!actionSuppressor.delete(item) &&
            <IconButton
              icon="trash"
              data-testid={`delete-${item.id}`}
              disabled={isDeleting}
              onClick={() => setToDelete(item)}
              {...actionProps?.delete?.({ item })}
            />}
        </>
      );
    }
  };

  // percentages, so the table always fits its pane: the data columns share
  // 80% and the actions column gets the rest
  const defaultWidths = Object.fromEntries([
    ...columns.map(c => [c, `${80 / columns.length}%`]),
    ['actions', '20%'],
  ]);

  const mapping = {
    name: labelSingular,
    lastUpdated: <FormattedMessage id="stripes-smart-components.cv.lastUpdated" />,
    numberOfObjects: (
      <FormattedMessage
        id="stripes-smart-components.cv.numberOfObjects"
        values={{ objects: objectLabel }}
      />
    ),
    actions: <FormattedMessage id="stripes-smart-components.editableList.actionsColumnHeader" />,
    ...columnMapping,
  };

  // report which rows are being edited, and whether they have errors
  const status = rows.map(r => ({
    editing: r.id === editingId,
    error: r.id === editingId && Object.keys(errors).length > 0,
  }));
  const prevStatus = useRef(status);
  useEffect(() => {
    if (!isEqual(prevStatus.current, status)) {
      onStatusChange?.(prevStatus.current, status);
      prevStatus.current = status;
    }
  });

  const type = labelSingular;
  const hideList = listSuppressor?.();
  const dataProps = pickBy(rest, (_, key) => key.startsWith('data-test'));

  return (
    <Paneset id={paneId} {...dataProps}>
      <Pane
        defaultWidth="fill"
        fluidContentWidth
        paneTitle={label}
        paneTitleRef={paneTitleRef}
        onMount={() => paneTitleRef.current?.focus()}
        id="controlled-vocab-pane"
        dismissible={!!dismissPane}
        onClose={dismissPane}
      >
        {rowFilter}
        {hideList && listSuppressorText && <div>{listSuppressorText}</div>}
        {!hideList &&
          <>
            <Row between="xs">
              <Col xs><Headline size="medium" margin="none">{listFormLabel || label}</Headline></Col>
              {canCreate && !hideCreateButton && editable &&
                <Col xs>
                  <Row end="xs">
                    <Col xs>
                      <Button marginBottom0 disabled={!!editingId} onClick={startCreate}>
                        <FormattedMessage id="stripes-core.button.new" />
                      </Button>
                    </Col>
                  </Row>
                </Col>}
            </Row>
            <MultiColumnList
              id={`${paneId}-list`}
              contentData={rows}
              totalCount={rows.length}
              visibleColumns={[...columns, 'actions']}
              columnMapping={mapping}
              columnWidths={columnWidths ?? defaultWidths}
              formatter={formatters}
              isEmptyMessage={isLoading ?
                <Loading /> :
                <FormattedMessage id="stripes-smart-components.cv.noExistingTerms" values={{ terms: label }} />}
              interactive={false}
            />
          </>}
        <ConfirmationModal
          id="delete-controlled-vocab-entry-confirmation"
          open={!!toDelete}
          heading={translations.deleteEntry ?
            <FormattedMessage id={translations.deleteEntry} /> :
            <FormattedMessage id="stripes-core.button.deleteEntry" values={{ entry: type }} />}
          message={translations.termWillBeDeleted ?
            <FormattedMessage id={translations.termWillBeDeleted} values={{ term: toDelete?.[primaryField] }} /> :
            <FormattedMessage
              id="stripes-smart-components.cv.termWillBeDeleted"
              values={{ type, term: toDelete?.[primaryField] }}
            />}
          isConfirmButtonDisabled={isDeleting}
          onConfirm={confirmDelete}
          onCancel={() => setToDelete(null)}
          confirmLabel={<FormattedMessage id="stripes-core.button.delete" />}
        />
        <Modal
          open={showInUse}
          size="small"
          label={translations.cannotDeleteTermHeader ?
            <FormattedMessage id={translations.cannotDeleteTermHeader} /> :
            <FormattedMessage id="stripes-smart-components.cv.cannotDeleteTermHeader" values={{ type }} />}
          footer={
            <ModalFooter>
              <Button buttonStyle="primary" marginBottom0 onClick={() => setShowInUse(false)}>
                <FormattedMessage id="stripes-core.label.okay" />
              </Button>
            </ModalFooter>
          }
        >
          {translations.cannotDeleteTermMessage ?
            <FormattedMessage id={translations.cannotDeleteTermMessage} /> :
            <FormattedMessage id="stripes-smart-components.cv.cannotDeleteTermMessage" values={{ type }} />}
        </Modal>
        <Callout ref={callout} />
      </Pane>
    </Paneset>
  );
};

ControlledVocab.propTypes = {
  actionProps: PropTypes.object,
  actionSuppressor: PropTypes.shape({ edit: PropTypes.func, delete: PropTypes.func }),
  actuatorType: PropTypes.oneOf(['rest', 'refdata']),
  baseUrl: PropTypes.string.isRequired,
  canCreate: PropTypes.bool,
  clientGeneratePk: PropTypes.oneOfType([PropTypes.bool, PropTypes.string]),
  columnMapping: PropTypes.object,
  columnWidths: PropTypes.object,
  dismissPane: PropTypes.func,
  editable: PropTypes.bool,
  fieldComponents: PropTypes.object,
  formatter: PropTypes.object,
  getCustomErrorMessages: PropTypes.func,
  getReadOnlyFieldsForItem: PropTypes.func,
  hiddenFields: PropTypes.arrayOf(PropTypes.string),
  hideCreateButton: PropTypes.bool,
  id: PropTypes.string,
  itemTemplate: PropTypes.object,
  label: PropTypes.node.isRequired,
  labelSingular: PropTypes.node,
  limitParam: PropTypes.string,
  listFormLabel: PropTypes.node,
  listSuppressor: PropTypes.func,
  listSuppressorText: PropTypes.node,
  nameKey: PropTypes.string,
  objectLabel: PropTypes.node.isRequired,
  onStatusChange: PropTypes.func,
  parseRow: PropTypes.func,
  preCreateHook: PropTypes.func,
  preUpdateHook: PropTypes.func,
  readOnlyFields: PropTypes.arrayOf(PropTypes.string),
  records: PropTypes.string,
  rowFilter: PropTypes.element,
  rowFilterFunction: PropTypes.func,
  sortby: PropTypes.string,
  tenant: PropTypes.string,
  translations: PropTypes.shape({
    cannotDeleteTermHeader: PropTypes.string,
    cannotDeleteTermMessage: PropTypes.string,
    deleteEntry: PropTypes.string,
    termCreated: PropTypes.string,
    termDeleted: PropTypes.string,
    termUpdated: PropTypes.string,
    termWillBeDeleted: PropTypes.string,
  }),
  validate: PropTypes.func,
  visibleFields: PropTypes.arrayOf(PropTypes.string),
};

export default ControlledVocab;
