# ControlledVocab

A settings pane for managing a controlled vocabulary: a list of values (e.g. patron groups, loan types) that can be created, edited inline, and deleted. Each row shows the fields in `visibleFields`, who last updated it and when, and optionally how many objects use it.

`ControlledVocab` fetches and mutates its own data with react-query (`useOkapiKy`), so it must render beneath a `QueryClientProvider`.

## Usage

```js
import { ControlledVocab } from '@folio/stripes/smart-components';

// return {}; each key is a field
// an empty value indicates success
// a non-empty value should contain an error message
const validateFields = (item, index, items) => { ... }

<ControlledVocab
  baseUrl="groups"
  records="usergroups"
  visibleFields={['group', 'desc', 'expirationOffsetInDays']}
  hiddenFields={['numberOfObjects']}
  columnMapping={{
    group: 'Group',
    desc: 'Description',
    expirationOffsetInDays: 'Expiration in days',
  }}
  validate={validateFields}
  nameKey="group"
  id="patrongroups"
  sortby="group"
/>
```

### Behavior

* Click **New** to add a row at the top of the list, or the edit icon to edit a row in place. Only one row is edited at a time.
* The first entry in `visibleFields` is the primary field. It is required (non-blank), and is the `term` shown in callouts and in the delete confirmation.
* `validate` is called on save as `validate(row, index, rows)`, where `row` is the edited draft, `index` is its position in the displayed list, and `rows` is the displayed list with the draft in place of the original row. Compare against `rows` to check for duplicates.
* Rows are sorted client-side, case-insensitively, by `nameKey`, after `rowFilterFunction` and `parseRow` have been applied.
* If delete fails, a "cannot delete" dialog is shown, on the assumption that the value is in use.
* The pane title receives focus on mount.

### Custom field components

`fieldComponents` maps a field name to a function that renders the edit-mode input. It is called as `fn({ fieldProps, name })` and must return a react-final-form `<Field>`; each such cell is hosted in its own small `<Form>`, so no enclosing form is needed. Use `formatter` for the read-only rendering of the same column.

```js
const fieldComponents = {
  startDate: ({ fieldProps }) => (
    <Field {...fieldProps} component={Datepicker} timeZone="UTC" marginBottom0 fullWidth usePortal />
  ),
};

<ControlledVocab
  baseUrl="coursereserves/terms"
  records="terms"
  fieldComponents={fieldComponents}
  formatter={{ startDate: r => formatUtcDate(r.startDate) }}
  ...
/>
```

### Translations

Messages default to `stripes-smart-components.cv.*`. Override any of them with `translations`, a map of message keys to translation ids. Messages receive `{ term }`; `termCreated`, `termUpdated`, and `termDeleted` are the success callouts.

```js
translations={{
  cannotDeleteTermHeader: 'ui-foo.cv.cannotDeleteTermHeader',
  cannotDeleteTermMessage: 'ui-foo.cv.cannotDeleteTermMessage',
  deleteEntry: 'ui-foo.cv.deleteEntry',
  termCreated: 'ui-foo.cv.termCreated',
  termDeleted: 'ui-foo.cv.termDeleted',
  termUpdated: 'ui-foo.cv.termUpdated',
  termWillBeDeleted: 'ui-foo.cv.termWillBeDeleted',
}}
```

## Properties

Name | type | description | default | required
--- | --- | --- | --- | ---
actionProps | object | `{ edit, delete }`, each a function `({ item }) => props` whose result is spread onto that row's icon button | |
actionSuppressor | { edit, delete } | functions that take a row and return true to suppress that action | `{ edit: item => item.readOnly, delete: item => item.readOnly }` |
actuatorType | `rest` or `refdata` | `refdata` sends every change as a PUT of `{ values: [...] }` to `baseUrl`; deletes send `{ id, _delete: true }` | `rest` |
baseUrl | string | API path, e.g. `groups` | | true
canCreate | bool | false hides the New button, e.g. for lack of permission | `true` |
clientGeneratePk | boolean or string | true to generate a UUID `id` for new values; a string to generate it under that property name; false to let the API generate it. Ignored for `refdata` | `true` |
columnMapping | object | map from field name to human-readable column heading | `{}` |
columnWidths | object | map from column name to width; replaces the default, so the widths should total 100%, including `actions`. The default fits the table to the pane: the data columns share 80% equally and `actions` gets 20% | |
dismissPane | func | if present, the pane is dismissible and calls this on close | |
editable | bool | false hides the New, edit, and delete controls | `true` |
fieldComponents | object | map from field name to a function that renders its edit-mode `<Field>`; see above | `{}` |
formatter | object | map from field name to a function `(row) => node` for read-only display | `{ numberOfObjects: () => <NoValue /> }` |
getCustomErrorMessages | func | on a 422 response on save, receives the response's `errors` array and returns `{ fieldErrors, commonErrors }`: messages to show on fields, and in the error callout | |
getReadOnlyFieldsForItem | func | `(row) => [field]`: fields that are not editable for this row | `() => []` |
hiddenFields | [string] | fields to suppress, e.g. `lastUpdated` and `numberOfObjects` | `[]` |
hideCreateButton | bool | hide the New button | `false` |
id | string | id of the containing `<Paneset>`; the list's id is `${id}-list` | generated |
itemTemplate | object | initial values of a new row | `{}` |
label | node | title for the containing `<Pane>` | | true
limitParam | string | name of the query-param that limits the number of records fetched (2000) | `limit` |
listFormLabel | node | heading above the list | `label` |
listSuppressor | func | return true to hide the list | |
listSuppressorText | node | shown in place of the list when it is suppressed | |
nameKey | string | field to sort rows by, case-insensitively | `name` |
objectLabel | node | label for the objects that use a value, in the `numberOfObjects` column heading | | true
onStatusChange | func | `(prev, next)`, called when per-row status changes; each is an array of `{ editing, error }`, one per displayed row | |
parseRow | func | map applied to each fetched row before display | |
preCreateHook | func | function to mutate an item before creating | `(row) => row` |
preUpdateHook | func | function to mutate an item before updating | `(row) => row` |
readOnlyFields | [string] | fields that are never editable | `[]` |
records | string | name of the property in the response that holds the records; omit if the response is the array | |
rowFilter | element | rendered above the list, typically a control that drives `rowFilterFunction` | |
rowFilterFunction | func | predicate; only rows for which it returns true are shown | |
sortby | string | field the API sorts by (`cql.allRecords=1 sortby ...`) | `name` |
tenant | string | tenant to fetch from and update | the current tenant |
translations | object | overrides for messages; see above | `{}` |
validate | func | `(row, index, rows) => { field: error }`; see above | `() => ({})` |
visibleFields | [string] | fields to show and edit; the first is the primary field | `['name', 'description']` |

Any `data-test*` props are passed to the containing `<Paneset>`.

