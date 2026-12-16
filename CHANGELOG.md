# Change history for stripes-smart-components

## IN PROGRESS

* Supply Personal Data Disclosure form. Refs STSMACOM-909.
* `<ViewCustomFieldsRecord>` - render `DATE_PICKER` values in UTC so the displayed day matches the saved value in non-UTC timezones. Fixes STSMACOM-950.
* `ViewCustomFieldsRecord` - make `calloutRef` available after the component is mounted to prevent a page crash when the section title fetch fails. Fixes STSMACOM-929.
* `SearchAndSort` - Add pass through `actionMenuToggleProps` for `Pane`. Refs STSMACOM-959.
* Update user addresses view to support empty state. Refs STSMACOM-960.
* `EditCustomFieldsRecord` - apply word-breaking styles to all custom field types including RadioButtonGroup labels, Select/MultiSelect options, Checkbox labels, and validation messages. Refs STSMACOM-961.
* Fixed the issue where the Last updated field erroneously displays Unknown user. Refs STSMACOM-962.
* `<ExpandFilterPaneButton>`/`<CollapseFilterPaneButton>` - restore focus to the toggle button after the filter pane is expanded/collapsed instead of losing it. Fixes STSMACOM-958.
* Fix false Field is required warning on non-required multiselect. Refs STSMACOM-963.
* Make `<ProfilePicture>` tests more reliable. Refs STSMACOM-968.
* Only retrieve active password-validation rules. Refs STSMACOM-964.
* `ControlledVocab` - add a `dismissPane` property to dismiss a full-width component. Refs STSMACOM-966.
* Modern Lint. Refs STSMACOM-971.
* Remove stripes-logger from deps tree. Refs STSMACOM-980.
* Allow props to `<PasswordValidationField>` to override default, hard-code values. Refs STSMACOM-981.
* Rewrite `ControlledVocab` as a stand-alone, react-query component unattached to `EditableList`. Refs STSMACOM-978.
* Disable `ControlledVocab`'s save/delete buttons while the form is submitting. Refs STSMACOM-978.
* Support `fieldComponents` and edit-mode `formatter` columns in the rewritten `ControlledVocab`. Refs STSMACOM-978.

## 10.1.0 IN PROGRESS

* Apply wrappers with `flow()` instead of annotations. Refs STSMACOM-896.
* `ConfigManager` - Add `userId` property to retrieve the user's own settings from mod-settings. Refs STSMACOM-902.
* Pass props for rendering aside content for `<EditCustomFieldsRecord>`'s accordion. Refs STSMACOM-903.
* Add `hideEditButton`, `interactive` and `canClickRow` props to `NotesSmartAccordion` components, add a sort icon for the list headers, and remove the padding of the ql-editor container. Refs STSMACOM-904.
* Update button label for creating new notes in NotesAccordion. Refs STSMACOM-906.
* Add `configNamePrefix` prop to custom fields components to be able to store section titles separately for different entityTypes. Fixes STSMACOM-790.
* Migrate custom fields from mod-configuration to mod-settings. Fixes STSMACOM-910.
* Migrate tags from mod-configuration to mod-settings. Refs STSMACOM-911.
* `<ControlledVocab>` - added a new `onCreateFail` prop to allow parent components to specify custom error handling. Refs STSMACOM-913.
* Settings Custom Fields View - include the "Display in accordion", "Hidden" fields, and re-order the fields. Refs STSMACOM-914.
* Settings Custom Fields Edit - include the "Display in accordion", "Hidden" fields, and re-order the fields. Refs STSMACOM-916.
* ConfigManager - added new `lastMenu` prop and pass it to `<Pane>`. Refs STSMACOM-918.
* `EditCustomFieldsRecord` - add `sectionId` prop support for accordion-specific field rendering; Add new `useCustomFieldsQuery` and `useSectionTitleQuery` hooks to avoid duplicate requests. Refs STSMACOM-920.
* `ViewCustomFieldsRecord` - add `sectionId` prop support for accordion-specific field rendering. Refs STSMACOM-921.
* `EditCustomFieldsRecord` - Improve custom fields default value handling for create vs edit modes. Refs STSMACOM-922.
* Add `mutateEntity` prop to `TagsAccordion` component. Refs STSMACOM-923.
* Validate custom fields by filtering out those with empty refId in useCustomFieldsQuery. Fixes STSMACOM-917.
* `<SearchAndSortQuery>` - add `addIsInitialParameterToQuery` prop to control whether to add `_isInitial` query parameter to query when searching.
* `<NotesAssigningModal>` - make "Status" and "# of assignments" columns non-interactive to prevent sorting by those columns. Refs STSMACOM-925.
* `withTags` - consider tags enabled if the value is a boolean true for `settings/entries`. Refs STSMACOM-928.
* `<Tags>` - reset loading state after an entity has been successfully updated. Fixes STSMACOM-932.
* `ViewMetaData` - add `tenantId` prop support and refactor to use `react-query`. Refs STSMACOM-931.
* `EditCustomFieldsSettings` - redirect to the view custom fields settings page when clicking the Cancel button. Fixes STSMACOM-930.
* `EditCustomFieldsRecord` - fix single select fields resetting to default when cleared. FIXES STSMACOM-933.
* `EditCustomFieldsSettings` - use `isFetchingCustomFields` instead of `isLoadingCustomFields` in `useCustomFieldsQuery` to prevent `useOptionsStatsFetch` from fetching stale custom fields and auto-opening an accordion. Fixes STSMACOM-934.
* Provide the ability to hide system custom fields from settings. Refs STSMACOM-938.
* `Settings` - `NavListItem` incorrectly highlighted when routes share a common prefix. FIXES STSMACOM-939.
* `ViewCustomFieldsRecord` - add `allowedRefIds`, `isSectionTitleEnabled`, and `showAccordion` props. Refs STSMACOM-940.
* Dependency correction: do not lock `@rehooks/local-storage`. Refs STSMACOM-941.
* Dependency correction: include `@babel/runtime`, a peer of `react-image`. Refs STSMACOM-941.
* Dependency correction: remember bumping `react-intl` to v7? Yeah? Actually do that. Refs STSMACOM-941.
* `<DateRangeFilter>` - set only the start date field as a focus ref. Fixes STSMACOM-944.
* Add a limit of 100 for tenant rules in the `PasswordValidationField`. Fixes STSMACOM-942.
* Add a default empty object for `customFieldsValues` so that `ViewCustomFieldsRecord` can render `NoValue` when no values are provided. Refs STSMACOM-946.
* Improve ProxyForm layout and validation logic. Refs STSMACOM-948.

## [10.0.0](https://github.com/folio-org/stripes-smart-components/tree/v10.0.0) (2025-02-24)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v9.2.0...v10.0.0)

* Reset `qindex` once the search field is empty. Fixes STSMACOM-872.
* Use `<IfAnyPermission>` and `stripes.hasAnyPerm` to check for Notes assign/unassign perm. Fixes STSMACOM-875.
* Fetch updaters in `<ViewMetaData>` on `props.metadata` changes. Fixes STSMACOM-878.
* Use `this.resources` in `StripesConnectedSource` instead of accessing props directly. Fixes STSMACOM-879.
* `DateRangeFilter` - set the `wrongDatesOrder` to `false` when the field value changes. Fixes STSMACOM-880.
* Upgrade `notes` to `v4.0`. Refs STSMACOM-861.
* Improve confirmation modal footer for `ControlledVocab` component. Refs STSMACOM-863.
* Add the `endDateInputRef` prop to `DateRangeFilter` to access the end date element. Refs STSMACOM-859.
* Remove unnecessary `aria-rowindex` in `ItemView` and `ItemEdit` components. Fixes STSMACOM-871.
* Check for `active` status of `<Settings>` navigation links independently from the applied href and query string. Query string should only be applied to active link. Refs STSMACOM-837.
* `<EditableListForm>` use `lodash.isEmpty` to check for empty `state.status` in re-initialization checks on component update. Fixes STSMACOM-876.
* `<NoteFields>` improve "Display as pop-up" markup and fix label a11y issue. Refs STSMACOM-882.
* Change the request URL limit for `REQUEST_URL_LIMIT` due to increase to 8192. Refs STSMACOM-887.
* Correctly import from `stripes-*` libraries. Refs STSMACOM-884.
* *BREAKING* Upgrade `@folio/stripes-*` dependencies. Refs STSMACOM-891.
* `<EntryManager>` sort entries by `id` if the requested sort-key is absent. Refs STSMACOM-893.
* *BREAKING* Upgrade `react-intl` to v7. Refs STSMACOM-892.

## [9.2.6](https://github.com/folio-org/stripes-smart-components/tree/v9.2.6) (2024-12-10)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v9.2.5...v9.2.6)

* Use `<IfAnyPermission>` and `stripes.hasAnyPerm` to check for Notes assign/unassign perm. Fixes STSMACOM-875.
* `DateRangeFilter` - set the `wrongDatesOrder` to `false` when the field value changes. Fixes STSMACOM-880.

