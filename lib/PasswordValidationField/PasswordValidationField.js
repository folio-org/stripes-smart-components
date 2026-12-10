import { useCallback } from 'react';
import PropTypes from 'prop-types';
import { FormattedMessage } from 'react-intl';
import { useQuery } from 'react-query';
import { Field } from 'react-final-form';
import isEmpty from 'lodash/isEmpty';

import { TextField } from '@folio/stripes-components';
import { useNamespace, useOkapiKy } from '@folio/stripes-core';

const NO_USER_NAME_RULE_NAME = 'no_user_name';
const USER_NAME_PLACEHOLDER = '<USER_NAME>';
const NO_VALIDATORS = [];

const defaultValidationHandler = (errors) => {
  if (!isEmpty(errors)) {
    const last = errors[errors.length - 1];
    return (
      <span data-test-invalid-password={last}>
        <FormattedMessage id={`stripes-smart-components.${last}`} />
      </span>
    );
  }

  return undefined;
};

const getErrors = (rules, value, username) => rules
  .filter(({ expression }) => expression)
  .reduce((errors, { errMessageId, expression, name }) => {
    const parsed = (name === NO_USER_NAME_RULE_NAME)
      ? expression.replace(USER_NAME_PLACEHOLDER, username)
      : expression;

    if (!new RegExp(parsed).test(value)) {
      errors.push(errMessageId);
    }

    return errors;
  }, []);

/**
 * A react-final-form <Field> that validates a password against the rules
 * served by `tenant/rules`. Extra props are passed through to <Field>, and
 * may override `type` and `component`.
 */
const PasswordValidationField = ({
  token = '',
  username,
  validate = NO_VALIDATORS,
  validationHandler = defaultValidationHandler,
  ...fieldProps
}) => {
  const ky = useOkapiKy();

  const { data: rules, isLoading } = useQuery({
    queryKey: [useNamespace({ key: 'password-rules' })[0], token],
    queryFn: () => ky.get('tenant/rules', {
      searchParams: { limit: 100, query: 'ruleState=="ENABLED"' },
      ...(token ? { headers: { 'x-okapi-token': token } } : {}),
    }).json(),
    select: (data) => data.rules,
  });

  const validatePassword = useCallback((value) => {
    if (!rules) return undefined;
    return validationHandler(getErrors(rules, value, username));
  }, [rules, username, validationHandler]);

  // first validator to return an error wins; rules run last
  const composedValidate = useCallback(
    (value, allValues, meta) => [...validate, validatePassword]
      .reduce((error, fn) => error || fn(value, allValues, meta), undefined),
    [validate, validatePassword],
  );

  return (
    <Field
      type="password"
      component={TextField}
      {...fieldProps}
      // final-form won't re-validate when the rules arrive, so block input
      // until then; if loading fails the field is enabled, just without rules
      disabled={isLoading || fieldProps.disabled}
      validate={composedValidate}
    />
  );
};

PasswordValidationField.propTypes = {
  token: PropTypes.string,
  username: PropTypes.string.isRequired,
  validate: PropTypes.arrayOf(PropTypes.func),
  validationHandler: PropTypes.func,
};

export default PasswordValidationField;
