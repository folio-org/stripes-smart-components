import { render, screen } from '@folio/jest-config-stripes/testing-library/react';
import { useSortable } from '@dnd-kit/sortable';

import SortableRow from './SortableRow';

jest.mock('@dnd-kit/sortable', () => ({ useSortable: jest.fn() }));

const sortable = (overrides = {}) => ({
  attributes: { 'data-attr': 'yes' },
  listeners: {},
  setNodeRef: jest.fn(),
  setActivatorNodeRef: jest.fn(),
  transform: null,
  transition: undefined,
  isDragging: false,
  ...overrides,
});

const renderRow = (props = {}) => render(
  <table>
    <tbody>
      <SortableRow id="row-1" {...props}><td>cell</td></SortableRow>
    </tbody>
  </table>
);

describe('SortableRow', () => {
  beforeEach(() => {
    useSortable.mockReturnValue(sortable());
  });

  it('registers itself with useSortable using its id', () => {
    renderRow();

    expect(useSortable).toHaveBeenCalledWith({ id: 'row-1' });
  });

  it('renders its children after the drag handle', () => {
    renderRow();

    expect(screen.getByText('cell')).toBeInTheDocument();
    expect(screen.getAllByRole('cell')).toHaveLength(2);
  });

  it('renders a drag handle button carrying the sortable attributes', () => {
    renderRow();

    const handle = screen.getByRole('button', { name: 'Drag to reorder' });
    expect(handle).toHaveAttribute('type', 'button');
    expect(handle).toHaveAttribute('data-attr', 'yes');
  });

  it('attaches the node and activator refs', () => {
    const s = sortable();
    useSortable.mockReturnValue(s);

    renderRow();

    expect(s.setNodeRef).toHaveBeenCalledWith(screen.getByRole('row'));
    expect(s.setActivatorNodeRef).toHaveBeenCalledWith(screen.getByRole('button'));
  });

  it('is raised above its neighbours only while dragging', () => {
    const { unmount } = renderRow();
    expect(screen.getByRole('row').style.zIndex).toBe('');
    unmount();

    useSortable.mockReturnValue(sortable({ isDragging: true }));
    renderRow();
    expect(screen.getByRole('row').style.zIndex).toBe('1');
  });

  it('applies the drag transform to the row', () => {
    useSortable.mockReturnValue(sortable({ transform: { x: 0, y: 12, scaleX: 1, scaleY: 1 } }));

    renderRow();

    expect(screen.getByRole('row').style.transform).toContain('12px');
  });
});
