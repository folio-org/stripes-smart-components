import { QueryClient, QueryClientProvider } from 'react-query';
import { Form } from 'react-final-form';

import { act, render, screen, waitFor } from '@folio/jest-config-stripes/testing-library/react';
import userEvent from '@folio/jest-config-stripes/testing-library/user-event';
import { TextField } from '@folio/stripes-components';
import { useOkapiKy } from '@folio/stripes-core';

import PasswordValidationField from './PasswordValidationField';

// the global TextField mock expects a final-form `input` prop
TextField.mockImplementation(({ input, meta, id, type, disabled }) => (
  <div>
    <input id={id} type={type} disabled={disabled} data-testid="pw" {...input} />
    {meta.touched && meta.error}
  </div>
));

const rules = [
  { name: 'password_length', expression: '^.{8,}$', errMessageId: 'password.length.invalid' },
  { name: 'no_user_name', expression: '^(?!.*<USER_NAME>).*$', errMessageId: 'password.username.invalid' },
];

const ky = { get: jest.fn() };

// Resolves once the rules query has succeeded, so the resulting re-render
// happens inside waitFor's act() scope rather than after the test ends.
const renderField = async (props = {}) => {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  const result = render(
    <QueryClientProvider client={client}>
      <Form onSubmit={() => {}}>
        {() => (
          <PasswordValidationField
            id="pw"
            name="password"
            username="bob"
            {...props}
          />
        )}
      </Form>
    </QueryClientProvider>
  );

  await waitFor(() => {
    expect(client.getQueryCache().findAll().map(q => q.state.status)).toEqual(['success']);
  });

  return result;
};

describe('PasswordValidationField', () => {
  beforeEach(() => {
    ky.get.mockReturnValue({ json: () => Promise.resolve({ rules }) });
    useOkapiKy.mockReturnValue(ky);
  });

  afterEach(() => jest.clearAllMocks());

  it('requests enabled rules, sending the token when given', async () => {
    await renderField({ token: 'abc' });

    expect(ky.get).toHaveBeenCalledWith('tenant/rules', {
      searchParams: { limit: 100, query: 'ruleState=="ENABLED"' },
      headers: { 'x-okapi-token': 'abc' },
    });
  });

  it('renders a password input by default and lets the caller override type', async () => {
    const { unmount } = await renderField();
    expect(screen.getByTestId('pw')).toHaveAttribute('type', 'password');
    unmount();

    await renderField({ type: 'text' });
    expect(screen.getByTestId('pw')).toHaveAttribute('type', 'text');
  });

  it('shows the last failing rule', async () => {
    await renderField({ validationHandler: errors => errors.join(',') });

    await userEvent.type(screen.getByTestId('pw'), 'bob');
    await userEvent.tab();

    expect(await screen.findByText('password.length.invalid,password.username.invalid')).toBeInTheDocument();
  });

  it('is disabled until the rules have loaded', async () => {
    let resolveRules;
    ky.get.mockReturnValue({ json: () => new Promise(resolve => { resolveRules = resolve; }) });
    const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    render(
      <QueryClientProvider client={client}>
        <Form onSubmit={() => {}}>
          {() => <PasswordValidationField id="pw" name="password" username="bob" />}
        </Form>
      </QueryClientProvider>
    );

    expect(screen.getByTestId('pw')).toBeDisabled();

    await act(async () => resolveRules({ rules }));

    expect(screen.getByTestId('pw')).toBeEnabled();
  });

  it('is enabled, without rule validation, when loading the rules fails', async () => {
    ky.get.mockReturnValue({ json: () => Promise.reject(new Error('nope')) });
    const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    render(
      <QueryClientProvider client={client}>
        <Form onSubmit={() => {}}>
          {() => <PasswordValidationField id="pw" name="password" username="bob" />}
        </Form>
      </QueryClientProvider>
    );

    await waitFor(() => expect(screen.getByTestId('pw')).toBeEnabled());
  });

  it('stays disabled when the caller disables it', async () => {
    await renderField({ disabled: true });

    expect(screen.getByTestId('pw')).toBeDisabled();
  });

  it('shows no error for a valid password', async () => {
    await renderField({ validationHandler: errors => errors.join(',') });

    await userEvent.type(screen.getByTestId('pw'), 'long-enough-secret');
    await userEvent.tab();

    expect(screen.queryByText(/password\./)).not.toBeInTheDocument();
  });

  it('runs caller validators before the rules', async () => {
    await renderField({ validate: [() => 'custom-error'] });

    await userEvent.type(screen.getByTestId('pw'), 'x');
    await userEvent.tab();

    expect(await screen.findByText('custom-error')).toBeInTheDocument();
  });
});
