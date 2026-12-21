import { fireEvent, render, screen } from '@folio/jest-config-stripes/testing-library/react';

import CustomLinksFormView from './CustomLinksFormView';
import useCustomLinksShape from './useCustomLinksShape';

let mockFields;
let mockDragEnd;
const mockFieldProps = [];

jest.mock('@folio/stripes-components', () => ({
  Accordion: ({ children, id }) => <section data-testid={id}>{children}</section>,
  Button: ({ children, onClick, disabled }) => <button type="button" disabled={disabled} onClick={onClick}>{children}</button>,
  Checkbox: () => null,
  Icon: ({ children }) => children ?? null,
  Pane: ({ children, paneTitle, onClose, footer }) => (
    <div>
      <h1>{paneTitle}</h1>
      <button type="button" onClick={onClose}>close-pane</button>
      {children}
      {footer}
    </div>
  ),
  PaneFooter: ({ renderStart, renderEnd }) => <div>{renderStart}{renderEnd}</div>,
  TextField: () => null,
}));
jest.mock('react-intl', () => ({
  FormattedMessage: ({ id }) => <span>{id}</span>,
}));
jest.mock('react-final-form', () => ({
  Field: (props) => {
    mockFieldProps.push(props);
    return <input aria-label={props['aria-label']} data-name={props.name} />;
  },
}));
jest.mock('react-final-form-arrays', () => ({
  FieldArray: ({ children }) => children({ fields: mockFields }),
}));
jest.mock('@dnd-kit/core', () => ({
  DndContext: ({ children, onDragEnd }) => {
    mockDragEnd = onDragEnd;
    return children;
  },
  KeyboardSensor: jest.fn(),
  PointerSensor: jest.fn(),
  closestCenter: jest.fn(),
  useSensor: jest.fn(),
  useSensors: jest.fn(),
}));
jest.mock('@dnd-kit/sortable', () => ({
  SortableContext: ({ children }) => children,
  sortableKeyboardCoordinates: jest.fn(),
  verticalListSortingStrategy: jest.fn(),
}));
jest.mock('./SortableRow', () => ({ id, children }) => <tr data-testid={`row-${id}`}>{children}</tr>);
jest.mock('./useCustomLinksShape', () => jest.fn(() => []));

const menu = { module: '@folio/users', id: 'details', shape: [] };

const makeFields = (n) => {
  const value = Array.from({ length: n }, (_, i) => ({ rowId: `r${i}`, text: `t${i}`, link: `/l${i}`, show: true }));
  return {
    value,
    length: n,
    map: cb => value.map((_, i) => cb(`rows[${i}]`, i)),
    push: jest.fn(),
    remove: jest.fn(),
    move: jest.fn(),
  };
};

const renderView = (props = {}) => {
  const all = {
    menu,
    onClose: jest.fn(),
    handleSubmit: jest.fn(),
    form: { reset: jest.fn() },
    pristine: false,
    submitting: false,
    ...props,
  };
  render(<CustomLinksFormView {...all} />);
  return all;
};

