import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

import { Icon } from '@folio/stripes-components';

// A table row that can be reordered by pointer, or by keyboard via its handle:
// Space lifts the row, arrow keys move it, Space drops it, Escape cancels.
const SortableRow = ({ id, children }) => {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({ id });

  return (
    <tr
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition, position: 'relative', zIndex: isDragging ? 1 : undefined, background: isDragging ? 'var(--bg)' : undefined }}
    >
      <td>
        <button
          type="button"
          ref={setActivatorNodeRef}
          aria-label="Drag to reorder"
          style={{ cursor: 'grab', background: 'none', border: 0, padding: 0, touchAction: 'none' }}
          {...attributes}
          {...listeners}
        >
          <Icon icon="drag-drop" size="small" />
        </button>
      </td>
      {children}
    </tr>
  );
};

export default SortableRow;