## [9.2.5](https://github.com/folio-org/stripes-smart-components/tree/v9.2.5) (2024-12-05)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v9.2.4...v9.2.5)

* Fetch updaters in `<ViewMetaData>` on `props.metadata` changes. Fixes STSMACOM-878.
* Use `this.resources` in `StripesConnectedSource` instead of accessing props directly. Fixes STSMACOM-879.

## [9.2.4](https://github.com/folio-org/stripes-smart-components/tree/v9.2.4) (2024-12-02)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v9.2.3...v9.2.4)

* Check for `active` status of `<Settings>` navigation links independently from the applied href and query string. Query string should only be applied to active link. Refs STSMACOM-837.
* `<EditableListForm>` use `lodash.isEmpty` to check for empty `state.status` in re-initialization checks on component update. Fixes STSMACOM-876.

## [9.2.3](https://github.com/folio-org/stripes-smart-components/tree/v9.2.3) (2024-11-15)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v9.2.2...v9.2.3)

* Reset `qindex` once the search field is empty. Fixes STSMACOM-872.

## [9.2.2](https://github.com/folio-org/stripes-smart-components/tree/v9.2.2) (2024-10-31)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v9.2.1...v9.2.2)

* Remove unnecessary `aria-rowindex` in `ItemView` and `ItemEdit` components. Fixes STSMACOM-871.

## [9.2.1](https://github.com/folio-org/stripes-smart-components/tree/v9.2.1) (2024-10-30)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v9.2.0...v9.2.1)

* Add the `endDateInputRef` prop to `DateRangeFilter` to access the end date element. Refs STSMACOM-859.
* Upgrade `notes` to `v4.0`. Refs STSMACOM-861.

## [9.2.0](https://github.com/folio-org/stripes-smart-components/tree/v9.2.0) (2024-10-11)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v9.1.3...v9.2.0)