describe('CustomLinksFormView', () => {
  beforeEach(() => {
    mockFields = makeFields(2);
    mockFieldProps.length = 0;
    useCustomLinksShape.mockReturnValue([]);
  });

  it('titles the pane module:id and passes the menu shape to useCustomLinksShape', () => {
    const shape = [{ path: '/users', list: 'users', prop: 'user' }];

    renderView({ menu: { ...menu, shape } });

    expect(screen.getByRole('heading')).toHaveTextContent('@folio/users:details');
    expect(useCustomLinksShape).toHaveBeenCalledWith(shape);
  });

  it('calls onClose when the pane is closed', () => {
    const { onClose } = renderView();

    fireEvent.click(screen.getByText('close-pane'));

    expect(onClose).toHaveBeenCalled();
  });

  describe('rows', () => {
    it('renders a sortable row, keyed by rowId, for each field', () => {
      renderView();

      expect(screen.getByTestId('row-r0')).toBeInTheDocument();
      expect(screen.getByTestId('row-r1')).toBeInTheDocument();
    });

    it('renders text, link and show fields for each row', () => {
      renderView();

      const names = mockFieldProps.map(p => p.name);
      expect(names).toEqual([
        'rows[0].text', 'rows[0].link', 'rows[0].show',
        'rows[1].text', 'rows[1].link', 'rows[1].show',
      ]);
    });

    it('requires text and link, but not show', () => {
      renderView();

      const byName = Object.fromEntries(mockFieldProps.map(p => [p.name, p]));
      expect(byName['rows[0].text'].validate('   ')).toBeDefined();
      expect(byName['rows[0].text'].validate('')).toBeDefined();
      expect(byName['rows[0].text'].validate(undefined)).toBeDefined();
      expect(byName['rows[0].text'].validate('ok')).toBeUndefined();
      expect(byName['rows[0].link'].validate(' ')).toBeDefined();
      expect(byName['rows[0].link'].validate('/ok')).toBeUndefined();
      expect(byName['rows[0].show'].validate).toBeUndefined();
    });

    it('removes the row whose delete button is clicked', () => {
      renderView();

      fireEvent.click(screen.getAllByText('stripes-core.button.delete')[1]);

      expect(mockFields.remove).toHaveBeenCalledWith(1);
    });
  });

  describe('new button', () => {
    it('pushes an empty, shown row for this menu', () => {
      renderView();

      fireEvent.click(screen.getByText('stripes-core.button.new'));

      expect(mockFields.push).toHaveBeenCalledWith(expect.objectContaining({
        module: '@folio/users',
        id: 'details',
        text: '',
        link: '',
        show: true,
        rowId: expect.any(String),
      }));
    });

    it('is enabled below 10 rows and disabled at 10', () => {
      mockFields = makeFields(9);
      const { unmount } = render(<CustomLinksFormView {...{ menu, onClose: jest.fn(), handleSubmit: jest.fn(), form: {} }} />);
      expect(screen.getByText('stripes-core.button.new').closest('button')).toBeEnabled();
      unmount();

      mockFields = makeFields(10);
      render(<CustomLinksFormView {...{ menu, onClose: jest.fn(), handleSubmit: jest.fn(), form: {} }} />);
      expect(screen.getByText('stripes-core.button.new').closest('button')).toBeDisabled();
    });
  });

  describe('footer', () => {
    it('disables save and cancel when pristine', () => {
      renderView({ pristine: true });

      expect(screen.getByText('stripes-core.button.save').closest('button')).toBeDisabled();
      expect(screen.getByText('stripes-core.button.cancel').closest('button')).toBeDisabled();
    });

    it('disables save and cancel while submitting', () => {
      renderView({ submitting: true });

      expect(screen.getByText('stripes-core.button.save').closest('button')).toBeDisabled();
      expect(screen.getByText('stripes-core.button.cancel').closest('button')).toBeDisabled();
    });

    it('save submits the form', () => {
      const { handleSubmit } = renderView();

      fireEvent.click(screen.getByText('stripes-core.button.save'));

      expect(handleSubmit).toHaveBeenCalled();
    });

    it('cancel resets the form', () => {
      const { form } = renderView();

      fireEvent.click(screen.getByText('stripes-core.button.cancel'));

      expect(form.reset).toHaveBeenCalled();
    });
  });

  describe('reordering', () => {
    beforeEach(() => {
      mockFields = makeFields(3);
    });

    it('moves the dragged row to the position of the row it was dropped on', () => {
      renderView();

      mockDragEnd({ active: { id: 'r0' }, over: { id: 'r2' } });

      expect(mockFields.move).toHaveBeenCalledWith(0, 2);
    });

    it('does nothing when dropped outside any row', () => {
      renderView();

      mockDragEnd({ active: { id: 'r0' }, over: null });

      expect(mockFields.move).not.toHaveBeenCalled();
    });

    it('does nothing when dropped on itself', () => {
      renderView();

      mockDragEnd({ active: { id: 'r1' }, over: { id: 'r1' } });

      expect(mockFields.move).not.toHaveBeenCalled();
    });
  });

  describe('substitution help', () => {
    it('shows the help text', () => {
      renderView();

      expect(screen.getByText('stripes-smart-components.customLinks.substitutionHelp')).toBeInTheDocument();
    });

    it('renders an accordion of keys for each shape record', () => {
      useCustomLinksShape.mockReturnValue([
        { prop: 'group', record: { desc: 'x' } },
        { prop: 'user', record: { username: 'y' } },
      ]);

      renderView();

      expect(screen.getByTestId('group-accordion')).toHaveTextContent('desc');
      expect(screen.getByTestId('user-accordion')).toHaveTextContent('username');
    });
  });
});
