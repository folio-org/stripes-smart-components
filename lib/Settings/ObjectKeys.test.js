import { render, screen } from '@folio/jest-config-stripes/testing-library/react';

import ObjectKeys from './ObjectKeys';

describe('ObjectKeys', () => {
  it.each([
    ['undefined', undefined],
    ['null', null],
    ['a string', 'text'],
    ['a number', 42],
    ['an empty object', {}],
    ['an empty array', []],
    ['an object with only omitted keys', { metadata: {}, createdDate: 'x' }],
  ])('renders nothing for %s', (_, value) => {
    const { container } = render(<ObjectKeys value={value} />);

    expect(container).toBeEmptyDOMElement();
  });

  it('lists keys alphabetically', () => {
    render(<ObjectKeys value={{ zeta: 1, alpha: 2, mid: 3 }} />);

    expect(screen.getAllByRole('listitem').map(li => li.textContent)).toEqual(['alpha', 'mid', 'zeta']);
  });

  it('omits createdDate, updatedDate, metadata and customFields', () => {
    render(<ObjectKeys value={{ id: 1, createdDate: 'a', updatedDate: 'b', metadata: {}, customFields: {} }} />);

    expect(screen.getAllByRole('listitem').map(li => li.textContent)).toEqual(['id']);
  });

  it('nests the keys of child objects', () => {
    const { container } = render(<ObjectKeys value={{ personal: { lastName: 'x', firstName: 'y' } }} />);

    const outer = container.querySelector('ul');
    const inner = outer.querySelector('li > ul');
    expect(inner).toBeInTheDocument();
    expect([...inner.children].map(li => li.textContent)).toEqual(['firstName', 'lastName']);
  });

  it('unwinds arrays through their first element', () => {
    render(<ObjectKeys value={[{ id: 1, name: 'a' }, { other: 2 }]} />);

    expect(screen.getAllByRole('listitem').map(li => li.textContent)).toEqual(['id', 'name']);
  });

  it('unwinds arrays nested inside objects', () => {
    render(<ObjectKeys value={{ addresses: [{ city: 'x' }] }} />);

    expect(screen.getByText('city')).toBeInTheDocument();
  });
});