* Use `react-quill` compatible with `react` `v18`. Refs STSMACOM-821.
* `<ControlledVocab>` - pass override headers to PUT method, new prop to hide "New" button. Refs STSMACOM-825.
* Implement new `<ProfilePicture>` component. Refs STSMACOM-817.
* Extend `ViewMetadata` component to accept a child render function for custom rendering. Refs STSMACOM-828.
* Improve AdvancedSearch parsing algorithm to keep repeated spaces in queries. Fixes STSMACOM-837.
* Support Optimistic Locking in Tags. Refs STSMACOM-839.
* Supply boolean value to enabled option of useQuery. STSMACOM-778.
* Wrap `<DateRangeFilter>`'s validation message in `div[role=alert]` for screenreader announcement. Refs STSMACOM-842.
* Add an optional `isCursorAtEnd` property for `SearchField`. Pass `resetSelectedItem` to `onDismissDetail`. STSMACOM-841.
* Add check for the error status when error occurs during adding tag. STSMACOM-844.
* Add optional `isRequestUrlExceededLimit` property to `<SearchAndSort>` to return a specific error message in `StripesConnectedSource`. Refs STSMACOM-846.
* Add `requiredFields` prop to `DateRangeFilter` to support open-ended date ranges. STSMACOM-838.
* Provide `startLabel` and `endLabel` props in `<DateRangeFilter>` to enable unique accessible labeling. STSMACOM-848.
* Add `showSortIndicator` prop to `SearchAndSort` to display sort indicator next to the column names. STSMACOM-849.
* Trim value to validate required field in the `ControlledVocab` component. STSMACOM-850.
* Return a specific 400 error message in `StripesConnectedSource`. STSMACOM-851.
* Return a specific error message in `StripesConnectedSource`. STSMACOM-851.
* Changed translation keys in `LocationLookup` to stripes-components. STSMACOM-852.
* DateRangeFilter - pass `requiredFields` argument to all calls of `validateDateRange`. STSMACOM-853.
* Bump up `actions/upload-artifact@v2` to `actions/upload-artifact@v4`. Refs STSMACOM-854.
* `DateRangeFilter` - add the optional `hideCalendarButton` property to hide the calendar icon button; add error message for invalid YYYY format. Refs STSMACOM-855.
* Display `System` user when there is no `updatedByUserId` field in metadata. Refs STSMACOM-858.
* Fix `<DateRangeFilter>` only shows an error in one of failed inputs. Fixes STSMACOM-857.
* Omit (don't disable) "+ New" button in `<EditableList>` when user lacks permission. Refs STSMACOM-836.
* Avoid deprecated `defaultProps` for functional components. Refs STSMACOM-835.

## [9.1.3](https://github.com/folio-org/stripes-smart-components/tree/v9.1.3) (2024-05-06)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v9.1.2...v9.1.3)

* `<AdvancedSearch>` Improve algorithm of splitting query string into rows. Refs STSMACOM-831.

## [9.1.2](https://github.com/folio-org/stripes-smart-components/tree/v9.1.2) (2024-05-02)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v9.1.1...v9.1.2)

* `<SearchAndSort>` - re-position Advanced search button when search panel does not have enough space. Refs STSMACOM-830.

## [9.1.1](https://github.com/folio-org/stripes-smart-components/tree/v9.1.1) (2024-03-25)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v9.1.0...v9.1.1)

* Fix incorrect state calculation in `<SearchAndSortQuery>`. Fixes STSMACOM-820.
* Safely render user-provided markup in `<NotesView>` component. Fixes STSMACOM-816.
* Do not trigger logic for auto-opening the record's view screen in `<SearchAndSort>` if URL already contains the record ID. Fixes STSMACOM-822.

## [9.1.0](https://github.com/folio-org/stripes-smart-components/tree/v9.1.0) (2024-03-13)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v9.0.1...v9.1.0)

* Added `inputType` prop to `<SearchAndSort>` component to support both input and textarea search boxes. Refs STSMACOM-786.
* Export new `advancedSearchQueryToRows` helper to be used in Inventory app to reduce code duplication. Refs STSMACOM-787.
* Show the username in the "last updated" accordion in the Note editing pane. Fixes STSMACOM-748.
* Added `indexRef` and `inputRef` props to `<SearchAndSort>`. Refs STSMACOM-788.
* Extend NotesAccordion and NotesSmartAccordion components to accept a prop  hideNewButton. Refs STSMACOM-789.
* Extend `Tags` component to accept `mutateEntity` prop. Refs STSMACOM-792.
* Refactor CSS away from postcss-color-function. Refs STSMACOM-791.
* `<EditCustomFieldsSettings>` now passes the `entityType` when making PUT requests to `/custom-fields`. Refs FCFIELDS-44.
* Added `tenant` prop to `<ControlledVocab>`. Refs STSMACOM-794.
* Use the default match and search option in Advanced search when they are not entered. Refs STSMACOM-793.
* Show successful toast notifications for Create and Edit actions in `<ControlledVocab>`. Refs STSMACOM-796.
* `<ControlledVocab>` - last updated by column - show "System" when items are created by system user. Refs STSMACOM-797.
* Add field type `DATE_PICKER` to custom fields components. Refs STSMACOM-800.
* Make `helpText` prop as optional for all types of custom field components. Refs STSMACOM-799.
* Upgrade `stylelint` and associated dependencies. Refs STSMACOM-803.
* `<UserName>` must handle sparse data. Refs STSMACOM-802.
* `ViewCustomFieldRecord` - remove required validation from `expanded`, `onToggle` props. Refs STSMACOM-798.
* `<EditableList>` - added new `getReadOnlyFieldsForItem` prop to control read only fields for different items. Refs STSMACOM-801.
* `<EditableList>` - added confirmation modal when deleting items. Refs STSMACOM-807.
* Add `onComponentLoad` prop to `<EditCustomFieldsRecord>`. Refs STSMACOM-806.
* Keep final form state when update request fails in `<EditableList>`. Refs STSMACOM-809.
* Set default title for Accordion in `<EditCustomFieldsRecord>`. Refs STSMACOM-805.
* `<EditableList>` - make `confirmationMessage` prop accept a function. Refs STSMACOM-810.
* Don't use `form.getState` in `<EditableListForm>` because redux-form doesn't have this API. Initialization will happen automatically when fresh data has been loaded after edit. Fixes STSMACOM-813.
* `<EditableListForm>` - don't show an error after the user clicks on the edit icon. Fixes STSMACOM-812.

## [9.0.1](https://github.com/folio-org/stripes-smart-components/tree/v9.0.1) (2023-10-25)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v9.0.0...v9.0.1)

* add default parameters to `onSubmit`, `submitAll` internal SASQ handlers. Refs STSMACOM-785, STSMACOM-775.

## [9.0.0](https://github.com/folio-org/stripes-smart-components/tree/v9.0.0) (2023-10-11)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v8.0.0...v9.0.0)

* Add `limit` query params to `ProxyManager` component. Refs STSMACOM-731.
* Disabled action menu if user does not have any of the required permissions. Refs STSMACOM-736.
* Reset the previously selected query index when there is none in the next selected segment. Fixes STSMACOM-735.
* Optimize `useColumnManager` to reduce redundant renders. Refs STSMACOM-719.
* Fix a page crush if searchableIndexes prop is missing. Fixes STSMACOM-735.
* Fix an excessive Notes pop-ups. Fixes STSMACOM-738.
* Accept override default column visibility in ColumnManager. Fixes STSMACOM-734.
* Fix notes pop-up didn't appear in Checkout app when first checked out user didn't have notes. Fixes STSMACOM-741.
* Make refreshRemote prop optional in Tags component. Refs STSMACOM-744.
* Fix import to stripes-connect. Refs STSMACOM-745.
* Pass proper `count` value to screen reader message in SearchAndSort. Refs STSMACOM-718.
* Remove `isRequired` check from `expanded` prop on EditCustomFieldsRecord. Refs STSMACOM-750.
* Unlock `locallyChangedSearchTerm` sync with `query` parameter. Fixes STSMACOM-754.
* Enhance `<EntryManager>` with optional `resourcePath` prop to fetch full record. Fixes STSMACOM-757.
* Expose `<EntryForm>` and `<EntrySelector>` components for reuse. Refs STSMACOM-759.
* Expose expanded props of MetaSection through ViewMetaData component. Refs STSMACOM-752.
* Update `locallyChangedSearchTerm` when `query` changes, but keep value when `qindex` changes. Fixes STSMACOM-758.
* User Settings Permission sets: Disable editing for users with "Setting (Users): View all settings" permission. Refs STSMACOM-766.
* Propagate sort fields while applying filters too. Refs. STSMACOM-770.
* Add `<AdvancedSearch>` to `<SearchAndSort>` component. Refs STSMACOM-767.
* *BREAKING* Upgrade `react` to `v18`. Refs STSMACOM-769.
* Pass `labelInfo` prop to checkboxes in `<CheckboxFilter>`. Refs STSMACOM-773.
* ControlledVocab "Last updated" display must be robust to sparse user data. Refs STSMACOM-756.
* Provide the ability to handle the status change of the `<EditableListForm>`. Refs STSMACOM-774.
* Provide missing dependencies (`uuid`). Refs STSMACOM-776.
* Do not reset advanced search filters if the advanced search option is already selected. Fixes STSMACOM-777.
* *BREAKING* bump `react-intl` to `v6.4.4`. Refs STSMACOM-780.
* Add possible to pass `paneTitleRef` from `SearchAndSort` to `Pane` that already support `paneTitleRef`. Refs STSMACOM-779.
* Correctly save empty list when all custom fields are removed. Refs STSMACOM-781.
* *BREAKING* Handle access-control via cookies. Refs STSMACOM-714.

## [8.0.0](https://github.com/folio-org/stripes-smart-components/tree/v8.0.0) (2023-01-30)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v7.3.0...v8.0.0)

* Fix bug with SearchAndSort not retaining search term when qindex changed. Refs STSMACOM-707.
* Optimistic locking error appears when user adds more than 1 tag to "Holdings" record. Fixes STSMACOM-708.
* Disabled sorting after double click on the settings link. Refs STSMACOM-709
* Expose MCL sticky column props through SearchAndSort. Refs STSMACOM-712.
* PasswordValidationField swallows error messages from API queries. Refs STSMACOM-706.
* Update `<ConfigManager>` to work with mod-settings. Fixes STSMACOM-720.
* *BREAKING*: `<SearchAndSort>` no longer accepts `paginationBoundaries`. Refs STSMACOM-717.
* *BREAKING*: Upgrade `react-redux` to `v8`. Refs STSMACOM-721.
* Unpin `@rehooks/local-storage` now that it's no longer broken. Refs STSMACOM-723.
* Remove aria-labelledby from Tags MultiSelection to resolve a11y/axe error. Fixes STSMACOM-728

## [7.3.0](https://github.com/folio-org/stripes-smart-components/tree/v7.3.0) (2022-10-13)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v7.2.0...v7.3.0)

* Search term isn't persisted in SearchAndSort. Refs STSMACOM-671.
* Search/Filter pane is not in a collapsed state. Refs STSMACOM-677.
* Mark `initialValues` as immutable in `<LocationForm>`. Fixes STSMACOM-679.
* Fix `<SearchAndSort>` query doesn't reset when clicking back in browser. Fixes STSMACOM-676.
* Copy query into search field when navigating back and forth. Fixes STSMACOM-681.
* Add isCountHidden prop to SearchAndSort component. Refs STSMACOM-683.
* Add an optional onSubmitSearch callback function to extend the form submission functionality. Fixes STSMACOM-682.
* Accept `validateSearchOnSubmit` prop to prevent invalid searches. Refs STSMACOM-684.
* Support `notes` interface version `3.0`. Refs STSMACOM-686.
* Extend NotePopupModal. Refs STSMACOM-688.
* Pop-up Note > Display MetaSection component. Refs STSMACOM-694
* Fix prop type for `regExpForQuery` prop in `<SearchAndSort>`. Fixes STSMACOM-689.
* Add a new `browsePoint` parameter that will store the `browse` offset when clicking on the `<Previous` link or the `Next>` link. Fixes STSMACOM-697.
* Cannot translate {type} placeholder in ControlledVocab. Fixes STSMACOM-453.
* leverage yarn.lock. Refs STSMACOM-696.
* Refactor AddressList to avoid deprecated lifecycle methods. Refs STSMACOM-625.
* Implement status reinitialization for `EditableListForm` component. Refs STSMACOM-699.
* Fix SearchAndSortQuery bug - clear filters requires two clicks. Refs STSMACOM-700.
* Mark `addressType` as required. Fixes STSMACOM-705.
* Add props to ControlledVocab components. Refs STSMACOM-704.

## [7.2.0](https://github.com/folio-org/stripes-smart-components/tree/v7.2.0) (2022-06-14)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v7.1.0...v7.2.0)

* EditableList: `actions` column title should be capitalized and translated. Refs STSMACOM-519.
* Add aria-label for checkboxes in <ChangeDueDateDialog> component. Refs STSMACOM-636.
* Additional bump to `<LocationModal>` location query limits to 5000. Fixes STSMACOM-629.
* Tests must not inspect `<NoValue>`'s rendered state. Refs STSMACOM-638.
* Do not push to history if the url didn't change in `<SearchAndSortQuery>`. Fixes STSMACOM-637.
* Correctly specify `sortby` to the manifest for `<ControlledVocab>`. Fixes STSMACOM-639.
* Fix issue when applying a date range filter clears other filters. Fixes STSMACOM-640.
* Users pop -up note has slight overwrite in "Details:". Fixes STSMACOM-642.
* Notes Accordion is Not Closed After Deleting a Note. Refs STSMACOM-645.
* Retrieve up to 5k campuses in `<LocationModal>`, like other location-y things. Refs STSMACOM-647.
* Add pane id's to ControlledVocab and Settings Smart components. Refs STSMACOM-652.
* Fix Accessibility problems for "Tag" component. Refs STSMACOM-448.
* Un-pin axe-core from 4.3.3. Refs STSMACOM-546.
* Search results with a single hit should automatically open the detail view. Fixes STSMACOM-661.
* Add `persist` prop to <ColumnManager> to persist selection into subsequent sessions. Fixes STSMACOM-662.
* Update CI image to NodeJS 16. Refs STSMACOM-664.
* Add pagingCanGoNext and pagingCanGoPrevious props to SearchAndSort component. Refs STSMACOM-665.
* ControlledVocab - optimistic locking. Refs STSMACOM-668.
* All notes on a user record set to pop up should pop up, not just the first. Refs STSMACOM-667.
* Enable nonInteractiveHeaders prop to be passed to MCL via SearchAndSort component. Refs STSMACOM-669.
* Unable to scroll to action buttons in `<EditableListForm>` on small screens. Refs STSMACOM-670.
* If two patrons in a row have pop-up notes, all should appear. Refs STSMACOM-672.

## [7.1.0](https://github.com/folio-org/stripes-smart-components/tree/v7.1.0) (2022-02-21)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v7.0.0...v7.1.0)

* Add disabled prop for `<LocationLookup>` component.
* Config Manager | Apply baseline keyboard shortcuts. Refs STSMACOM-544.
* Lock to `axe-core` `4.3.3`; `4.3.4` causes test failures in CI/CD.
* Use correct `css-loader` syntax. Refs STSMACOM-545.
* Apply baseline keyboard shortcuts for controlled vocabulary. Refs STSMACOM-548.
* Add id attribute to Note elements that are used in e2e tests. Refs STSMACOM-606.
* Use `<PersistedPaneset>` in `<SearchAndSort>`. Refs STSMACOM-613.
* Update internal state in SASQ when sort changes. Fixes STSMACOM-614.
* Add preferred name to the Proxy Modal. Fixes STSMACOM-615.
* Lint
* Introduce `useCustomFields` hook. Refs STSMACOM-622.
* Add `paneTitleRef` prop to the `Settings` component. Refs STSMACOM-623.
* Fix issue with EditableList crashing when a new item is added. Fixes STSMACOM-549.
* Change focus on ConfigManager mount. Refs STSMACOM-631.
* Accessibility: Document has multiple static elements with the same ID attribute. Refs STSMACOM-630.
* Settings : Move focus to second pane. Refs STSMACOM-628
* Bump `<LocationModal>` location query limits to 5000. Fixes STSMACOM-629.
* Refactor from `react-intl-safe-html` to `react-intl`. Refs STSMACOM-513.
* Notes - Pop-up note is available in notes accordion after deleting. Refs STSMACOM-627.

## [7.0.0](https://github.com/folio-org/stripes-smart-components/tree/v7.0.0) (2021-09-27)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v6.1.0...v7.0.0)

* Fix filtering in `<LocationSelection>`, Fixes STSMACOM-523.
* Add default value for `validate` prop in `<EditableListForm>`. Fixes STSMACOM-525.
* Disable save button for `<NoteForm>` when form were no changes. Fixes STSMACOM-522.
* View Notes Record: List indentations are not retained. Fixes STSMACOM-527.
* Use `selectedIndex` when `locallyChangedQueryIndex` is not present during search. Fixes STSMACOM-526.
* Always show `<ViewCustomFieldsRecord>`, even if no custom-fields are present. Refs STSMACOM-470.
* Sort institutions, campuses and libraries in alphabetical order. Fixes STSMACOM-530.
* Make sure custom-fields fetch has returned before evaluating its result-size. Refs STSMACOM-531.
* Add validation for custom fields whitespace values. Refs BF-182.
* Fix edit a user record with a custom field. Refs STSMACOM-535.
* `<DateRangeFilter>`: use `<Datepicker>` for fields. Refs STSMACOM-493.
* Make `<DateRangeFilter>`submit on Enter key. Refs STSMACOM-494.
* Add `focusRef` prop to `<DateRangeFilter>` pointing to the last focused field. Refs STSMACOM-536.
* Add `useSetRefOnFocus` hook to support `focusRef` functionality. Refs STSMACOM-536.
* React 17. Refs STSMACOM-474.
* Disable several unit tests that don't like `react` `17`. Refs STSMACOM-541.

## [6.1.0](https://github.com/folio-org/stripes-smart-components/tree/v6.1.0) (2021-06-09)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v6.0.1...v6.1.0)

* Make the move-custom-field icon a button. Refs STSMACOM-478.
* Replace noteData type and title - with No value component. Refs STSMACOM-415.
* Organizations alternate address label in org view not showing correctly. Refs STSMACOM-497.
* Execute validation manually when record is being saved. Fixes STSMACOM-496.
* Fix `<MultiSelect>` when using `<CustomField>` via final form. Fixes STSMACOM-500.
* buggy @rehooks/local-storage 2.4.1 must be avoided. Refs STSMACOM-501.
* Fix View Notes Record: Numbered / Nested lists not retained after editing/saving. Fixes STSMACOM-498.
* hooks approach for ColumnManager. Refs STSMACOM-502.
* Avoid calling `setState` when a promise returns after unmount. Refs STSMACOM-506.
* Create/Edit Note | Added Display note as a pop-up field. Refs STSMACOM-489
* Relax `EditCustomFieldsRecord` proptypes to handle multi-select values. Refs STSMACOM-507.
* Add `NotePopupModal` component. Refs STSMACOM-509.
* Always show `<NotePopupModal>` when popup notes exist. Refs STSMACOM-515.
* Add `autofocusSearchField` prop to SearchAndSort. fixes STSMACOM-516
* Use `isSelected` prop of MCL in SearchAndSort to highlight selected item with fewer criteria properties. fixes STSMACOM-518
* Always display Notes title and hide details if not present. Refs STSMACOM-520.
* Fix `<NoteForm>` to take the screen width. Refs STSMACOM-524.

## [6.0.1](https://github.com/folio-org/stripes-smart-components/tree/v6.0.1) (2021-03-03)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v6.0.0...v6.0.1)

* Export `ConfigReduxForm`, `ConfigFinalForm`. Refs STSMACOM-490.
* Adding a new custom field focus. Refs STSMACOM-479.

## [6.0.0](https://github.com/folio-org/stripes-smart-components/tree/v6.0.0) (2021-02-25)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v5.0.0...v6.0.0)

* Require back-end permission `users.collection.get` instead of ui `ui-users.view` for ViewMetaData. Refs STSMACOM-480
* Suggested tags are showing in reverse alpha order. Refs UITAG-37
* Increase returned Note Types per response limit. Refs STSMACOM-449.
* Do not execute search automatically when query index changes. Fixes STSMACOM-350.
* `<CollapseFilterPaneButton>` must pass a string to `<ToolTip>`. Refs STSMACOM-447.
* Correctly retrieve related requests when changing a loan's due date. Refs STSMACOM-452.
* Allow configurable escaping in `makeQueryFunction`. Refs STSMACOM-454.
* Show `callout` in `EntryManager` component. Refs STSMACOM-456.
* Increase record limit for tags query in `<Tags>`. Fixes STSMACOM-457.
* Return promise from `createRecord` to make `submitting` works correctly. Fixes STCOM-782.
* Improve tags loading experience. Fixes STSMACOM-459.
* Refactor `<ClipCopy>` with `useIntl` to avoid context problems. Refs STCOR-481; Fixes STSMACOM-463.
* Extend `SearchAndSort` with the functionality to execute callback on reset search and filter button. Refs STSMACOM-465.
* Add closedByDefault prop to `<TagsAccordion>`. Fixes UIIN-308.
* AdressView headers are not translated. Fixes UIORGS-220.
* Extend `SearchAndSort` with `customPaneSub` prop to display additional elements in `paneSub`. Refs STSMACOM-467.
* Result list. Align text in the columns in the top. Refs STSMACOM-469.
* Support searching Notes by note title and note details. Refs STSMACOM-466.
* Allow submitting of Assign/Unassign Notes modal form by pressing Enter. Refs STSMACOM-471.
* Fix modal a11y issues in NoteViewPage and NoteForm components. Refs UIEH-1017.
* Refactor redux form context in `<EmbeddedAddressForm>`. Fixes STSMACOM-473.
* Use more efficient query clauses. Refs PERF-62.
* Fix axe error with `aria-label` on Assign/Unassign modal. Refs STSMACOM-475.
* Fix singular/plural translation strings. Refs STSMACOM-235.
* Fix color contrast issues with Notes Accordion Show/Edit note buttons. Refs STSMACOM-416.
* Increment `@folio/stripes-cli` to `v2`. Refs STSMACOM-481.
* Fix Edit Custom Field Settings focus issues. Fixes STSMACOM-476, STSMACOM-477.
* Upgrade `<ControlledVocab>` to final form. Refs STSMACOM-482.
* Upgrade `<AddressFieldGroup>` to final form. Refs STSMACOM-484.
* Allow the selection of remote storage locations. Refs STSMACOM-483.
* Added `<ColumnManager>`-component. Refs STSMACOM-468.
* Guard appearance of remote-storage field with `hasInterface()`. Refs STSMACOM-486.
* Fix default sorting of Notes to sort by Updated Date in ascending order. Fixes STSMACOM-487.
* Depend on `@folio/stripe-util` that is compatible with the shared peer `react-intl` `v5`.

## [5.0.0](https://github.com/folio-org/stripes-smart-components/tree/v5.0.0) (2020-10-06)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v4.1.1...v5.0.0)

* Loan Details > Successfully change due date is not read by a screenreader AND also there is a keyboard trap. Refs STSMACOM-376.
* Loan Details > Change due date| Error message is not read by screenreader Refs STSMACOM-375.
* Edit/View Custom Fields UI updates. Refs STSMACOM-355.
* Allow a user to not select any option in a single select custom field Refs UIU-1673.
* Removing aria-labelledby attribute from primary address radio button.  Fixes UIU-1641
* Remove asterisk from radio button custom field label. Fixes UIU-1700
* Apply correct styling to the save button on the edit custom fields page. Fixes STSMACOM-368
* Make checkbox custom field correctly reflect form state. Fixes UIU-1690
* Allow loading more than 10 Custom Fields. Refs STSMACOM-370.
* Fix bug with drag and drop for radio button group. Refs STSMACOM-367.
* Fix cannot select a radio button when multiple Custom Field radio button sets are created. Refs STSMACOM-373.
* Display custom fields accordion with a spinner while custom fields data is being loaded.
* Add `label` prop to `<NotesSmartAccordion>` and `createFormTitle` for `<NoteForm>`. Part of UIREQ-457.
* Introduce `basePath` prop to add ability to control the path after search is performed. Part of STSMACOM-378.
* Add new unsaved Custom Fields to accordions state. Fixes STSMACOM-352.
* Support unique ID for custom fields, required by changes to the response shape. Refs STSMACOM-339.
* Fixes to change due date modal to show correct request data.  Addresses STSMACOM-431.
* Fixing tests to use initalState rather than back-end calls for module data.
* Added code to check results of saving tag data and show appropriate toast.  Refs STSMACOM-401.
* Increment `react-router` to `^5.2`. Refs STRIPES-674.
* Add alphabetical sorting of Custom Field options. Refs STSMACOM-379.
* Add changeable content to assigned accordion to NotesView and NotesForm components. Part of UIREQ-467.
* Settings > Edit Custom Fields > change Save button label to Save & close. STSMACOM-380.
* Prevent PUT request for accordion title during drag'n'drop custom field. STSMACOM-382.
* Fix incorrect `Last updated source` in Note View metadata when record was never updated. Fixes STSMACOM-386.
* Add `entityTagsPath` to `Tags` to set custom entity tags path. Refs STSMACOM-385.
* Increase record limit for loan policy lookups in `<ChangeDueDateDialog>`. Fixes UIU-1731.
* Remove horizontal scrollbar from `ChangeDueDateDialog`. Refs STSMACOM-402.
* Use search term when filter is applied via `<SearchAndSort>`. Fixes STSMACOM-365.
* Remove Note details length limit. Refs STSMACOM-383.
* Added `headingLevel` for `<ViewMetaData>`-component. Refs STSMACOM-400.
* Fix reset the sort terms when clicking the 'Reset all' button. Fixes STSMACOM-194.
* Extended Note title max length to 255. Refs STSMACOM-335.
* Show Note details in Notes Accordion. Refs STSMACOM-353.
* Set record limit for libraries in `<LocationLookup>`. Fixes UIOR-591.
* Increase record limit for open request lookups in `<ChangeDueDateDialog>`. Fixes STSMACOM-404.
* Use search term when filter is applied via `<SearchAndSortQuery>`. Fixes STSMACOM-407.
* Remove 'no data' message displayed when saving the item. Fixes STSMACOM-384.
* Fix Custom Fields multiselect Label field not read as required. Fixes STSMACOM-363.
* Make Notes list column headings sortable. Refs STSMACOM-328.
* Refactor from `bigtest/mirage` to `miragejs`.
* Fix Custom Fields Edit page has multiple elements with the same ID. Fixes STSMACOM-410.
* Add `listFormLabel` prop to `ControlledVocab` to set header of `EditableList`. Refs STSMACOM-408.
* Show correct number of characters in NoteList details. Refs STSMACOM-411.
* Handle `react-router-dom` deprecation warnings. Refs STSMACOM-421.
* Handle 'Aged to lost' items in `<ChangeDueDateDialog>`. Refs UIU-1495.
* Fixed `Show more` button in `<NotesList>` expanding every note. Refs STSMACOM-419.
* Fix bug in `<ChangeDueDateDialog>` that saved an unwanted actionComment. Fixes STSMACOM-432.
* Increment `react-intl` to `v5`. Refs STSMACOM-433.
* Refactor PasswordValidationField to use `final-form` instead of `redux-form`. Refs STSMACOM-389.
* Increase PasswordValidationField test coverage to 80%. Refs STSMACOM-424.
* Fix `ClipCopy` success message
* `NotesList` - Suppress Edit link when user lacks edit permissions. Refs STSMACOM-430.
* Added `headerProps` property to `NotesSmartAccordion` and `NotesAccordion`. Refs STSMACOM-439.
* Execute `<ChangeDueDateDialog>` PUT requests in sequence. Refs UIU-1789.
* Add accessibility tests for Custom Fields. Refs STSMACOM-435.
* Fix bug in `<ChangeDueDateDialog>` that did not allow data to be updated. Fixes STSMACOM-441.
* Move inter-stripes deps to peers. Refs STSMACOM-442.
* Move `moment` to `peerDependencies`. Ref STSMACOM-443.
* Fix invalid ARIA attribute order in `<EditableList>`. Fixes UIEH-963.


## [4.1.0](https://github.com/folio-org/stripes-smart-components/tree/v4.1.0) (2020-06-08)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v4.0.0...v4.1.0)

* `<Notes>` `onToggle` prop is optional.
* Correctly show custom fields' `<MultiSelect>` validation message.
* Vastly increase custom fields test coverage. Refs STSMACOM-331.
* Correctly prefix translation keys in `<IntlHarness>` so l10n in tests actually works!
* `<Settings>` supports new optional `additionalRoutes` property, an array of `<Route>` objects that are included in the `<Settings>` component's routing for its sub-pane, but which are not displayed in the visible list of settings sections.
* Use `UNSAFE_` prefix for deprecated React methods. We know, we know. Refs STSMACOM-324.
* Handle 'claimed returned' items in `<ChangeDueDate>`. Refs UIU-1260.
* Sort custom fields' input types. Refs STSMACOM-394.

## [4.0.0](https://github.com/folio-org/stripes-smart-components/tree/v4.0.0) (2020-05-20)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v3.1.0...v4.0.0)

* Increment `react-intl` to `v4.5`. Refs STRIPES-672.
* Do not use translations from `ui-circulation`; that module may not be present.
* Test clean-up etc related to the babel-7 upgrade. Refs STCOR-381.

## 3.2.0 (UNRELEASED)

* Custom fields: create page accordions for create/edit/view record. UIU-1279.
* Custom fields: apply checkbox vertical alignment. Refs UIU-1527.
* Add optional prop `hasNewButton` to `SearchAndSort` component. Refs UIREQ-415.
* Modify change due date dialog behavior to report successes and failures. Refs UIU-1516.
* Support custom `getEntity` and `getEntityTags` methods in `Tags` component (UIDATIMP-461)
* Check if the component exists for `customField.type` before rendering. Fixes STSMACOM-333.
* Change `redirectToView`, `redirectToEdit` props in CustomFields to `viewRoute` and `editRoute`. Refs UIU-1594.
* Add support for `SINGLE_SELECT_DROPDOWN` Custom Field in User View/Edit/Create. Refs UIU-1565.
* Prevent `ProxyManager` form submission from propagating to outer forms. Fixes UIREQ-449, UIREQ-454.
* Marked Note Title field as required. Fixes STSMACOM-323.
* Added `PersistedPaneset` component.
* Pin `moment` at `~2.24.0`. Refs STRIPES-678.
* Custom fields: Single select dropdown. Refs STSMACOM-285.
* Custom fields: Multi-select dropdown. Refs STSMACOM-326.
* Custom fields: Radio button set. Refs STSMACOM-292.
* Entry Manager: hide Edit button when actions menu is enabled. Refs UICIRC-437.
* Custom fields: support redux-form and final-form.
* Add support for `MULTI_SELECT` Custom Field in User View/Edit/Create. Refs UIU-1569.
* Add drag and drop support for Custom Fields. Refs STSMACOM-267.

## [3.1.0](https://github.com/folio-org/stripes-smart-components/tree/v3.1.0) (2020-03-16)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v3.0.0...v3.1.0)

* Notes: relocate expand-all accordion label. Refs STSMACOM-313.
* Custom fields: provide `checkbox` input type. Refs STSMACOM-314.
* Custom fields: allow change to accordion label. Refs STSMACOM-275.
* Handle tags with special characters. Refs STSMACOM-257 STSMACOM-294.
* Custom fields: accept required permissions props. Refs UIU-1492.

## [3.0.0](https://github.com/folio-org/stripes-smart-components/tree/v3.0.0) (2020-03-04)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v2.12.0...v3.0.0)

* Keep search term around after browser refresh. Fixes STSMACOM-271.
* Added integration point for `resultOffset`, which supports `stripes-components` result list "load more" button. Refs STCON-57.
* Reset `resultCount` and `resultOffset` when sorting. Fixes STSMACOM-269.
* `<EditableList>`: Disable the actions in existing rows when another item is being created or edited. Refs STCOM-624.
* Improve accessibility, add attribute `aria-label` to `nav` tag in Settings. Refs UICAL-85.
* Bump `<ControlledVocab>` fetch limit to 2000. Refs STSMACOM-296.
* Increase of character limit for notes to 3500. Refs STSMACOM-295.
* Added support for periods in filter values.
* Escape quotes and backslashes in the values inserted into CQL queries. Refs UIIN-589.
* Display `effective call number prefix`, `call number`, `call number suffix`, `enumeration`, `chronology`, `volume` in loans contexts. Refs UIU-1391.
* Handle (i.e., reject) 'declared lost' items in `<ChangeDueDateDialog>`. Refs UIU-1207.
* Create UI permissions for Custom Fields. Refs UIU-1492

## [2.12.0](https://github.com/folio-org/stripes-smart-components/tree/v2.12.0) (2019-12-04)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v2.11.0...v2.12.0)

* Update `locallyChangedSearchTerm` only when query from resourceQuery matches query param from URL. Refs UUIN-758.
* Retrieve up to 100k of requested user loans instead of 10 in change due date dialog. Refs UIU-1293.
* Show notes in alphabetical order. Refs UINOTES-59.
* Show "unknown count" message instead of "999,999,999". Refs STSMACOM-259.
* `<SearchAndSort>` should accept a function to determine some routes. Refs STSMACOM-251.
* Add `<Spinner>` to `<ChangeDueDateDialog>` while loans are loading. Refs UIU-1379.
* Better error display for `<EditableList>`. Refs STSMACOM-264.
* Notes form refactor. Refs STSMACOM-270.

## [2.11.0](https://github.com/folio-org/stripes-smart-components/tree/v2.11.0) (2019-09-25)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v2.10.0...v2.11.0)

* Better handling of server errors in `<ControlledVocab>`. STSMACOM-227.

## [2.10.0](https://github.com/folio-org/stripes-smart-components/tree/v2.10.0) (2019-09-09)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v2.9.0...v2.10.0)

* Pluralize notes translation string. Refs STSMACOM-241.
* Prevent multiple clicks on `<ControlledVocab>`'s `New` button. STCOM-539
* Centralize `<Notes>` tests instead of distributing them across all implementing apps. Refs STSMACOM-241.
* Move expand/collapse filter-pane button into the filter-pane itself. STSMACOM-233
* Pass correct prop to `<AddressFieldGroup>` translation.
* Suppress Okapi error related to reference constraint violations. ERM-390
* Allow suppression of sort for some column headers. Refs UIOR-292
* Use `rowUpdater` prop for `MultiColumnList` in `EditableList, ControlledVocab, ChangeDueDateDialog`. Refs STCOM-363
* Update interactor for `Notes Accordion`. Refs STCOM-363

## [2.9.0](https://github.com/folio-org/stripes-smart-components/tree/v2.9.0) (2019-08-21)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v2.8.0...v2.9.0)

* Retain search query when returning to search and sort app. Part of STSMACOM-232.
* Reset results when search field is cleared out manually. Fixes STCOM-549.
* Add possibility to hide assign button on notes accordion. Refs STSMACOM-236.
* Filter `<Note>`s by type. Refs STSMACOM-237.
* Clearer language throughout `<Note>` modals. Refs STSMACOM-338, STSMACOM-239, STSMACOM-240.
* Bump react-final-form version to 6, consistent with other modules.
* Hide new-record route and button when there is no permission to use it. Refs UIORGS-79.
* Correctly describe `<EntryManager>`'s PropTypes to avoid erroneous console warnings.
* `<EditableList>`: Disable New button when editing row. Refs STCOM-539.

## [2.8.0](https://github.com/folio-org/stripes-smart-components/tree/v2.8.0) (2019-07-24)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v2.7.2...v2.8.0)

* `<SearchAndSort>` accepts `title` to set the results-pane headline. Refs UIOR-298.
* `<EditableList>` layout is stable when validation errors are present and prevents validation on cancel. Fixes UIORG-81.
* `<ControlledVocab>` accepts optional new `actuatorType` property. If set to `'refdata'`, it performs different back-end operations to maintain the vocabulary, as described in [_API to the Refdata system_](https://github.com/openlibraryenvironment/ui-directory/blob/master/doc/refdata-api.md). Fixes [ReShare issue PR-189](https://openlibraryenvironment.atlassian.net/browse/PR-189). Available from v2.7.3.
* Remove permissions related to the (deprecated and removed) earlier implementation of Notes (STSMACOM-224)
* `<ControlledVocab>` displays error message when save fails. Fixes STSMACOM-165.
* `<AddressFieldGroup>` i18n. Fixes STSMACOM-170.
* Reset `<SearchField>` with an empty string instead of undefined. Fixes UIIN-615.
* Fix requests count and alert message after loan due date changed. Refs UIU-1070.
* Pass `permissions` to `setupApplication` so tests can configure their own permissions. Fixes STSMACOM-231.
* Fix `<ViewMetaData>` so it doesn't blow the stack when creator and updater differ. Fixes STSMACOM-230.

## [2.7.2](https://github.com/folio-org/stripes-smart-components/tree/v2.7.2) (2019-06-11)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v2.7.1...v2.7.2)

* Fix `<ChangeDueDateDialog>` flickering during due date change. Refs UIU-1065.

## [2.7.1](https://github.com/folio-org/stripes-smart-components/tree/v2.7.1) (2019-06-10)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v2.7.0...v2.7.1)

* `<Notes/NotesSmartAccordion>` now includes permissions check. Refs STSMACOM-223.

## [2.7.0](https://github.com/folio-org/stripes-smart-components/tree/v2.7.0) (2019-06-07)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v2.6.3...v2.7.0)

* Lots of  `<Notes>` work. Refs STSMACOM-195, STSMACOM-196.
* add `renderNavigation` prop to `<SearchAndSort>`. Refs UIOR-27.
* better test instrumentation for `<ControlledVocab>`. Refs UIORG-163.
* add `parseRow` prop to `<ControlledVocab>` to store complex values. Refs UINV-6.
* stripes-form v2.6.0
* Allow for passing queryTemplate as a function to makeQueryFunction. Refs UIU-1068.

## [2.6.3](https://github.com/folio-org/stripes-smart-components/tree/v2.6.3) (2019-05-10)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v2.6.2...v2.6.3)

* stripes-form v2.5.0

## [2.6.2](https://github.com/folio-org/stripes-smart-components/tree/v2.6.2) (2019-05-10)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v2.5.0...v2.6.2)

* Case-insensitive location sort. Fixes STSMACOM-192.
* Accept `props.onCloseNewRecord` so clients can do what they choose. Refs UIREQ-244.
* Pass `clientGeneratePk` prop into manifest option, supporting server-side modules that supply IDs of new records.
* `<ControlledVocab>` accepts optional `limitParam` prop, for when that parameter is not called `limit`.
* Create `NoteForm` component

## [2.5.0](https://github.com/folio-org/stripes-smart-components/tree/v2.5.0) (2019-04-25)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v2.4.0...v2.5.0)

* Turned off sideEffects to enable tree-shaking for production builds. Refs STRIPES-564 and STRIPES-581.
* Improve display handling of `<ControlledVocab>` metadata. Refs STSMACOM-181, STSMACOM-182, STSMACOM-183, UIU-873, UIIN-462.
* Refactor `<ViewMetaData>` a la `<ControlledVocab>` to avoid permissions problems and simplify, simplify.

## [2.4.0](https://github.com/folio-org/stripes-smart-components/tree/v2.4.0) (2019-04-14)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v2.3.0...v2.4.0)

* Add `<SearchAndSortQuery>` component - a composable building block for search and sort patterns. [See Readme](https://github.com/folio-org/stripes-smart-components/lib/SearchAndSort/SearchAndSortQuery.md). Completes STSMACOM-179.
* Increase location fetch limit. Refs STSMACOM-180.
* Provide IDs for `<EntrySelector>`'s action menu buttons.

## [2.3.0](https://github.com/folio-org/stripes-smart-components/tree/v2.3.0) (2019-03-28)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v2.2.0...v2.3.0)

* Increment `stripes-core` to v3.3.0, and `stripes-form` to v2.3.0, including React 16.8.

## [2.2.0](https://github.com/folio-org/stripes-smart-components/tree/v2.2.0) (2019-03-22)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v2.1.0...v2.2.0)

* Increment `stripes-connect` to v5.0.0, `stripes-core` to v3.2.0, and `stripes-form` to v2.2.0.

## [2.1.0](https://github.com/folio-org/stripes-smart-components/tree/v2.1.0) (2019-03-14)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v2.0.1...v2.1.0)

* Export more SearchAndSort building blocks for use in other projects. Refs UIDATIMP-47.
* Update ARIA-roles in SearchAndSort and EditableList. Fix for STCOM-365
* Add "remove" to `EntryManager`'s action menu. Refs UICIRC-108.
* Add confirmation modal when removing entries via action menu. Refs UICIRC-109.
* Use columns' static labels, not their translated aliases, for sorting in `<SearchAndSort>`. Fixes STSMACOM-93.
* Restore predictable `id` attributes to checkboxes created by `<CheckboxFilter>`. Refs UISE-97.
* Extract static strings for translation. Fixes STSMACOM-169, STSMACOM-175.
* Only clear resource query when SearchAndSort runs in a plugin mode. Refs ERM-72.
* Modify `ViewMetaData` component to render system user (UIDATIMP-156)
* Update user data when props changed in `ViewMetaData` component. Fix for STSMACOM-177

## [2.0.2](https://github.com/folio-org/stripes-smart-components/tree/v2.0.2) (2019-03-13)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v2.0.1...v2.0.2)
’’
* Make stripes dependencies more strict with ~ instead of ^. Refs STRIPES-608.

## [2.0.1](https://github.com/folio-org/stripes-smart-components/tree/v2.0.1) (2019-01-17)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v2.0.0...v2.0.1)

* Require `stripes-connect` `4.x` and `stripes-form` `2.x`

## [2.0.0](https://github.com/folio-org/stripes-smart-components/tree/v2.0.0) (2019-01-16)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v1.12.0...v2.0.0)

* Lenient label proptypes accept a node in order to receive a `<FormattedMessage>`. Available from v1.12.1.
* Provide `contentLabel` to `<Layer>` from `<EntryManager>`. Available from v1.12.2.
* Refactor proxy fetching in `<ProxyManager>`. Fixes STSMACOM-154. Available from v1.12.3.
* Fix no results found message. Fixes STSMACOM-155.
* Remove `noOverflow` from `<EntrySelector>` list pane. Ref UIU-764.
* Label `<UserLink>` as deprecated. Refs STRIPES-577.
* Narrow use of `<LoanList>`
* Remove `<Notes>`
* Remove `<UserLink>`

## [1.12.0](https://github.com/folio-org/stripes-smart-components/tree/v1.12.0) (2018-11-29)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v1.11.0...v1.12.0)

* Add stopPropagation to search from. Refs UIU-731.
* Reset query resource to initial values on unmount. Refs UIU-733.
* Move `<EntrySelector>` from `stripes-components`
* Removed deprecated actionMenuItems-prop. Fixes STSMACOM-147.

## [1.11.0](https://github.com/folio-org/stripes-smart-components/tree/v1.11.0) (2018-11-19)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v1.10.0...v1.11.0)

* Add clone option to `EntryManager`. Fixes STSMACOM-134.
* Add ability to pass custom add menu component to `EntryManager`. Fixes STSMACOM-136.
* Use react-intl directly instead of stripes.intl
* Enable tags by default. Part of UITAG-8.
* Add parseInitialValues to entry wrapper. Fixes STSMACOM-137.
* `ControlledVocab` accepts `sortby` to override its default ordering. Refs MODUSERS-98, fixes STSMACOM-139. Available from v1.10.1.
* Show details view of the newly created record after duplication. Fixes STSMACOM-140.
* Open details screen after new record is created. Fixes STSMACOM-141.
* Internalize logic of `<UserLink>` into `<ControlledVocab>` for efficiency. Fixes STSMACOM-142. Available from v1.10.2.
* Remove `<Paneset>` from `<Settings>`
* Clear query resource on `SearchAndSort` component unmount. Fixes STSMACOM-146.
* Replace `formatMessage()` with `<FormattedMessage>` in `<SearchAndSort>`
* Use create-new-button attributes consistently.
* Validate callouts before calling them.
* Consistent id attributes for `<EntryManager>` buttons.

## [1.10.0](https://github.com/folio-org/stripes-smart-components/tree/v1.10.0)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v1.9.0...v1.10.0)
(2018-10-04)
* Switched css variables to use kebab-case.
* Copy `craftLayerUrl()` into `<SearchAndSort>`.
* Export `LocationSelection` and `makeQueryFunction`.

## [1.9.0](https://github.com/folio-org/stripes-smart-components/tree/v1.9.0) (2018-10-02)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v1.8.3...v1.9.0)

* Introduce `getHelperResourcePath` prop. Fixes STSMACOM-131.
* Remove notes helper app from `<SearchAndSort>`
* Move `stripes-form` to dependencies

## [1.8.3](https://github.com/folio-org/stripes-smart-components/tree/v1.8.3) (2018-09-19)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v1.8.0...v1.8.3)

* Fix tags autosuggest subsort. Fixes STSMACOM-123.
* Updated localized string "searchResultsCountHeader" to use sentence casing. (STCOM-339)
* Update `stripes-form` dependency to v1.0.0
* Move stripes-core to `peerDependencies`. Part of STRIPES-557.

## [1.8.0](https://github.com/folio-org/stripes-smart-components/tree/v1.8.0) (2018-09-17)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v1.7.1...v1.8.0)

* Add missing components to index.js exports

## [1.7.1](https://github.com/folio-org/stripes-smart-components/tree/v1.7.1) (2018-09-13)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v1.7.0...v1.7.1)

* Additional German, Portuguese translations.

## [1.7.0](https://github.com/folio-org/stripes-smart-components/tree/v1.7.0) (2018-09-13)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v1.5.0...v1.7.0)

* Migrate components from stripes-components: `AddressFieldGroup`, `EditableList`, `Settings`. `makeQueryFunction`, `nsQueryFunctions`. Refs STCOM-298, STCOM-322.
* Use `MultiSelection` for tags. Part of STSMACOM-113.
* Fixed `SearchAndSort` row URL creation for subapps (e.g., `/finance/funds`).
* Fix sorting of filtered items. Introduce Callout for new tags. Part of STSMACOM-113.
* Clean up old babel dependencies, et al. Refs STCOR-230.

## [1.5.0](https://github.com/folio-org/stripes-smart-components/tree/v1.5.0) (2018-09-05)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v1.4.0...v1.5.0)

* Removed unused packages from package.json. Refs STRIPES-490.
* Upgrade `<SearchAndSort>` to use new filter-related APIs. Fixes STSMACOM-35 and resolves STRIPES-493.
* Store local changes to search term in component state, and render from that. Fixes STSMACOM-33.
* Fix regression: reset-search button had stopped working. Fixes STSMACOM-36.
* Emit "Loading..." message rather than "no hits" before search-results arrive. Fixes STSMACOM-38.
* Correctly reset query value when clearing search results. Fixes STSMACOM-39.
* Pass requested props on through to the detail view. Toward UIIN-34.
* Support the `<MultiColumnList>` property `columnWidths`. Fixes STSMACOM-40.
* `<SearchAndSort>` passes `searchableIndexes`, `selectedIndex` and `onChangeIndex` through to `<FilterPaneSearch>`. Fixes STSMACOM-41.
* `<SearchAndSort>`'s clear-search button now clears only the query, leaving the filters and sort-order untouched. Fixes STSMACOM-42.
* Cleanup `<EntryForm>`. Fixes STSMACOM-43.
* `<SearchAndSort>`'s Filters pane can now be toggled between open and closed. Refs STCOM-164.
* When a search result is winnowed to one record, show it. Fixes UIIN-58.
* In record-display area, distinguish between loading, error and neither. Fixes STSMACOM-46.
* In `<SearchAndSort>`, allow the maximum number of sort-keys to be specified by the new `maxSortKeys` property. Fixes STSMACOM-45.
* Support the optional `filterChangeCallback` property, a function that is passed the filter state when it changes. Fixes STSMACOM-47.
* Fall back to rendering full record if `onSelectRow` function returns null. Fixes STSMACOM-49.
* Introduce `<ConfigManager>` component. Fixes STSMACOM-51.
* UIIN-58's show-single-result feature should be optional and default to false. Refs UIREQ-60, UICHKOUT-54, UIU-373; fixes STSMACOM-52.
* Appease eslint-config-stripes. Fixes STSMACOM-56.
* Support `searchableIndexesPlaceholder` property. Fixes STSMACOM-62.
* Update `<SearchAndSort>` documentation for eight new properties. Fixes STSMACOM-63.
* Autocomplete @mentioned usernames in notes. STSMACOM-4. Available from v1.4.1.
* Happy lint, happy life. Refs STSMACOM-56. Available from v1.4.2.
* Optionally derive some `<SearchAndSort>` params from props.packageInfo. Refs STSMACOM-64. Available from v1.4.3.
* Always derive some `<SearchAndSort>` params `props.packageInfo`. Refs STSMACOM-64. Available from v1.4.4.
* Optionally prevent `<SearchAndSort>` from showing create or edit panes. Refs UIPFU-6. Available from v1.4.5.
* Provide HTML-id for `<ConfigManager>` save button for easy access by tests. Refs UITEST-20. Available from v1.4.6.
* In `<SearchAndSort>`, all references to `parentProps` (except in app-specific sub-components) are via a `ResourcesAnalyzer` object. Fixes STSMACOM-65.
* Do not destroy `<ConfigForm>` on unmount. Refs UIORG-53. Available from v1.4.6.
* Change `ResourcesAnalyzer` API so that constructor takes top-level props. Fixes STSMACOM-68.
* Switch `ResourcesAnalyzer` API to use a factory method. Fixes STSMACOM-69.
* Add optional `apolloResource` property to `<SearchAndSort>`, for use of resource analyzer. Fixes STSMACOM-70.
* Allow `<ConfigManager>` to massage form values before save. Fixes STSMACOM-71.
* Internationalize `<EntryManager>`. Fixes STSMACOM-76, STSMACOM-78.
* Added functionality to `<ControlledVocab>` to render updated metadata, usage counts and confirm deletion requests. Refs STCOM-228.
* Added `<UserName>` and `<UserLink>` components to render names/links based on FOLIO User IDs. Refs STCOM-228.
* Extend ResourcesAnalyzer to work for GraphQL-provided resources. Mutations not yet supported. Fixes STSMACOM-66.
* Extract proxy modal into `<ProxyManager>`. Fixes STSMACOM-58.
* Ignore `yarn-error.log` file. Refs STRIPES-517.
* Guarantee `stripes` object is available to new-record components. Fixes STSMACOM-75. Available from v1.4.8.
* Introduced a new `<LocationLookup>` component. Fixes STSMACOM-79. Available from v1.4.9.
* Introduced a new `<LocationSelection>` component. Fixes STSMACOM-82. Available from v1.4.10.
* Added a more user friendly empty message to the results list.
* Improve search field in `<SearchAndSort>` component. Fixes STSMACOM-81.
* Guard against selecting new-record row when no mutations available. Fixes STSMACOM-83. Available from v1.4.11.
* Move `<ViewMetaData>` to stripes-smart-components. Fixes STSMACOM-84.
* `<ControlledVocab>` rows may be filtered. Refs UIORG-61, UIORG-65. Available from v1.4.12.
* Enable correct error-handling when using GraphQL. Fixes STSMACOM-74.
* Enhance `<SearchAndSort>` to handle GraphQL responses. Fixes STSMACOM-59.
* Add support for inactive location confirmation. Refs UIIN-121, STSMACOM-85.
* `<NoResultsMessage>` now uses the new resources-analyzer method `failureMessage` when reporting errors. Fixes STSMACOM-88.
* Placeholder comment about `notifyOnNetworkStatusChange`. Interim fix for STSMACOM-89.
* Move the GraphQL pagination code into the ResourcesAnalyzer. Fixes STSMACOM-90.
* Move the stripes-connect pagination code into the ResourcesAnalyzer. Fixes STSMACOM-91.
* Rename ResourcesAnalyzer to ConnectedSource. Fixes STSMACOM-95.
* Break ConnectedSource into multiple source files. Fixes STSMACOM-97.
* Support paging in `<SearchAndSort>`'s use of GraphQL. Fixes STSMACOM-72.
* Always display sole hit when narrowing down to one result. Fixes STSMACOM-98.
* Adjust buttons on `<LocationLookup>` popup. Fixes STSMACOM-96.
* `<ProxyManager>` now obeys "user cannot request for sponsor" setting. Fixes STSMACOM-101.
* Fix autoprefixer console warning about `stretch`. Fixes STSMACOM-102.
* Relocate translation files per STCOR-211. Fixes STSMACOM-104.
* Added to `<ControlledVocab>` a `readOnlyFields` prop. Refs UIIN-150, UIIN-151, UIIN-152.
* `<ControlledVocab>` now (by default) suppresses edit/delete actions on records that have a truthy `readOnly` prop. Fixes STSMACOM-103.
* Use `<LocationSelection>` component in location lookup popup. Fixes STSMACOM-94.
* CSS magic to avoid truncated names in `<ControlledVocab>`. Fixes STSMACOM-99.
* Update `<ProxyManager>` to the new proxy structure. Fixes STSMACOM-105.
* `<UserLink>` only renders a link if user has permission to follow it. Fixes STSMACOM-106, refs UIORG-76.
* Added `<ChangeDueDateDialog>` component and its child components. Refs UIU-497.
* Added `<LoanList>` component. Refs UIU-497.
* Update path to stripes-components previously nested within lib/structures. Refs STCOM-277.
* `<ControlledVocab>` will optionally hide its list and display a reason why. Refs UIORG-83.
* Turn off enforceFocus on `<LocationModal>`. Fixes STSMACOM-109.
* Add extra check to `<EntryManager>` to recognize add/edit mode. Fixes STSMACOM-110.
* Display translated module title, not translation key, in `<SearchAndSort>`. Fixes STSMACOM-111.
* Allow for choosing empty value in `<LocationSelection>` and `<LocationLookup>`. Refs UIIN-198.
* Increase default location-limit in `<LocationModal>`. Available from v1.4.18.
* Cache user object metadata in `<ControlledVocab>`; it's faster. Fixes STCOM-308.
* Refactor `<EntryManager>` to support anointed resource. Fixes STCOR-231.
* Retrieve more locations via `<LocationSelection>`. Refs UIORG-91.
* Provide an id prop to `<ConfirmationModal>` to avoid it autogenerating one for us. Refs STCOM-317. Available from v1.4.23.
* Initial support for tags on individual records. Toward STSMACOM-113, FOLIO-1303. Available from v1.4.24.
* Update version of @folio/react-intl-safe-html. Fixes STRIPES-545.
* Add custom field validation for `<ControlledVocab>`. Fixes STSMACOM-114.
* Check for `<ControlledVocab>` errors more carefully. Refs STSMACOM-114. Available from v1.4.26.
* Cleaner handling of result-count header. Refs STSMACOM-108. Available from v1.4.27.
* Lock react-bootstrap to v0.32.1 to avoid buggy babel-runtime 7.0.0-beta.42 dep. Refs FOLIO-1425. Available from v1.4.28.
* New optional `notLoadedMessage` prop for `<SearchAndSort>`. Fixes STSMACOM-116. Available from v1.4.29.
* Fix initial query string to keep searchField updated. Fixes STSMACOM-119.
* Wait until settings load before rendering the form. Refs UICIRC-75. Available from v1.4.32.
* Added `<PasswordStrength>` component with EN translations. Refs UIU-516.
* Added "tai-password-strength" to `package.json` for PasswordStrength. Refs UIU-516.

## [1.4.0](https://github.com/folio-org/stripes-smart-components/tree/v1.4.0) (2017-11-29)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v1.3.0...v1.4.0)

* Remove `search` URL parameter from `<SearchAndSort>`. Fixes STSMACOM-27.
* `<SearchAndSort>` honours the "initialPath" property. Fixes STSMACOM-28.
* `<SearchAndSort>` removes all existing anointed-resource properties when resetting the search. Fixes STSMACOM-30.
* `<SearchAndSort>` no longer replicates URL state in component state. Fixes STSMACOM-29.

## [1.3.0](https://github.com/folio-org/stripes-smart-components/tree/v1.3.0) (2017-11-28)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v1.2.0...v1.3.0)

* Status of notes pane is now reflected in the URL: the `notes` part of the query may be absent for no notes pane, `true` to display it, or the UUID of a specific note. Fixes STSMACOM-19.
* `<SearchAndSort>` made less stringent in which properties are required, so that it now supports read-only modules with no need for editing or new-record creation. Fixes STSMACOM-24.
* `<SearchAndSort>` temporarily sets both `query` and `search` URL parameters. Fixes STSMACOM-25; see rationale in comments to  UISE-13.

## [1.2.0](https://github.com/folio-org/stripes-smart-components/tree/v1.2.0) (2017-11-23)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v1.1.0...v1.2.0)

* `<EntryManager>` uses "Create ${item}" instead of "New ${item}". Refs UICIRC-20.
* Add generic `<SearchAndSort>` component. Fixes STSMACOM-21.
* Add [documentation for `<SearchAndSort>`](lib/SearchAndSort/readme.md). Fixes STSMACOM-22.
* Downgrade `stripes-logger` from a true dependency to a peer-dependency.
* Upgrade Stripes dependencies:
  * stripes-components 1.8.0 to 1.9.0
  * stripes-form 0.8.0 to 0.8.1
  * stripes-connect 2.3.0 to 3.0.0-pre.1
  * stripes-core 1.13.0 to 2.8.0

## [1.1.0](https://github.com/folio-org/stripes-smart-components/tree/v1.1.0) (2017-11-09)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v1.0.1...v1.1.0)

* Cleanup `package.json`; this is not a Stripes Module. Fixes STSMACOM-9.
* Show `<Note>` author's name, not their UUID. Fixes STSMACOM-5.
* `<EntryManager>` helps manage CRUD operations. Fixes STSMACOM-12.
* `<EntryManager>` passes along `validate()` function. Fixes STSMACOM-15.
* `<EntryManager>` sets detail-pane title based on selected entry. Refs UICIRC-20 Scenario 5
*  Add `defaultEntry` to `<EntryManager>`. Fixes STSMACOM-18.

## [1.0.1](https://github.com/folio-org/stripes-smart-components/tree/v1.0.1) (2017-10-11)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v0.3.0...v1.0.1)

* Change NPM module name to stripes-smart-components. Fixes STSMACOM-7.

## [0.3.0](https://github.com/folio-org/stripes-util-notes/tree/v0.3.0) (2017-10-11)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v0.2.0...v0.3.0)

* Add `<ControlledVocab>`. Fixes the stripes-smart-components part of STSMACOM-6
* Upgrade stripes-components dependency to v1.8.

## [0.2.0](https://github.com/folio-org/stripes-util-notes/tree/v0.2.0) (2017-10-04)
[Full Changelog](https://github.com/folio-org/stripes-smart-components/compare/v0.1.0...v0.2.0)

* Refactor all components out of `stripes-components`. STSMACOM-2.

## [0.1.0](https://github.com/folio-org/stripes-util-notes/tree/v0.1.0) (2017-09-07)

* First version to have a documented change-log. Each subsequent version will
  describe its differences from the previous one.
