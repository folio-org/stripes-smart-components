# Password Validation Field

## Introduction

Password validation component validates passwords againts reg-ex rules retrieved via API.

## Usage

A `react-final-form` field. It must render inside a react-query `QueryClientProvider` (provided by stripes-core) and a `<Form>`. 

```javascript
import { PasswordValidationField } from '@folio/stripes-smart-components';

<PasswordValidationField
  id="new-password"
  name="newPassword"
  label="Label"
  username="diku_admin"
/>
```

## Props

* `username` (required): substituted into the `no_user_name` rule.
* `token`: sent as `x-okapi-token` when fetching rules, for use before login.
* `validate`: array of extra validators, run before the rules.
* `validationHandler`: `(errors: string[]) => node`, maps failed rule message ids to an error.
* Any other props go to `<Field>`, and may override `type` (default `password`) and `component` (default `TextField`).

The field is disabled while the rules load, so no value can be entered before validation is possible. If the rules fail to load, the field is enabled and no rule validation is applied.

